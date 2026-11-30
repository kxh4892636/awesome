---
name: "007-新增compress-notes技能"
description: "按 writing-for-agents 撰写 compress-notes，check 超限时指向它，压缩目标远低于 89。"
status: blocked
reason: "第 4 步重排流程已实现并安装 0.5.93，等待用户验收"
related_noted: []
next_step: "用户验收后置 completed"
---

# 007-新增compress-notes技能

## 目标

新增随包技能 `compress-notes`，把「Plan note 超限后怎么保鲜」写成一个可复用循环。压缩目标不是刚好 89，而是压到证据允许的最小值，留出余量，避免下一轮又触发。

## 撰写依据

按 `writing-for-agents` 的方法写：一个循环、每步有完成条件、leading word 用「保鲜」、正向陈述、无重复解释。技能本身用 model-invoked，description 带触发分支，让 check 报错后模型能自己找到它。

## 改动

- 新增 `src/nano-flow/skills/compress-notes/SKILL.md`。
- `documents/check-domain.mjs` 的 note 超限文案加「调用 `compress-notes` 技能」。
- `check-domain.test.ts` 断言错误含 `compress-notes`；`runtime.test.ts` 清单加 `compress-notes`。
- `CONTEXT.md`、README、ADR 019 补该技能的入口。

## 技能内容

1. 盘点：按交付单元分组，标出结论、证据、状态、引用。
2. 合并：同交付单元合并，保留验收证据与 `## 相关` 链接。
3. 删除：只删查得回的内容，先搬走唯一事实并留指针。
4. 压缩后重排：合并与删除完成后，按保留 note 的顺序从 001 连续重编；同步文件名、`name`、`related_noted`、spec 追踪表。
5. 复核：`nano_flow_check` 通过，note 数低于上限并留余量。

## 验收

- 90 条 note 的 active Plan 报错含 `compress-notes`、当前条数、上限与「保鲜」。
- 技能正文有上述五步与完成条件；压缩与重排分成两段，不在压缩中途改号。
- 没有「压到 89 就停」的写法。
- provider 中 `compress-notes` 的 modelInvocable 为 true。
- `pnpm exec vp test src scripts` 全绿。

## 证据

- `compress-notes/SKILL.md` 已按 writing-for-agents 写成五步循环：盘点、合并、删除、重编号、复核；目标为证据允许的最小条数，不贴上限停。
- provider 测试断言 `compress-notes` 的 `modelInvocable` 为 true。
- check 超限文案已改为「调用 compress-notes 技能保鲜」；测试断言错误含 `compress-notes`。
- 第 4 步改为「压缩后重排」：合并与删除完成后统一从 001 连续重编，不在中途改号；`runtime.test` 断言正文含该步。
- 版本 0.5.93，tgz `.temp/release-0.5.93/kxh4892636-dsh-toolkit-0.5.93.tgz`，sha256 `d2e4dec0c35e235450c84195175500a3db49bef1f75519e6887613013ab8989a`；已安装到 profile `web`，磁盘 `compress-notes/SKILL.md` 第 36 行是「### 4. 压缩后重排」。
- 提交 `07af420`（技能）、`264206b`（0.5.93）。
