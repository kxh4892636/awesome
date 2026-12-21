---
name: "kaizen迭代个人指令与技能"
description: "按 kaizen 流程迭代工作区 AGENTS.md、nano-flow 提示词与 kxh-* 个人 skill，含两份 .agents 日志挖掘与领域文档基线核对"
status: in_progress
---

# kaizen迭代个人指令与技能

## 范围与模式

- 模式：原地更新并精简（用户确认）。
- 可写目标：根 `AGENTS.md`、`/home/kongxiaohan.xiaoyu/projects/kxh-workspace/AGENTS.md`、`repos/dsh-toolkit/src/nano-flow/prompts/{system,user}.md`、`repos/dsh-toolkit/src/nano-flow/skills/kxh-*` 个人 skill。
- 只读边界：非 `kxh-*` 第三方 skill、`.agents/domains/`、`GUIDE.md`、`.agents/skills/`。
- 日志来源：本工作区 `.agents/domains` 与 `/home/kongxiaohan.xiaoyu/projects/kxh-workspace/.agents/domains`，增量窗口 `startedAt >= 2026-12-16T02:48:31Z`。
- 注意：kxh-workspace 工作树有其他会话未提交改动，只碰其 `AGENTS.md`。

## 进度

- 已完成基线盘点与 3 切片并行挖掘启动（mine-a / mine-b / mine-c，共 115 个人类轮）。
- 待：汇总信号 → 提案确认 → 结构化替换与更新 → 校验构建提交。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
| [004-校验构建与本地提交](004-校验构建与本地提交.md) | dsh-toolkit 门禁/测试/构建/实物解析与两仓本地提交 | in_progress | — | 执行分仓提交 | — |
