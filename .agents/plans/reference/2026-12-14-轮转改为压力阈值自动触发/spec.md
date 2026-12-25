---
id: 0fcf3161-446f-4498-ad2f-f5a4246a1535
name: "轮转改为压力阈值自动触发"
description: "Nano Flow 轮转从 queue 被动触发改为上下文压力达到阈值自动触发，补齐运行中 turn 软介入、恢复后 /kxh-flow 固定手势与本地安装验收。"
status: in_progress
---

# 轮转改为压力阈值自动触发

## 目标

把 Nano Flow 自动轮转的触发源从「下一条 `mode: "queue"` 用户请求进入 `sessionController.prompt`」改为「当前会话的上下文压力达到 `rotateAt` 阈值」。保持同一会话、同一活体 agent 与「轮转前检查点 → 压缩 → 轮转后恢复」三步不变。

轮转压缩完成后的后置恢复提示词中，除原有恢复指令外固定触发 `/kxh-flow` 技能，让轮转后的续跑轮次自动带上个人开发流水线。用户确认手势放在提示词开头，不放末尾。

## 最终实现流程

1. **监听与复查**：订阅 `sessionProjections.onChanged` 的 `contextPressure`；挂载后立即扫描一次当前 live sessions，设置保存触发订阅后复查全部 live sessions（调低 `rotateAt` 立即生效）。只处理主会话（非 subagent、`delegationDepth` 为 0）、实际组合预设为 `nano-flow`、有活体 agent 且具备 `compaction.compactNow` 的会话；压力按 `projectedTokens ?? pressureTokens >= contextWindow * rotateAt` 判断，默认阈值不变。
2. **越线登记**：压力从阈值以下进入 `>= 阈值` 时立即登记 `pending` 并写高水位锁存。agent 或预设暂不匹配时不写锁存，后续高压事件可重试；缺压缩服务按高压期去重告警一次。
3. **运行中 turn 软介入**：不强杀正在执行的工具或流式输出。若 `agent.status === "running"` 且宿主 `inbox.nextTurn` 为空，直接经真实 `prompt` 以 `mode: "steer"` 注入轮转前检查点（告知即将执行轮转，暂停进行中任务、更新 `spec.md` 与 note 后结束本轮），在下一 step 边界介入并等当前 turn 正常 `turn/end`（若 `steer` 落盘前原 turn 已结束则改等新 turn）；若已空闲、未暴露 `status` 或宿主 `inbox.nextTurn` 已有预存消息，先等 `agent.whenIdle()`（10 分钟超时）再以 `mode: "queue"` 注入检查点。登记起到达的同会话 `queue` 请求延后确认并暂存，不提前插入宿主 inbox。
4. **三步轮转与续跑**：检查点拒绝、异常结束（`aborted`/`error`/`blocked`）或超时只 warn、按 `rpcId` 清理未消费的残留检查点消息并中止本次轮转（不压缩、不误发后置恢复）；正常结束后等空闲调 `compactNow` 压缩（失败只 warn）→ 以 `mode: "queue"` 注入轮转后恢复（告知轮转已结束，读取 `spec.md` 与 `notes_index.md`、执行 `nano_flow_check`，有未完成任务则继续执行），宿主 `accepted` 后立即完成本轮收尾，不阻塞续跑 turn 期间的二次轮转。
5. **结算暂存请求**：轮转收尾按 FIFO 用各调用者原 receiver 与原 `AbortSignal` 调真实 `prompt`（排在后置恢复之后），以宿主准入结果结算各自原 Promise；宿主拒绝原样拒绝并 warn。入队前已中止直接拒绝，等待中取消移出 FIFO 并拒绝，之后不再投递。自动路径没有原始用户请求要补投，`steer` 不截。
6. **防重入与连续轮转**：高水位锁存是按存活会话对象记录的 `WeakSet`，不设淘汰容量。压缩成功后、投递后置恢复前记录 `lowered = !isHigh(s)`；收尾仅在 `!lowered && isHigh(s)` 时保持锁存，已降压则清锁存并在放行期再次越线时立即补触发二次轮转。
7. **后置恢复固定手势**：`repos/dsh-toolkit/src/nano-flow/rotate.ts` 的 `POST_PROMPT` 开头固定一行 `/kxh-flow`。后置恢复经真实 `sessionController.prompt` 注入，宿主消息 `source.kind` 为 `user`，且手势后紧跟换行，满足技能手势扫描门槛（见 [dsh 019](../../../skills/domain-dsh/questions/019-轮转后输入里的skill手势还触发吗.md)）。不改轮转三步流程、暂存排队与防重入逻辑；`/kxh-flow` 随压缩后的恢复轮注入一次，前检查点不触发。

