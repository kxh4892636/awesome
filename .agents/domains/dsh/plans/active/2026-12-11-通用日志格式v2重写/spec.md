---
name: "2026-12-11-通用日志格式v2重写"
description: "将 Plan log.jsonl 破坏性升级为跨 Agent 通用 v2 格式（含子代理同文件落盘与无截断），适配 nano-flow 并迁移双工作区全量历史日志。"
status: in_progress
---

# 通用日志格式 v2 重写

## 背景与目标

现行 `log.jsonl` v1 强耦合 DSH 宿主（`seq: [lo, hi]` 游标、`user` 混入 `<system-reminder>` / `<skill_content>` / `Background subagent` 噪音、8KB/4KB 截断、多 step `usage` 覆盖、过滤丢弃子代理）。本次破坏性升级为跨 Agent 通用 `v: 2` 格式，不保留旧 v1 兼容分支，全链路统一为纯 v2。

## 确认方案

1. **纯 `v: 2` 三类 Record**（定义于 `repos/dsh-toolkit/src/nano-flow/planning/log-schema.ts`）：
   - `session`：`v: 2, type: "session", id, sessionId, ts, agent: { harness, version?, preset? }, workspace?: { cwd?, planPath?, gitBranch? }, parent?: { sessionId, toolCallId?, agentName?, depth? }, rawRef?, ext?`
   - `turn`：`v: 2, type: "turn", id, sessionId, turn (1-based 单调游标), parentId?, startedAt, endedAt?, durationMs?, model?, input: { source, text, skills?, attachments?, subagent? }, output: { text, reasoning?, stopReason?, error? }, tools: [{ callId?, name, args, ok, result, durationMs?, subCalls? }], usage?, rawRef?, ext?`
   - `event`：`v: 2, type: "event", id, sessionId, ts, afterTurn?, kind, summary?, details?, rawRef?, ext?`
2. **子代理同文件落盘**：子代理沿 `header.parentSession` 向上解析根会话绑定，将其 `session`（带 `parent`）与 `turn` 写入同一份 `<plan>/log.jsonl`。
3. **无截断**：`input.text`、`output.text`、`tools[].args`、`tools[].result` 全量落盘，彻底移除 `clip` / 4KB / 8KB 截断逻辑。
4. **破坏性更新（不兼容 v1）**：
   - `plan-log.ts` 仅产出 v2，剥离 DSH 注入噪音并提取 `input.source` / `input.skills`，累加多 step `usage`。
   - `dream/scan.ts` 与 `dream/tool.ts` 仅认 `v: 2`，游标文件升级为 `version: 3`（`lastTurn` / `maxTurnBySession`），`marks` 字段改为 `turn`；`event` 静默跳过。
   - 同步更新 `skills/dream/`、`skills/kaizen/reference/mining.md` 与 `README.md`。
5. **双工作区全量重写**：将 `/home/kongxiaohan.xiaoyu/projects/kxh-workspace/.agents`（13 份，含 pi `type: "run"` 与 1 条含 NUL 字节的坏行）及 `/home/kongxiaohan.xiaoyu/projects/awesome/.agents`（11 份）下全部 24 份 `log.jsonl` 原地重写为严格 v2，并通过真实 `scanDreamInput` 验收。

## 验收标准

- `repos/dsh-toolkit`：`pnpm check`、`pnpm test --run`、`pnpm build` 全绿，完整 `ponytail-review` 有效发现清零。
- 双工作区全部 24 份 `log.jsonl` 均为合法 v2 JSONL，`scanDreamInput` 扫描 0 坏行、0 未知记录、0 无效 turn。
- `repos/dsh-toolkit` 本地提交干净。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
| [004-ponytail-review审查修复与本地提交](004-ponytail-review审查修复与本地提交.md) | 执行完整 ponytail-review 并自动修复全部有效问题，跑齐 dsh-toolkit 门禁与构建并完成本地 commit。 | blocked | 已完成代码审查修复、1.0.5 打包安装到 web profile、双仓提交与 push；等待用户重启宿主进程并验收 1.0.5 运行态 | 用户重启 dsh web 宿主进程后验证 1.0.5 写入纯 v2 log.jsonl 与新技能列表，通过后关闭本 note | 001-定义v2契约并重写plan-log生产者, 002-适配dream游标扫描与技能文档为纯v2, 003-迁移双工作区全量log.jsonl为v2并验证 |
