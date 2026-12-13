---
name: "001-定义v2契约并重写plan-log生产者"
description: "定义通用 log.jsonl v2 契约并破坏性重写 plan-log.ts：无截断、子代理同文件落盘、输入噪音清洗、多 step usage 累加与单测。"
status: completed
reason:
related_noted: ["002-适配dream游标扫描与技能文档为纯v2"]
next_step: ""
---

# 001-定义v2契约并重写plan-log生产者

## 交付与证据

- 新增 `repos/dsh-toolkit/src/nano-flow/log-schema.ts`（146 行）：定义跨 harness 通用 v2 三类 Record（`session` / `turn` / `event`）。
- 重写 `repos/dsh-toolkit/src/nano-flow/planning/plan-log.ts`（599 行，最长函数 67 行）与 `src/index.ts`：
  - 全量无截断落盘，子代理沿 `parentSession`（含 `getSessionHeader` 与 `visited` 环保护）同文件写入并标 `parent`。
  - 按 `logFile` 串行写锁防止并行子代理撕裂 JSONL；`subagent_fork` 回填从 `inheritedEventCount ?? 0` 起读；`scanLog` 流式逐行读取；`backfilled` 仅在写盘成功后置位。
  - 识别 `subagent-settled`/`agent-message`、PTC `tools.skill`、失败 `compaction/end` `details.error` 与窄化时间噪音正则；累加多 step `usage` 与 `llmCalls`。
- 拆分 `repos/dsh-toolkit/src/nano-flow/planning/plan-log.test.ts`（595 行）与 `planning.test.ts`（535 行），20/20 用例通过。
