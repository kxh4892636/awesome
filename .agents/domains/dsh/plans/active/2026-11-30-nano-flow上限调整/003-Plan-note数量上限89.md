---
name: "003-Plan-note数量上限89"
description: "新增 planMaxNotes=89，面板可调，active Plan 的 note 超限时 check 报错并要求先保鲜。"
status: blocked
reason: "实现、测试、提交已完成，等待用户验收"
related_noted: []
next_step: "用户验收后置 completed"
---

# 003-Plan-note数量上限89

## 目标

给单个 `active` Plan 增加 note 数量上限，默认 89，面板可调；超过时 `nano_flow_check` 报错阻断，要求先把 note 数量压回上限内。

## 改动

- `src/contract.ts`：`NanoFlowSettings` 加 `planMaxNotes: number`，默认 89，注释说明只约束 active Plan。
- `src/nano-flow/documents/lib/base.mjs`：`DEFAULT_LIMITS` 加 `planMaxNotes: 89`。
- `src/nano-flow/documents/check-domain.mjs`：`scanPlan` 收集完 notes 后，若 `lifecycle === "active"` 且 `notes.length > ctx.limits.planMaxNotes`，在 Plan 目录记一条 error；文案写明当前条数、上限，并提示「先保鲜：合并同交付单元、删除已被证据覆盖的 note」。
- `src/client/panel.ts`：`SETTING_FIELDS` 加 `{ key: "planMaxNotes", label: "Plan note 数", unit: "条", scale: 1, integer: true }`。
- `src/client/host-api.ts` 与 `src/host/nano-flow-settings.ts`：字段白名单加 `planMaxNotes`。
- 测试：89 条通过、90 条报错；reference 的 90 条不报；面板字段保存与单字段复位。

## 验收

- active Plan 89 条 note：check 通过；90 条：check 失败，错误含「90」「89」「保鲜」。
- reference / archived Plan 90 条 note：不触发该错误。
- 面板出现「Plan note 数（条）」，默认 89；改成 90 保存后，90 条 note 的 active Plan 通过。
- `pnpm exec vp test src` 全绿。

## 边界

- 只数 Plan 根目录下的 `NNN-*.md`，不含 `spec.md` 与 `notes_index.md`。
- 不把 89 写成提示词常量；check 从 `--limits` 取面板值。
- 不自动合并或删除 note；只报错，由人和模型按「保鲜」定义处理。

## 证据

- 新测试覆盖：active 90 条报错、89 条通过、reference 90 条不报；错误含当前条数、上限与「保鲜」。
- 面板测试覆盖默认 89 与复位；设置白名单与 checker 默认值同步。
- 本机设置已加 `planMaxNotes: 89`；提交 `8b60aea`，自定义上限测试 `b5c67f6`。
