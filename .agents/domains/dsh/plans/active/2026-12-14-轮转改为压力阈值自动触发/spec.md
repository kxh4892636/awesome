---
name: "轮转改为压力阈值自动触发"
description: "Nano Flow 轮转从下一条 queue 请求准入时被动触发，改为上下文压力达到阈值时自动触发，并补齐防抖、隔离与验收。"
status: completed
---

# 轮转改为压力阈值自动触发

## 目标

把 Nano Flow 自动轮转的触发源从「下一条 `mode: "queue"` 用户请求进入 `sessionController.prompt`」改为「当前会话的上下文压力达到 `rotateAt` 阈值」。保持同一会话、同一活体 agent 与「轮转前检查点 → 压缩 → 轮转后恢复」三步不变。

## 最终实现流程

1. **监听与复查**：订阅 `sessionProjections.onChanged` 的 `contextPressure`；挂载后立即扫描一次当前 live sessions，设置保存触发订阅后复查全部 live sessions（调低 `rotateAt` 立即生效）。只处理主会话（非 subagent、`delegationDepth` 为 0）、实际组合预设为 `nano-flow`、有活体 agent 且具备 `compaction.compactNow` 的会话；压力按 `projectedTokens ?? pressureTokens >= contextWindow * rotateAt` 判断，默认阈值不变。
2. **越线登记**：压力从阈值以下进入 `>= 阈值` 时立即登记 `pending` 并写高水位锁存。agent 或预设暂不匹配时不写锁存，后续高压事件可重试；缺压缩服务按高压期去重告警一次。
3. **不打断进行中的 turn**：先等 `agent.whenIdle()`（10 分钟超时，含此前已入队消息）让当前活动自然结束，再经包装前的真实 `prompt` 注入轮转前检查点 turn。登记起到达的同会话 `queue` 请求延后确认并暂存，不提前插入宿主 inbox。
4. **三步轮转**：检查点 turn 更新当前 Plan 的 `spec.md` 与 note 并等 `turn/end` → 等空闲后 `compactNow` 压缩 → 注入轮转后恢复 turn 并等其结束。检查点/恢复拒绝或超时、压缩异常只 warn 并继续既有收尾。
5. **结算暂存请求**：轮转收尾按 FIFO 用各调用者原 receiver 与原 `AbortSignal` 调真实 `prompt`，以宿主准入结果结算各自原 Promise；宿主拒绝原样拒绝并 warn。入队前已中止直接拒绝，等待中取消移出 FIFO 并拒绝，之后不再投递。自动路径没有原始用户请求要补投，`steer` 不截。
6. **防重入**：高水位锁存是按存活会话对象记录的 `WeakSet`，不设淘汰容量。轮转期间低压缩读数不解除；收尾读取当前压力，仍高则保持锁存，低于阈值才清理；之后观测到低压再越线才重触发。

## 关键边界

- 用户确认采用「越线立即登记、不打断当前 turn、空闲后自动执行」。
- 暂存只针对 `mode: "queue"`；调用方取消的请求不会在轮转结束后补发。
- 缺 `sessionController`、`sessionProjections.onChanged`、token 读数或 `subscribe` 时整段不挂载；设置订阅在关闭开关后解除。

## 交付结果

- 工具仓提交 `3b34a1a`（0.6.3）已 push 到 `origin/main`；清晰包为 `kxh4892636-dsh-toolkit-0.6.3.tgz`，已用官方 CLI 安装到 `web` profile，磁盘 dist 与包内 586 文件逐项哈希一致。
- 全量测试 14 文件 155 通过、2 既有跳过，覆盖率阈值通过；`vp lint --type-aware --type-check` 0 警告 0 错误；变更格式、build 与打包通过；两轮独立审查的有效发现全部修复，复审通过。
- 领域文档与 [README](../../../../../../repos/dsh-toolkit/README.md) 已同步最终流程；详细证据见 [001](001-压力阈值自动触发轮转.md) 与 [002](002-自动轮转验收与文档收口.md)。

## 残余与未验

- 当前运行宿主未重启，仍加载旧模块；重启或新进程后新轮转逻辑生效。本轮未在真实模型会话中等待阈值越线观察完整自动轮转。
- 安装时 profile 既有的 pnpm peer 提示与 `dsh-notify-me` 不兼容告警仍在，未改其它插件配置。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
