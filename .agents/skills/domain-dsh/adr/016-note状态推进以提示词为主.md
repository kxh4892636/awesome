---
name: "016-note状态推进以提示词为主"
description: "开工即 in_progress 靠固定提示词落地；check 只对 active+pending 且有未提交改动的 note 报警，不改状态、不派生。"
status: accepted
---

# 016-note 状态推进以提示词为主

## 背景

2026-11-09 为降低多次写入成本取消了「状态先行」。开工时如何标记正在做的工作仍需明确。

现场因此是「默认不用、偶尔用」：19/84 条 note 在 `pending` 下改过正文，54/170 次提交落在 `pending`；077/081/082/083 各 11/4/10/3 次提交、0 次 `in_progress`，而同一天 078 置过一次并保持 10 次提交（口径与来源见 [spec](../../../plans/reference/2026-11-24-note状态推进约束/spec.md) 的「证据」）。面板上的 `in_progress` 近乎空档，看不出哪条正在做。

当时 `pending` 本身是合法状态，校验无法仅靠字段判断是否已开工。

## 决策

主杠杆放固定提示词——dsh 的 `system.md` note 段一行：开工即 `in_progress`。

`nano_flow_check` 只做旁证：`active` Plan 里 `pending` 的 note 若正文去首尾空白后超过 120 字节、description 不以「占位」开头、且已跟踪但有未提交改动（`git status` 的 M/R），报一条 `pacing` 警告。不自动改状态、不从告警派生 spec 状态、不新增 spec 模板骨架。

## 后果

- 警告随未提交改动常驻：正常节奏「写 → check → commit」里第一次 check 就会提示，提交后消失。
- Git 命令失败或超时（2 秒）时跳过该 Plan 的告警。遇到下一个有候选 note 的 Plan 时重试。把首次失败缓存到本轮结束的原型在 Git 恢复后漏了两条警告，不能按等价提速计入。
- `??` / `A` 的新建 note 不报：刚建的 Plan 整目录未跟踪，首轮只靠提示词。
- 告警只提醒核对开工状态。是否需要外部条件才能继续，按 ADR 006 判断。

## 相关

- [001-固定提示词补note状态推进规则](../../../plans/reference/2026-11-24-note状态推进约束/001-固定提示词补note状态推进规则.md) — 两包 `system.md` 的一行与断言
- [002-nano-flow-check增加pending未提交告警](../../../plans/reference/2026-11-24-note状态推进约束/002-nano-flow-check增加pending未提交告警.md) — `pacing.mjs` 的判定与两包接线
- [006-note阻塞态以reason表达](006-note阻塞态以reason表达.md) — 状态与 `reason` 口径
- [校验故障对照](../../../plans/active/2026-12-26-DSH工具箱精简与性能可行性调研/artifacts/evidence.md) — 用首次 Git 查询失败、随后恢复的序列复核告警。
