---
name: 002-client前端死代码清理与目录重构
description: 清理 client 死 CSS/死 Store/死图标，修复设置加载吞错与跨会话闪屏，拆解超长组件使 src/client 目录与 props 达标。
status: completed
reason:
related_noted:
  - 001-基础契约入口与host和nested-skill清理
next_step:
---

# 002-client前端死代码清理与目录重构

## 交付结果

- **死代码清理**：删除 `stylesheet.ts` 139 行 `.dshtk-ready*` 死 CSS（462 → 323 行）；删除 `state.ts` 及启动预拉取与伪测试；删除 `primitives.d.ts` / `test-primitives.ts` 3 个死图标并收拢 `makeIcon`；删除 `ClientContext.get/effect`、`unit === "行"` 与死类型重导出。
- **Bug 修复**：`settings-form.ts` 改用显式 `loading | ready | error` 修复设置加载失败吞错；`host-api.ts` 修复 `parseNotesSnapshot` 损坏响应静默降级并复用 `NANO_FLOW_SETTING_KEYS` / `isRecord`；`notes-dock.ts` + `use-notes-snapshot.ts` 修复跨会话闪现旧快照与 `retryTimer` 泄漏；`panel.ts` 用 `ReadonlySet<string>` 修复并发 toggle 竞态。
- **组件拆分与目录达标**：拆出 `src/client/panel/settings-form.ts`（267 行）与 `src/client/notes/use-notes-snapshot.ts`（65 行），目录归组为 `src/client/`（10）、`src/client/panel/`（5）、`src/client/notes/`（3）；新增 `src/client/test-support.ts` 补齐全部边界用例。

## 验收证据

- 目录文件数（≤ 13）、组件行数（≤ 377）、函数行数（最长 82 ≤ 89）、Props（最大 8）全达标；
- `vp check src/client` 0 error / 0 warning；
- `vp test src/client src/layering.test.ts --run` 7 文件 47 用例全通过。
