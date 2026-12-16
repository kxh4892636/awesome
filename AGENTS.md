<!-- PROJECT RULES START -->

- `git worktree` 统一在 `.worktrees/` 中创建。
- 临时文件统一放在 `.temp/`，不写入 `/tmp/`。
- `hallmark` 生成 UI/UX 原型统一放在 `.hallmark/`。
- 容器根仓只在 `main` 分支提交，不新建开发分支。
- `repos/dsh-toolkit` 收到「commit & 本地安装」指令时，固定执行：门禁通过 → 打包 `.tgz` → 安装到当前 profile → 核对生效；默认不 `push`。

<!-- PROJECT RULES END -->