## 关键边界

- 2026-12-14 首版采用「空闲后自动执行」；2026-12-15 用户确认升级为方案 A「运行中 turn 通过 `steer` 在 step 边界软介入检查点，压缩后后置恢复并继续执行」。
- 暂存只针对 `mode: "queue"`；调用方取消的请求不会在轮转结束后补发。
- 缺 `sessionController`、`sessionProjections.onChanged`、token 读数或 `subscribe` 时整段不挂载；设置订阅在关闭开关后解除。
- `/kxh-flow` 固定在后置恢复开头，不在轮转前检查点触发；提示词标签判断改为包含匹配，单测断言手势可被宿主正则命中。

## 交付结果

- 工具仓提交 `3b34a1a`（0.6.3）已 push 到 `origin/main`；清晰包为 `kxh4892636-dsh-toolkit-0.6.3.tgz`，已用官方 CLI 安装到 `web` profile，磁盘 dist 与包内 586 文件逐项哈希一致。
- 全量测试 14 文件 155 通过、2 既有跳过，覆盖率阈值通过；`vp lint --type-aware --type-check` 0 警告 0 错误；变更格式、build 与打包通过；两轮独立审查的有效发现全部修复，复审通过。
- 领域文档与 [README](../../../../repos/dsh-toolkit/README.md) 已同步最终流程；详细证据见 [001](001-压力阈值自动触发轮转.md) 与 [002](002-自动轮转验收与文档收口.md)。
- 2026-12-15 迭代（[003](003-运行中turn触发轮转与恢复续跑.md)）：工具仓本地提交 `c7ab327` + `336c689`（0.6.5，未 push）；两轮独立审查通过、`vp check` 0 错误 0 警告、全量测试 14 文件 166 通过（`rotate.ts` 行覆盖 99.2%）、无缓存 `build` 与 `pnpm pack` 通过；已用官方 CLI 安装到 `web` profile，590 文件逐文件 SHA-256 0 差异。
- 2026-12-16 后置恢复手势（[004](004-轮转后恢复固定触发kxh-flow技能.md)）：`src/nano-flow/rotate.ts` 的 `POST_PROMPT` 开头加 `/kxh-flow\n`，补齐单测并同步 README 与 dsh/CONTEXT.md；全量测试 14 文件 166 通过、`vp check` 0 错误 0 警告、`pnpm run build` 通过。
- 2026-12-16 本地安装（[005](005-本地打包安装并核对磁盘制品.md)）：版本 `0.6.10`（提交 `1f71b48`），tgz `.temp/release-0.6.10/kxh4892636-dsh-toolkit-0.6.10.tgz`（SHA-256 `f5b976942430b16fa6fb6729ef44d8fa7c1ded0bd2353eea55619036cca62437`），官方 CLI 装到 `web` profile，586 个文件与包内逐项哈希 0 差异，磁盘 `dist/index.mjs` 含 `/kxh-flow` 后置恢复文本。

## 残余与未验

- `0.6.10` 已安装到 `web` profile 磁盘，但当前运行宿主未重启（仍加载旧 `0.6.9` 模块）；重启后才生效，本轮未在真实模型会话中观察运行中 turn 越线轮转、后置恢复与 `/kxh-flow` 触发。
- 安装时 profile 既有的 pnpm peer 提示与 `dsh-notify-me` 不兼容告警仍在，未改其它插件配置。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
| [003-运行中turn触发轮转与恢复续跑](003-运行中turn触发轮转与恢复续跑.md) | 允许在 turn 执行过程中通过 steer 检查点介入轮转，压缩后由后置提示词恢复并继续执行未完成任务。 | blocked | 等待用户重启宿主并完成真机实测验收（0.6.10 已打包安装到 web profile） | 重启当前 web 宿主使 0.6.10 生效，在真实模型会话中验证运行中 turn 越线 steer 轮转、恢复续跑与 /kxh-flow 触发 | 001-压力阈值自动触发轮转, 002-自动轮转验收与文档收口, 004-轮转后恢复固定触发kxh-flow技能 |
