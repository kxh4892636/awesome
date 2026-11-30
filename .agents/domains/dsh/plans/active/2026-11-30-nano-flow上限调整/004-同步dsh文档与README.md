---
name: "004-同步dsh文档与README"
description: "同步 CONTEXT、ADR 004/012 与 README 的上限说明，新增 note 数量上限决策记录。"
status: blocked
reason: "文档已同步，等待用户验收"
related_noted: []
next_step: "用户验收后置 completed"
---

# 004-同步dsh文档与README

## 目标

让 dsh 领域文档只描述改后的真实行为：没有「篇幅限制」注入、GUIDE 默认 34 KB、active Plan 的 note 默认上限 89。

## 改动

- `.agents/domains/dsh/CONTEXT.md`：
  - 「生效上限」段删掉「启动时生成篇幅限制块」，补 `planMaxNotes` 与 GUIDE 34 KB。
  - 注入链路段删掉 `prompts/limit.md`。
- `.agents/domains/dsh/adr/004-会话初始化上下文以系统消息注入.md`：注入顺序改成 `system.md` + `GUIDE.md`，删掉 limit.md。
- `.agents/domains/dsh/adr/012-源码按能力分层.md`：session 目录清单去掉 limits 与 `prompts/limit.md`。
- `README.md`：上限段、check 能力段补「单个 active Plan 的 note 数上限」；删掉 limit.md 描述。
- 新增 `.agents/domains/dsh/adr/019-Plan-note超限先保鲜.md`：记录 89、只查 active、报错阻断、保鲜定义。
- 不追平文档里 0.5.91、check `apply` 等与本地源码无关的漂移；如仍显眼，在 note 证据里单列。

## 验收

- 文档中检索 `limit\.md`、`readLimitTemplate` 无命中（历史 Plan 除外）。
- 文档里的 GUIDE 默认值、note 数量默认值与代码一致。
- `nano_flow_check` 通过（allow 既有文档漂移导致的旧问题，若有则单列）。

## 证据

- `nano_flow_check` 全工作区通过；ADR 019 已生成索引。
- 已改 `CONTEXT.md`、ADR 004、ADR 012、README，并新增 `adr/019-Plan-note超限先保鲜.md`。
- 未追平：CONTEXT 中 0.5.91 轮转、check `apply` 等既有漂移；`GUIDE.md` 正文只由 dream 维护，仍留有 21 KB 文案。
