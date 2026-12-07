---
name: 006-工作区清理废弃pi-toolkit内容
description: 从工作区彻底删除已废弃的 pi-toolkit 与 pi 域所有目录、skill、配置声明及跨域死链，确保全工作区 nano_flow_check 通过。
status: completed
reason:
related_noted: []
next_step:
---

# 006-工作区清理废弃pi-toolkit内容

## 交付结果

- 已删除 `.agents/domains/pi/`（58 文件）、`.agents/skills/domain-pi/`、`.agents/domains/common/plans/archived/2026-11-08-删除pi-toolkit与其Plan/`、`common/questions/004` 与 `006`、`.temp/pi-toolkit/`。
- `common/questions/` 后续 5 篇文档顺移重排为连续 `001`–`008`，同步更新站内全部引用链接。
- 从 [workspace.yaml](../../../../../../workspace.yaml)、根 [README.md](../../../../../../README.md)、[GUIDE.md](../../../../GUIDE.md) 以及 `common`/`dsh`/`nano-flow` 领域文档移除 `pi-toolkit` 与 `pi` 域引用及死链。

## 验收证据

- 全局 `nano_flow_check({})` 连续两次通过，0 错误 0 警告，`CONTEXT-MAP.md` 与各 `index.md` 自动重建收敛；
- 非历史档案区 `pi-toolkit` / `domain-pi` / `domains/pi` 残留 0 命中。
