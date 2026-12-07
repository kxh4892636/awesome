---
name: 001-基础契约入口与host和nested-skill清理
description: 收敛 contract.ts 公共契约，清理 index.ts/host/nested-skill 死代码、重复 IO/队列与缺陷，修复 Windows 分层门禁与配置文档。
status: completed
reason:
related_noted: []
next_step:
---

# 001-基础契约入口与host和nested-skill清理

## 交付结果

- **契约与配置**：`contract.ts` 导出 `NANO_FLOW_SETTING_KEYS` 与 `NANO_FLOW_PRESET_ID` 并修正注释；`package.json` 删除悬空 `./src/*`；`vite.config.ts` 补 `writing-for-agents/**` 忽略与修笔误；`README.md` 同步完整工具与开关表；`layering.test.ts` 修复 Windows 反斜杠假绿并补 `nested-skill` 分层断言。
- **`host/`**：新增 `host/storage/text-file-io.ts`（`TextFileIo` + pid/随机后缀原子写 + `createSerialQueue`）与 `host/storage/test-support.ts` 消除重复 IO/队列与测试桩；新增 `host/rotation/turn-wait.ts` 抽出 `createWaitForTurnEnd`；`nano-flow-settings.ts` 改用 `describeError` 与 `InvalidNanoFlowSettingsError`；`toolkit-routes.ts` 区分 400/500、去掉死 501 分支、统一 `async`；清理 `updateSettings`、`HostSession.agentPreset`、`toolkit-registry` 伪异步与过时注释。
- **`index.ts` 与 `nested-skill/`**：`apply`（30 行）与 `createRuntime`（54 行）达标；收口旧 `dsh-nested-skill` 顶层导出与死 `rebindSession`；提前 `restoreMountReport()` 时序；`nested-skill/watch-manager.ts` 独立拆出并统一 `followSymlinks: false`；清理 `parse.ts` 重复。

## 验收证据

- `vp check` 通过（145 files formatted；110 files 0 warning / 0 error）；
- `vp test src --run` 通过（39 files, 323 passed）；
- `vp test --run --coverage` 通过（93.07% stmts / 83.68% branch / 92.38% funcs / 96.01% lines）；
- 目录文件数与函数/文件行数全达标（`src/host` 12、`src/nested-skill` 9，全部函数 ≤ 89 行）。
