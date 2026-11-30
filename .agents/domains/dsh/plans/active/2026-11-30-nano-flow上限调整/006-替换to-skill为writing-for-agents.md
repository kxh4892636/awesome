---
name: "006-替换to-skill为writing-for-agents"
description: "删除 to-skill，原样导入 Matt Pocock 的 writing-for-agents，附 SOURCE/LICENSE 并更新技能清单。"
status: blocked
reason: "实现、测试、提交已完成，等待用户验收"
related_noted: []
next_step: "用户验收后置 completed"
---

# 006-替换to-skill为writing-for-agents

## 目标

用上游 `writing-for-agents` 替掉自写的 `to-skill`。上游正文原样导入，不翻译、不改写；升级时按固定 commit 重新同步。

## 来源

- 仓库：https://github.com/mattpocock/skills
- 路径：`skills/productivity/writing-for-agents`
- 固定提交：`255351f0a1d3a3a1b6fcf87200c1110f5e8c5777`（2026-11-29）
- 许可：MIT，Copyright (c) 2026 Matt Pocock

## 改动

- 删 `src/nano-flow/skills/to-skill/`。
- 新增 `src/nano-flow/skills/writing-for-agents/`：`SKILL.md`、`SKILL-MECHANICS.md`、`agents/openai.yaml` 原样复制；附根 `LICENSE` 与 `SOURCE.md`。
- `assembly/runtime.test.ts` 技能清单把 `to-skill` 换成 `writing-for-agents`，并断言 `to-skill` 不存在。
- `README.md`、`templates/workflow.md` 的活跃引用同步；历史 Plan 不改。

## 验收

- `skills/` 下无 `to-skill`，有 `writing-for-agents` 三件套 + `SOURCE.md` + `LICENSE`。
- provider list 含 `writing-for-agents`，模型可调用。
- 活跃源码与文档检索 `to-skill` 无命中（历史 Plan 除外）。
- `pnpm exec vp test src scripts` 全绿。

## 证据

- 上游提交 `255351f0a1d3a3a1b6fcf87200c1110f5e8c5777`；`SKILL.md`、`SKILL-MECHANICS.md`、`agents/openai.yaml` 与上游 sha256 一致。
- `to-skill` 已删除；provider 测试清单含 `writing-for-agents`，并断言 `to-skill` 不存在。
- 提交 `4cf0c16`；发布提交 `93f994d`；安装包 `dist/nano-flow/skills` 已无 `to-skill`。
- `pnpm exec vp test src scripts`：306 例全绿；`pnpm check` 通过。
