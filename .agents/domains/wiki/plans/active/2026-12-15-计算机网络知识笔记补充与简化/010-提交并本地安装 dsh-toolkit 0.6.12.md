---
name: "010-提交并本地安装 dsh-toolkit 0.6.12"
description: "按发布工作流提交 learning 技能改动、打包 0.6.12 tgz、安装到 web profile 并核对磁盘与生效状态。"
status: completed
reason:
related_noted: []
next_step: ""
---

# 010-提交并本地安装 dsh-toolkit 0.6.12

## 结果

- `repos/dsh-toolkit` 提交 `1779c73`（learning 技能文档与脚本）与 `315f51d`（`chore(release): 0.6.12`），未 push；
- 打包 `.temp/release-0.6.12/kxh4892636-dsh-toolkit-0.6.12.tgz`（6,356,995 字节，sha256 `6c572b368fef60f1edf1355f9948876169d5585ef10af2a96075a87fb36ad795`）；
- 使用 `dsh plugin --profile web add` 安装到 `web` profile：磁盘版本 `0.6.12`，profile `package.json` 与 `pnpm-lock.yaml` 指向 0.6.12 tgz；
- 安装目录 learning 的 5 个文件 hash 与构建 `dist` 一致；旧包 `.temp/release-0.6.11/...tgz` 保留；
- profile 配置备份在 `.temp/backup-web-profile-20261217-200807/`。

## 证据

- `pnpm exec vp test src scripts`：14 个测试文件、166 个用例通过；
- `pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts`：0 warnings、0 errors；
- `pnpm exec vp check`：格式与静态检查通过；
- `pnpm pack`：prepack 重新构建，tar 内 manifest 版本 0.6.12；
- `dsh plugin --profile web list`：`@kxh4892636/dsh-toolkit@0.6.12`；
- `pnpm peers check` 报 5 个缺失 peer（`@deepseek-ai/cordis`、`dsh-fs`、`dsh-home-paths`、`dsh-skill`、`schemastery`），为宿主运行时提供的 peer，未改 profile 依赖；
- 宿主进程 `dsh web --no-open`（pid 1209424）启动于 19:48:19，早于本次安装；磁盘已更新，进程尚未重启，运行时是否加载 0.6.12 未验证。

## 下一步

- 需要当前会话加载新技能时重启 `dsh web` 进程，再核对生效。
