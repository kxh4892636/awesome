---
name: "002-适配dream游标扫描与技能文档为纯v2"
description: "破坏性升级 dream/scan.ts、dream/tool.ts 与 dream/kaizen 技能及 README，仅支持 v2 并以 turn 为通用游标。"
status: completed
reason:
related_noted: ["001-定义v2契约并重写plan-log生产者"]
next_step: ""
---

# 002-适配dream游标扫描与技能文档为纯v2

## 交付与证据

- 升级 `repos/dsh-toolkit/src/nano-flow/dream/scan.ts`（465 行）与 `tool.ts`（64 行）：
  - 仅接受 `v: 2`，`session` 与 `event` 静默跳过，游标文件升级为 `version: 3`（`lastTurn` / `maxTurnBySession`），`marks` 改用非负整数 `turn`。
  - 改为 64 KB 分块流式按 `\n` 字节边界切行，半行留待下次增量读，`isHint` 校验非负范围，读盘异常显式进 `warnings`。
- 更新 `dream.test.ts`（582 行，12/12 通过）、`kxh-dream/`（含匿名子代理格式修复）、`kxh-kaizen/reference/mining.md`（UTC aware 时间比较）与 `README.md`。
