---
name: "005-发布并安装dsh-toolkit-1.0.1"
description: "按 dsh 001 发布工作流在 dsh-toolkit 提交 browser-figma-d2c、升级 1.0.1、打包 tgz 并通过官方 dsh CLI 安装到 web profile 核验磁盘一致。"
status: completed
reason:
related_noted:
  - "004-依据测评迭代技能并完成dsh-toolkit验收"
next_step: ""
---

# 005-发布并安装dsh-toolkit-1.0.1

## 发布与安装证据

- **验证门禁**（`repos/dsh-toolkit`，全部 exit 0）：
  - `pnpm exec vp test src scripts -- --run`：10 文件 117 用例全通过。
  - `pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts`：0 warnings, 0 errors。
  - `pnpm check`：77 文件格式通过、46 文件静态检查通过。
- **Git 提交**（`repos/dsh-toolkit`，`main`）：
  - `36c8c38` `feat(nano-flow): add browser-figma-d2c skill`（7 files, +1271/-8）
  - `0de77ad` `chore(release): 1.0.1`（`package.json` `1.0.0 → 1.0.1`）
- **制品打包**：
  - 路径：`/data00/home/kongxiaohan.xiaoyu/projects/awesome/.temp/release-1.0.1/kxh4892636-dsh-toolkit-1.0.1.tgz`
  - 大小：`7,126,622 bytes`；SHA-256：`c2801a52d352499fbac394f8fe9ba83d8b2846363e77d553f80d088a26f692b0`
  - 打包后 `git status` 干净。
- **官方 CLI 安装与磁盘核验**：
  - 备份：原 `~/.dsh/profiles/web/package.json` 已备份至 `.temp/release-1.0.1/backup/package.json`；旧包 `.temp/release-1.0.0/kxh4892636-dsh-toolkit-1.0.0.tgz`（7,106,712 bytes）完好保留可随时回退。
  - 命令：`dsh plugin --profile web add <tgz>`（exit 0）。
  - `dsh plugin --profile web list` 确认 `@kxh4892636/dsh-toolkit@1.0.1`；磁盘 `~/.dsh/profiles/web/node_modules/@kxh4892636/dsh-toolkit/dist/nano-flow/skills/browser-figma-d2c/` 全部 6 个文件与源码 SHA-256 逐字节一致。
- **进程生效边界**：
  - 当前未重启运行中的 DSH Web 进程；因 `dsh-toolkit 1.0.0+` 对随包技能做了永久缓存，需重启 DSH Web 服务后新会话即可在技能目录中发现 `browser-figma-d2c`。
