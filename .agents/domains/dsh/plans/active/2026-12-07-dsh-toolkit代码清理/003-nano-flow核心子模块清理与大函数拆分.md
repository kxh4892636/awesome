---
name: 003-nano-flow核心子模块清理与大函数拆分
description: 清理 assembly/session/planning 历史轮转死代码，修复 rotate/create/mount-report 缺陷，去重并拆分 6 个超 89 行函数。
status: completed
reason:
related_noted:
  - 001-基础契约入口与host和nested-skill清理
next_step:
---

# 003-nano-flow核心子模块清理与大函数拆分

## 交付结果

- **死代码清理**：删除旧轮转零调用导出 `inheritedPlanDirectory`、`planRefFromDirectory`、`activePlans` 及单测；清理 `plugin.ts` 悬空 re-export 与过时服务探测项、`skills.ts` 死 `directory` 字段、`plan-log-service.ts` 孤立注释、`create.ts` 永等三元与重复校验；收窄 6 处伪公共导出。
- **缺陷修复**：`rotate.ts` 外层确定非空消除 `original!` 与双重强转，区分 `agents` 缺失（静默放行）与缺压缩桥（告警）；`create.ts` 用 `listPlans` 替换手写扫描（不再命中空壳目录）并修 `yamlEscape` 匹配双引号模板；`mount-report.ts` 改为首次写盘懒恢复且 `VITEST=true` 默认不落盘；`plan-log-service.ts` 修复 `state.chain` 错误链赋回。
- **去重与拆分**：`session/workspace.ts` 收口 `resolveDomainsDirectory` 与 `toPosixRelative`；从 `plan-log.ts` 拆出 `planning/bindings.ts`；6 个超 89 行函数与 `makeHarness` 全部拆至 ≤ 86 行；`plan-log-service.test.ts` 7 处 `setTimeout(50)` 全部替换为确定性等待；解耦 `runtime.test.ts` 上游 SHA 脆弱锁死。

## 验收证据

- 目录直属文件数（`assembly` 10、`session` 9、`planning` 12 ≤ 13）、单文件行数（≤ 505）与函数行数（≤ 86）全达标；
- `vp check` 0 error / 0 warning；
- 全仓 `vp test --run` 39 文件 325 用例全通过。
