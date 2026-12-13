---
name: '019-Plan-note超限先保鲜'
description: '单个 active Plan 的 note 默认上限 89，超过时 check 报错并要求先合并或删除 note。'
status: accepted
---

# 019-Plan-note超限先保鲜

单个 `active` Plan 的 note 数受面板设置 `planMaxNotes` 约束，默认 89。超过时 `nano_flow_check` 报 error，不自动改 note；先由人和模型把数量压回上限内，再继续交付。

## 决策

- 默认 89，面板「Plan note 数（条）」可调；checker 通过 `--limits` 取值，不写死。
- 只查 `active` Plan。`reference` 与 `archived` 内容冻结，不为数量上限改历史。
- 超限是 error，不是 warning；错误信息写明当前条数、上限和「保鲜」。
- **保鲜**：在同一 Plan 内合并同一交付单元的 note、删除已被证据覆盖或结论已上浮的 note，把细节写回 spec 或领域文档；不改变已完成 note 的验收事实，不迁生命周期。
- 只数 Plan 根目录的 `NNN-*.md`，不含 `spec.md` 与 `notes_index.md`。

## Considered Options

- **不设上限（原状）**：Plan 可以无限长，看板与追踪表越来越难读；拒绝。
- **只报警告**：不阻断，模型可以一直加 note；用户 2026-11-30 选定报错阻断。
- **自动合并或删除 note**：会丢掉验收证据，也不该由 check 猜业务边界；拒绝。

## Consequences

- 触顶的 Plan 必须先做一次收敛，才能继续通过 check；按随包 [kxh-compress-notes](../../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-compress-notes/SKILL.md) 技能压缩，目标是证据允许的最小条数，不贴着上限停。
- 90 条 note 的 active Plan 在 check 中失败；同规模 reference / archived Plan 不受影响。
- 数量上限与单条 note 的 13 KB 上限互补：一个防条数膨胀，一个防单条膨胀。

## 相关

- [010-note按交付单元划分](010-note按交付单元划分.md) — 合并 note 的划分依据。
