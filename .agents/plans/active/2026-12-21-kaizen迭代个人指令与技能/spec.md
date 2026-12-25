---
id: d1c4c186-d0fc-4447-9c40-aa5f6f143026
name: "kaizen迭代个人指令与技能"
description: "按 kaizen 流程迭代工作区 AGENTS.md、nano-flow 提示词与 kxh-* 个人 skill，含两份 .agents 日志挖掘与领域文档基线核对"
status: completed
---

# kaizen迭代个人指令与技能

## 范围与模式

- 模式：原地更新并精简（用户确认）。
- 可写目标：根 `AGENTS.md`、`/home/kongxiaohan.xiaoyu/projects/kxh-workspace/AGENTS.md`、`repos/dsh-toolkit/src/nano-flow/prompts/{system,user}.md`、`repos/dsh-toolkit/src/nano-flow/skills/kxh-*` 个人 skill。
- 只读边界：非 `kxh-*` 第三方 skill、`.agents/domains/`、`GUIDE.md`、`.agents/skills/`。
- 日志来源：本工作区 `.agents/domains` 与 `/home/kongxiaohan.xiaoyu/projects/kxh-workspace/.agents`，增量窗口 `startedAt >= 2026-12-15T16:00:00Z`（2026-12-16 00:00 +08:00）。
- 注意：kxh-workspace 工作树有其他会话未提交改动，只碰其 `AGENTS.md`。

## 进度

- 2026-12-25 完成本轮（007）：基线盘点窗口 `startedAt >= 2026-12-15T16:00:00Z`，覆盖 14 个 log.jsonl、287 个人类 turn；3 切片 A(91)/B(102)/C(94) 完成，C 切片含 8 个夹轮转注入的 human turn（纯用户书写约 86）；两个近期 Plan 无 log 不算遗漏。用户裁决全部推荐但不加 learning 复习引导；`repos/dsh-toolkit` 提交 `3d1a767`（15 文件 +206/-83），15 目标文件 121997→127668 B、7 个 kxh 域 110122→112114 B（核心 flow -418、learning -631，kaizen 因轮转与历史注入容错 +2876）；`pnpm check`、18 文件 225 用例、`pnpm build` 全绿，dist 同步，第三方 skill 与 frontmatter 零变化；两轮审查修复轮转混杂正文与 skills 计数、链接检查围栏、word_count 近似、note 相关保护，最终 ready to commit。未 push/pack/install，运行态技能目录需宿主重启后核对（不列为剩余工作）。
- 2026-12-23 完成 005。各类任务按判断深度选择 `low`、`medium` 或 `high`，最高 `high`。本地提交 `d303adcc`，0.6.26 已安装到 `web`，582 个 dist 文件三方一致。未推送、未重启，当前宿主是否热加载尚未确认。

## 前期记录（001–004 已完成）

- 已完成基线盘点与 3 切片并行挖掘启动（mine-a / mine-b / mine-c，共 115 个人类轮）。
- 已完成提案确认、指令与个人技能更新、校验构建及本地提交。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
