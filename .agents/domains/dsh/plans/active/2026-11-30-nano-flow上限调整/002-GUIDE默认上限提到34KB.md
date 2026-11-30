---
name: "002-GUIDE默认上限提到34KB"
description: "把 GUIDE 默认上限从 21 KB 提到 34 KB，同步面板、checker 默认与边界测试。"
status: blocked
reason: "实现、测试、提交已完成，等待用户验收"
related_noted: []
next_step: "用户验收后置 completed"
---

# 002-GUIDE默认上限提到34KB

## 目标

把 GUIDE 的出厂上限从 21 KB 提到 34 KB，并让面板、checker 与测试使用同一个数字。

## 改动

- `src/contract.ts`：`DEFAULT_NANO_FLOW_SETTINGS.guideMaxBytes` 改为 `34 * 1024`，同步顶部默认值注释。
- `src/nano-flow/documents/lib/base.mjs`：`DEFAULT_LIMITS.guideMaxBytes` 改为 `34 * 1024`。
- `src/nano-flow/documents/check-domain.test.ts`：把越界样本文本从 22 KB 调到 34817 字节；`raised` 分支的上限改成 35 KB 或删掉该分支。
- `src/nano-flow/assembly/runtime.test.ts`：设置快照里的 `guideMaxBytes` 从 21504 改为 34816。
- 面板默认值随 `DEFAULT_NANO_FLOW_SETTINGS` 自动变化，补一条恢复默认断言即可。

## 验收

- 34816 字节的 `GUIDE.md` 通过；34817 字节报「超过 34816」。
- 面板「GUIDE.md（大小/KB）」恢复默认显示 34。
- `pnpm exec vp test src` 全绿。
- 本机 `$DSH_HOME/toolkit/nano-flow.json` 仍保存 21504，代码默认不会覆盖它；实际生效在 005 处理。

## 证据

- `check-domain.test`：34 KB 通过，34817 字节报错；`runtime.test` 默认值断言为 34816。
- 本机 `$DSH_HOME/toolkit/nano-flow.json` 已置 `guideMaxBytes: 34816`，旧文件备份为 `nano-flow.json.bak-20261130`。
- 提交 `8b60aea`。
