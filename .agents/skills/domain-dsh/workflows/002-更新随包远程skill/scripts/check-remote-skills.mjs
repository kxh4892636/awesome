#!/usr/bin/env node

import { execFile } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_WORKSPACE = path.resolve(SCRIPT_DIR, "../../../../../..");
const DEFAULT_SKILLS_DIR = path.join(
  DEFAULT_WORKSPACE,
  "repos",
  "dsh-toolkit",
  "src",
  "nano-flow",
  "skills",
);

const parseArgs = (argv) => {
  const options = {
    skillsDir: DEFAULT_SKILLS_DIR,
    skills: new Set(),
    offline: false,
    json: false,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--offline") {
      options.offline = true;
    } else if (arg === "--json") {
      options.json = true;
    } else if (arg === "--skills-dir") {
      const value = argv[(index += 1)];
      if (!value) throw new Error("--skills-dir requires a path");
      options.skillsDir = path.resolve(value);
    } else if (arg === "--skill") {
      const value = argv[(index += 1)];
      if (!value) throw new Error("--skill requires a skill name");
      for (const item of value.split(",")) {
        const trimmed = item.trim();
        if (trimmed) options.skills.add(trimmed);
      }
    } else if (arg === "-h" || arg === "--help") {
      console.log(
        [
          "Usage: node check-remote-skills.mjs [options]",
          "",
          "Options:",
          "  --skill <name[,name]>  Only check specified remote skill(s)",
          "  --offline              Skip git ls-remote; list pinned commits only",
          "  --json                 Output structured JSON",
          "  --skills-dir <dir>     Override dsh-toolkit skills directory",
        ].join("\n"),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
};

const parseSourceMd = (raw) => {
  const repo = raw.match(/^-\s*仓库[：:]\s*(\S+)/mu)?.[1] ?? null;
  const subpath = raw.match(/^-\s*路径[：:]\s*`?([^`\s]+)`?/mu)?.[1] ?? null;
  const commit = raw.match(/^-\s*提交[：:]\s*`?([0-9a-f]{40})`?/imu)?.[1]?.toLowerCase() ?? null;
  const date = raw.match(/^-\s*提交[：:][^\n]*?(\d{4}-\d{2}-\d{2})/mu)?.[1] ?? null;
  return { repo, subpath, commit, date };
};

const discoverRemoteSkills = async (skillsDir, filterSet) => {
  const entries = await readdir(skillsDir, { withFileTypes: true });
  const results = [];
  for (const entry of entries
    .filter((item) => item.isDirectory())
    .sort((left, right) => left.name.localeCompare(right.name))) {
    if (filterSet.size > 0 && !filterSet.has(entry.name)) continue;
    const sourceFile = path.join(skillsDir, entry.name, "SOURCE.md");
    let raw;
    try {
      raw = await readFile(sourceFile, "utf8");
    } catch {
      continue;
    }
    const parsed = parseSourceMd(raw);
    const missing = ["repo", "subpath", "commit"].filter((key) => parsed[key] === null);
    results.push({
      skill: entry.name,
      sourceFile,
      ...parsed,
      error: missing.length > 0 ? `SOURCE.md missing: ${missing.join(", ")}` : null,
    });
  }
  return results;
};

const fetchHead = async (repo) => {
  try {
    const { stdout } = await execFileAsync("git", ["ls-remote", repo, "HEAD"], {
      timeout: 15000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    });
    const sha = stdout.trim().split(/\s+/u)[0]?.toLowerCase();
    if (!sha || !/^[0-9a-f]{40}$/u.test(sha)) {
      return { head: null, error: `Unexpected ls-remote output: ${stdout.trim() || "(empty)"}` };
    }
    return { head: sha, error: null };
  } catch (error) {
    const detail = error instanceof Error ? error.message.split("\n")[0] : String(error);
    return { head: null, error: detail };
  }
};

const shortSha = (sha) => (sha ? sha.slice(0, 7) : "-");

const formatTable = (rows) => {
  const headers = ["skill", "status", "pinned", "upstream", "repo", "subpath"];
  const body = rows.map((row) => [
    row.skill,
    row.status,
    row.date ? `${shortSha(row.commit)} (${row.date})` : shortSha(row.commit),
    shortSha(row.upstreamHead),
    row.repo ?? "-",
    row.subpath ?? "-",
  ]);
  const widths = headers.map((header, column) =>
    Math.max(header.length, ...body.map((cells) => cells[column].length)),
  );
  const renderRow = (cells) =>
    cells.map((cell, column) => cell.padEnd(widths[column])).join("  ");
  const lines = [renderRow(headers), renderRow(widths.map((width) => "-".repeat(width)))];
  for (const cells of body) lines.push(renderRow(cells));
  for (const row of rows) {
    if (row.error) lines.push(`! ${row.skill}: ${row.error}`);
  }
  return lines.join("\n");
};

const main = async () => {
  const options = parseArgs(process.argv.slice(2));
  const items = await discoverRemoteSkills(options.skillsDir, options.skills);
  const found = new Set(items.map((item) => item.skill));
  const unknown = [...options.skills].filter((name) => !found.has(name));
  if (unknown.length > 0) {
    throw new Error(`Remote skill(s) with SOURCE.md not found: ${unknown.join(", ")}`);
  }
  if (items.length === 0) {
    throw new Error(`No remote skills with SOURCE.md found in ${options.skillsDir}`);
  }

  const headByRepo = new Map();
  if (!options.offline) {
    const uniqueRepos = [...new Set(items.map((item) => item.repo).filter(Boolean))];
    const fetched = await Promise.all(
      uniqueRepos.map(async (repo) => [repo, await fetchHead(repo)]),
    );
    for (const [repo, result] of fetched) headByRepo.set(repo, result);
  }

  const rows = items.map((item) => {
    if (item.error) {
      return { ...item, upstreamHead: null, status: "error" };
    }
    if (options.offline) {
      return { ...item, upstreamHead: null, status: "offline" };
    }
    const remote = headByRepo.get(item.repo);
    if (!remote || remote.error) {
      return {
        ...item,
        upstreamHead: null,
        status: "error",
        error: remote?.error ?? "Missing remote lookup",
      };
    }
    const status = remote.head === item.commit ? "up-to-date" : "repo-ahead";
    return { ...item, upstreamHead: remote.head, status };
  });

  if (options.json) {
    console.log(JSON.stringify(rows, null, 2));
  } else {
    console.log(formatTable(rows));
  }

  if (rows.some((row) => row.status === "error")) {
    process.exitCode = 1;
  }
};

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
