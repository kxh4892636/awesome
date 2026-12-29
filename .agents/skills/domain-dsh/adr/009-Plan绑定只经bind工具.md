---
name: '009-Plan绑定只经bind工具'
description: '仅 nano_flow_bind 建立或切换绑定。按 UUID 重查 Plan，原生压缩沿用原会话。'
status: accepted
---

# 009-Plan绑定只经bind工具

> 纠正（2026-12-29，toolkit `planning/state.ts`、`planning/plan-log.ts` 与 `preset.ts`）：原生压缩在原会话内完成。ADR 013 的跨会话绑定过继已停用。

`nano_flow_bind` 按 UUID 或唯一目录名选中 Plan，同一会话再次调用即切换。绑定写入按队列串行，落盘前按选中的 UUID 重查目录。读取损坏的绑定表可退回空表，写入前会重读，解析失败则保留原件。

## Considered Options

- **只保留显式 bind（选定）**：绑定是用户/模型可解释的动作；看板与日志的归属不会被启发式猜错，也不会出现「只是问个问题就被绑到唯一 active Plan」。
- **保留 check 绑定**：恢复流程少一步，但 `plan` 过滤、唯一 active Plan 与域过滤会互相干扰，且「校验」隐含写状态不直观。
- **保留 plan-log 唯一 active 自动绑定**：首轮就有日志，但纯聊天会话可能被绑到用户没在推进的 Plan。
- **保留轮转继承**：看板在轮转后立即出现，但它是自动写绑定；与「只能通过 bind 绑定」冲突。

## Consequences

- 主会话绑定后，看板与后续轨迹跟随该 Plan。子代理写轨迹时先查自身绑定，缺失才沿父会话查找。
- 恢复时先绑定，再读 spec 与 note。只读恢复不跑 `nano_flow_check`，因为校验可修复文档。
- 目录改名或迁移保留 UUID。看板按 UUID 解析当前目录，追加轨迹前在写锁内再次核对 UUID，避免写入复用旧目录的其他 Plan。

## 相关

- [008-轮转绑定继承旧会话的Plan](008-轮转绑定继承旧会话的Plan.md) — 被本决策取代的轮转继承方案。
- [013-轮转把Plan绑定过继给新会话](013-轮转把Plan绑定过继给新会话.md) — 旧版例外的背景。
- [014-轮转为何绑定到已归档Plan](../questions/014-轮转为何绑定到已归档Plan.md) — 过继只按目录存在判断时，空壳目录会被继承的实例。
- [003-提供Plan绑定工具](../../../plans/reference/2026-11-09-nano-flow优化迭代/003-提供Plan绑定工具.md) — bind 工具的实现记录。
- [004-移除全部隐式绑定路径](../../../plans/reference/2026-11-09-nano-flow优化迭代/004-移除全部隐式绑定路径.md) — 本决策的实现与验证。
