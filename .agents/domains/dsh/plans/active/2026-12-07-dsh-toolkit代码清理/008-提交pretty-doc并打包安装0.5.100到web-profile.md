---
name: 008-提交pretty-doc并打包安装0.5.100到web-profile
description: 按发布工作流提交 pretty-doc 改动与版本升级，执行 pnpm pack 与 dsh plugin --profile web add 安装并核验磁盘制品。
status: blocked
reason: 0.5.100 已打包安装到 web profile 且磁盘制品与 tarball hash 一致，待用户重启 dsh web 进程并完成真机验收后关闭。
related_noted:
  - 005-ponytail审查全量验收与提交
  - 007-新增随包diagram-design技能
next_step: 待用户重启 dsh web --no-open 进程并在真机 Web GUI 验证 0.5.100 客户端与技能加载后关闭本 note
---

# 008-提交pretty-doc并打包安装0.5.100到web-profile

## 1. 备份与基线

- **旧包（保留未删）**：`.temp/release-0.5.99/kxh4892636-dsh-toolkit-0.5.99.tgz`（`6118160` B，sha256 `4eb33f5e6717a29fa06aef68e79b809adf1998b16f249d82fb0a3c0a7087865c`）。
- **web profile 备份**：`.temp/release-0.5.100/backup-web-profile/`（`package.json`、`pnpm-lock.yaml`、`cordis.yml`、`cordis.patch.yml`）。
- **当前宿主 CLI 与进程**：`/data00/home/kongxiaohan.xiaoyu/.npm/_npx/c8633a242642d858/node_modules/.bin/dsh`（`0.2.2-rc.5`），进程 PID `3553714`（`dsh web --no-open`，未重启）。

## 2. 子仓提交与全根验证（`repos/dsh-toolkit`）

- `146fd49` — `refactor: clean up src dead code, fix bugs and align with code-spec`
- `3212fc8` — `feat: bundle diagram-design skill`
- `29579fc` — `feat(skills): update pretty-doc to use diagram-design directly`
- `746f387` — `chore(release): 0.5.100`
- 全根验证命令与退出码：
  - `pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts` → `0`（115 files, 0 warnings/errors）
  - `pnpm exec vp check` → `0`（149 files formatted, 115 files clean）
  - `pnpm exec vp test src --run` → `0`（40 test files, 331 passed；`scripts/` 无测试文件）
  - `pnpm pack --pack-destination .../.temp/release-0.5.100` → `0`（`prepack` 重跑 `build`，工作树保持干净）

## 3. 制品、隔离验包与磁盘核对

- **新制品**：`.temp/release-0.5.100/kxh4892636-dsh-toolkit-0.5.100.tgz`（`7153343` B，sha256 `c7316ea742366b425b0d3b77e03e4d1915ebb0523d4071f2497378e2fe183585`）。
- **结构核对**：`dist/` 585 文件，`dist/nano-flow/` 零 `.test.*` / `.d.mts` / `test-support*`，`templates/guide.md` 为 0 字节，`skills/` 13 个目录齐全（含 `diagram-design` 与去 `larkify_svg.py` 后的 `pretty-doc`）。
- **隔离 Git Fixture**：独立 `/tmp` 目录 + 隔离 `HOME`/`XDG_CONFIG_HOME`/`DSH_HOME` 实跑 `check-domain.mjs`（两次均 `exit 0` 收敛）与 `dream-scan.mjs`（`exit 0`，v2 游标正常），验毕已删除临时目录。
- **官方安装**：`dsh plugin --profile web add ...0.5.100.tgz` → `0`；`dsh plugin --profile web list` → `@kxh4892636/dsh-toolkit@0.5.100`；peer warning 经核对宿主 checkout（`cordis@4.1.0`、`dsh-*@0.2.2-rc.5`、`schemastery@3.19.0`）全部满足。
- **包与磁盘 SHA256 一致**：
  - `dist/index.mjs`（`196957` B）：`8f1ec7ccac98a5f91d35f5368541942c60a4aa2eda7626bd8a8ce0a05ddb2eea`
  - `dist/client.js`（`36612` B）：`c9c31257c242b88e9226dd9c1d7830b6556f210fcfa76596a1f56a041a36606c`
  - `dist/nano-flow/scripts/check-domain.mjs`（`13569` B）：`58a0ae67260fde9ca9adf709358c5a272ababafa7e72bfdfccbd2c7856101c9b`
  - `dist/nano-flow/scripts/dream-scan.mjs`（`20104` B）：`e15dc2b7558b1da32ab7a84beae335c6e830b7620f502564bc820702b95d8977`
  - `dist/nano-flow/templates/guide.md`（`0` B）：`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`

## 4. 分层生效与未验边界

- **磁盘与动态 skill**：磁盘已为 `0.5.100`，且当前会话动态 skill 列表已实时发现 `diagram-design`。
- **进程内与真机未验**：当前 `dsh web --no-open`（PID `3553714`）未重启，内存中仍运行旧 bundle；需重启进程并在真机 Web GUI 验证新客户端 UI、工具行为与 `pretty-doc`/`diagram-design` 技能后关闭本 note。
