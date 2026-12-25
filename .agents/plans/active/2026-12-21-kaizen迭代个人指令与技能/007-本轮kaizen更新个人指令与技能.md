---
name: "007-本轮kaizen更新个人指令与技能"
description: "本轮 kaizen 完成基线盘点、3 切片挖掘、用户裁决、指令与个人技能更新、门禁验证并本地提交 dsh-toolkit 3d1a767"
status: completed
reason:
related_noted: []
next_step: "无；后续体感问题并回本note返工"
---

# 007-本轮kaizen更新个人指令与技能

## 基线（改前，2026-12-25 采样）

- 绑定：`dsh/active/2026-12-21-kaizen迭代个人指令与技能`。
- 字节基线：根 `AGENTS.md` 480 B；`kxh-workspace/AGENTS.md` 821 B；`prompts/system.md` 3312 B、`prompts/user.md` 748 B、`prompts/orchestration.md` 1320 B（三份合计 5380 B）。
- 7 个 `kxh-*` 个人 skill 合计 110122 B：kxh-kaizen 24544（3 文件）、kxh-learning 36713（4）、kxh-pretty-doc 17186（3）、kxh-flow 13782（6）、kxh-dream 12566（4）、kxh-compress-notes 3102（1）、kxh-code-spec 2229（1）。
- 已安装生效：web profile `@kxh4892636/dsh-toolkit` 0.6.29，`dist/nano-flow/prompts/{system,user,orchestration}.md` 与源码逐字一致。

## 技能注册名与调用策略（磁盘核对）

- `.agents/skills/`（9 个，均 model-invoked，无 `disable-model-invocation`）：browser-skill、domain-common、domain-dsh、domain-etf、domain-music、domain-nano-flow、domain-video、domain-wiki、nano-flow-cli。
- `repos/dsh-toolkit/src/nano-flow/skills/`：7 个 `kxh-*` 注册名 code-spec、compress-notes、dream、kxh-flow、kaizen、learning、pretty-doc，全部 model-invoked；10 个第三方目录中 reframe、sharpen、show-me、in-your-own-words、ponytail-audit 为 `disable-model-invocation: true`（user-invoked），diagram-design、hallmark、ponytail、ponytail-review、writing-for-agents 为 model-invoked。
- 本会话 catalog 与磁盘一致：只出现 code-spec / compress-notes / pretty-doc 三项个人 skill，dream / kxh-flow / kaizen / learning 不在 catalog（磁盘上却是 model-invoked，差异需在挖掘阶段确认是否为宿主装载范围所致）。

## git 状态（采样时刻）

- 容器根仓 awesome：`main`，工作树干净，HEAD `df79a223`。
- `repos/dsh-toolkit`：`main`，工作树干净，HEAD `7229646`（merge origin/main）。
- `kxh-workspace`：`master`，工作树有他人未提交改动 4 处，全在 `.agents/domains/funding/plans/active/2026-10-16-资金Agent与Skill迭代/`（`030-…`、`031-…`、`notes_index.md`、`spec.md`），本轮只读、避开。

## 增量窗口与切片（已完成）

- 窗口：`startedAt >= 2026-12-15T16:00:00Z`（2026-12-16 00:00 +08:00）。范围为 `/data00/home/kongxiaohan.xiaoyu/projects/awesome` 与 `/home/kongxiaohan.xiaoyu/projects/kxh-workspace/.agents`。
- 盘点：**14 个 log.jsonl、287 个人类 turn**。
- 3 切片均已完成：**A = 91 turn，B = 102 turn，C = 94 turn**（按 turn 数切分，互不重叠）。
- 口径备注：切片 C 中有 8 个 human turn 夹着轮转注入，统计为 94，纯用户书写约 86。
- 未纳入不计遗漏：近期两个 Plan 没有 log——本域 `2026-12-21-subagent轮转阈值压缩与并行调度` 与 etf 域 `2026-12-22-K线看板展示最新均线值`。

## 交叉信号（待筛选，保留简要）

- 最小改动与范围边界
- 先调研授权后实施
- 真入口验收及失败证据
- 白话机制说明
- 独立审查
- 显式 push 与真实版本核对
- 主从调度
- 个人技能摩擦

## 用户裁决与实施（2026-12-25）

- 用户裁决：**全部采用推荐项，但不加 learning 复习引导**。
- 提交：`repos/dsh-toolkit` 本地 `3d1a767`（`3d1a76711b966bd8d677e3fc20ab93600a343d5b`），15 文件 +206/-83。
- 字节：15 个目标文件 121997 → 127668 B；7 个 `kxh-*` 域 110122 → 112114 B。增长源于日志过滤与测试补强：核心 `kxh-flow` -418 B、`kxh-learning` -631 B，`kxh-kaizen` 因真实轮转与历史注入容错 +2876 B（`kxh-dream` +49、`kxh-pretty-doc` +116，其余不变）。
- 验证：`pnpm check`、`pnpm exec vp test run src scripts`（18 文件 225 用例）、`pnpm build` 全绿；`dist` 与源码逐字节同步；第三方 skill 与 frontmatter 零变化。
- 两轮审查：修复轮转混杂正文与 skills 计数、Markdown 链接检查围栏、`word_count` 近似、note `## 相关` 保护；最终 ready to commit。
- 证据覆盖：保留既有 14 个 `log.jsonl`、287 个人类 turn 的盘点与 3 切片证据。
- 边界：未 push、未 `pnpm pack`、未安装 profile；运行态技能目录需宿主重启后核对，不列为本轮剩余工作。

## 已生效规则漂移（窗口内）

- `prompts/user.md` 在 2026-12-24T19:58:21+08:00（`e35ce89`）改为四档思考强度，最高 `max`；晚于本轮起点，属窗口内已生效变更。
- `397ce63`（2026-12-24T19:34:35+08:00）默认开启调度并新增模型超时重试；`orchestration.md` 最后变更仍为 2026-12-22T23:06:42+08:00（`68e057a`），内容强调多子代理并发、分工与写入边界。
- `AGENTS.md`（480 B）最后提交 2026-12-16，窗口内未变；各 `kxh-*` 目录最后提交 2026-12-23T19:55:09（`d778275`，七项技能开放按需调用）。

## 下一步

- 无；后续体感问题并回本note返工。

## 相关

- [001-盘点基线并挖掘两份日志](001-盘点基线并挖掘两份日志.md) — 上一轮同型基线盘点，可对照口径
