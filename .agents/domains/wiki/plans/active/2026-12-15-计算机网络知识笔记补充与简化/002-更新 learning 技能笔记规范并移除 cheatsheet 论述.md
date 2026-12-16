---
name: "002-更新 learning 技能笔记规范并移除 cheatsheet 论述"
description: "改写 NOTE.md 强调 AI 时代人类真正需要学的内容与术语索引，删除 learning skill 中的 cheatsheet 论述。"
status: completed
reason:
related_noted: []
next_step: ""
---

# 002-更新 learning 技能笔记规范并移除 cheatsheet 论述

## 结果

- NOTE.md 新增「人类真正需要学的内容」与「术语索引」规范，强调判断、排障、风险、提问能力，少写可即查内容；
- 删除 NOTE.md 的 cheatsheet 整节与 SKILL.md 的速查卡/cheatsheet 路由，学习技能只保留知识笔记、Anki 与面试；
- 彻底删除 cheatsheet 资源：`render-sheet.mjs` 与 `assets/`（sheet.html、marked、mermaid），并移除 `note-metrics.py` 的速查卡分支；
- `pnpm exec vp check` 与全量测试通过（14 文件 166 用例）。
