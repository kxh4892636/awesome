---
name: '002-更新随包远程skill'
description: '检查并同步 dsh-toolkit 随包远程 skill（含 SOURCE.md 的目录）到上游新提交，重放本地差异并过仓内门禁提交。'
---

# 002-更新随包远程skill

用于把 `repos/dsh-toolkit/src/nano-flow/skills/` 下来自外部仓库的随包 skill 同步到上游新提交。凡目录内包含 `SOURCE.md` 的即为远程 skill，以各目录 `SOURCE.md` 为唯一来源清单（记录仓库、子路径、固定提交、许可与本地差异），不在本文另抄清单。

本流程在 `repos/dsh-toolkit` 提交源码后收口；如需本机生效（升版、打包、安装与真机验收），衔接 [001-发布dsh-toolkit并真机验收](../001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md)。

## 1. 检查上游状态

在容器仓根目录运行检查脚本，按各目录 `SOURCE.md` 对比上游 `HEAD`：

```sh
node .agents/skills/domain-dsh/workflows/002-更新随包远程skill/scripts/check-remote-skills.mjs
```

只检查指定 skill 时加 `--skill <name>`（支持逗号分隔）；仅盘点本地固定提交时加 `--offline`；需要机器解析输出时加 `--json`。

- `up-to-date`：上游 `HEAD` 与本地固定提交一致，除非用户指定其他提交，否则跳过。
- `repo-ahead`：上游仓库有新提交，进入下一步确认目标子路径是否真有改动。

完成条件：列出本轮待处理的远程 skill、各自原提交与目标提交（默认上游 `HEAD`，或用户指定的提交/tag）。

## 2. 拉取上游并审查子路径变更

临时克隆统一放在容器仓 `.temp/<repo-alias>-upstream`（同仓库多个 skill 共享一份克隆，如 `ponytail` 三件套）。

1. 浅克隆上游目标提交（或拉取包含原提交到目标提交的历史）：
   - 对单仓多 skill 仓库，先检查子路径提交差集（`git log --oneline <原提交>..<目标提交> -- <路径>`；若浅克隆缺旧提交可按需 `git fetch --deepen` 或核对目录内容 diff）。子路径无变更时跳过该 skill，不制造空更新。
2. 审查变更内容：
   - `SKILL.md` 的 frontmatter 与正文改动；
   - 新增或删除的文件，留意大体积静态资源对包体的影响；
   - 上游仓库根目录的 `LICENSE` 以及 `SOURCE.md` 声明的其他根许可文件（如 `THIRD_PARTY_LICENSES.md`）是否变更。

完成条件：确认目标子路径存在有效更新、许可仍兼容，已记下目标提交的完整 40 位 SHA 与提交日期（`YYYY-MM-DD`）。

## 3. 逐字同步并重放本地差异

第三方原文保持与上游逐字一致，不按本仓 lint / fmt 规则改写。

1. **先读当前 `SOURCE.md`**：记录该 skill 声明的全部本地差异与额外根许可文件。
2. **清空再拷入**：保留目录内 `SOURCE.md`，删除该目录下其余旧文件后再从上游 `<路径>` 原样复制，避免上游已删文件残留；同时复制上游仓根 `LICENSE`（以及 `SOURCE.md` 声明的其他根许可文件）。
3. **重放本地差异**：
   - 剔除会被本仓 `vp test src` 当作 Vitest 用例误扫的上游非 Vitest 测试文件（例如 `hallmark` 删 5 个 `node:test` 的 `*.test.mjs`，但保留 `refcheck.mjs` 依赖的 `scripts/fixtures/`）。
   - 按 `SOURCE.md` 保留手动与模型调用的差异。
   - 重放 `SOURCE.md` 记录的其余差异；若上游已对齐且差异不再需要，移除差异并同步更新说明。
4. **核对 DSH 解析与打包契约**：
   - 按问题 013 核对 `SKILL.md` 的注册名、描述和调用开关。
   - 用 `scripts/copy-nano-flow-assets.mjs` 的 `shouldCopyAsset` 核对运行时依赖，确认新增文件不会被过滤。
5. **更新 `SOURCE.md` 并清理临时目录**：把新提交的完整 40 位 SHA、提交日期与最新差异说明写回 `SOURCE.md`，删除 `.temp/` 下的克隆目录。

> 纠正（2026-12-29，toolkit `fc70e71` 的 `skills.ts`、`nano-flow.test.ts` 与打包脚本）：随包注册名取自技能头。旧的 `assembly/runtime.test.ts` 和 `EXCLUDED_ASSET` 已不适用。

完成条件：目标 skill 目录与上游目标提交逐字一致（仅含 `SOURCE.md` 声明的差异），`SOURCE.md` 已更新，`.temp/` 已清理。

## 4. 核对忽略规则与仓内耦合

1. 核对 `repos/dsh-toolkit/vite.config.ts` 的 `lint.ignorePatterns` 与 `fmt.ignorePatterns` 覆盖目标目录（仅目录新增或改名时补充；若 `.prettierignore` 已有对应项一并对齐）。
2. 检查仓内耦合点：
   - `src/nano-flow/nano-flow.test.ts` 中 `skills.ts` 用例按注册名检查 `list` 和 `get`。核实目标技能是否在参数表内。表外技能单独验证两个入口的调用策略和正文。
   - 本仓其他 skill 对被更新 skill 的依赖契约（例如 `pretty-doc` 依赖 `diagram-design` 的输出或脚本约定）；
   - `repos/dsh-toolkit/README.md` 的随包 skill 清单（增删或改名时同步）。

完成条件：工具链忽略与仓内引用全部核对完毕，无遗漏的耦合破坏。

## 5. 过门禁并在子仓提交

容器仓 `git status` 看不到子仓改动，以下步骤在 `repos/dsh-toolkit` 内执行：

```sh
pnpm check
pnpm test
pnpm build
```

1. 确认三条命令全部通过，且 `dist/nano-flow/skills/<目录>/SKILL.md` 与变更资产已生成。
2. 审阅 `git status` 与 `git diff --stat`，确认只改了目标 skill 及必要的配套文件，无未清理的临时文件或被格式化改写的第三方原文。
3. 按精确文件清单 `git add` 并提交（例如 `chore(skills): sync <name> to <short-sha>`）；只提交源码，不顺手升版、打包或安装。

完成条件：门禁全绿、提交范围干净；如需本机生效，另按 [001-发布dsh-toolkit并真机验收](../001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) 执行。

## 已知坑

- **`vp test src` 误扫上游测试**：Vitest 会收集 `src/` 下所有 `*.test.*`（含 `.test.mjs`），上游使用 `node:test` 等框架的测试文件必须剔除，否则测试失败。
- **多 skill 仓库的假更新**：`HEAD` 推进常来自同仓其他 skill，先看子路径 diff 再决定是否同步，避免只改提交号却无内容变化。

## 相关

- [001-发布dsh-toolkit并真机验收](../001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) — 同步提交后需要升版、打包、安装与真机验收时衔接此流程
- [013-随包skill缺description被静默丢弃](../../questions/013-随包skill缺description被静默丢弃.md) — 随包 skill frontmatter 必填字段与手调开关的生效规则
- [DSH 领域词表](../../CONTEXT.md) — Nano Flow 预设随包 skill 约定与导入背景
