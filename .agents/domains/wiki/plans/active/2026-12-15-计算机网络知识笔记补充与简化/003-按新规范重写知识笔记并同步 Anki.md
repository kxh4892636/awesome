---
name: "003-按新规范重写知识笔记并同步 Anki"
description: "按 learning NOTE.md 的人类真正需要学的内容与术语索引原则重写 repos/wiki/docs/020-计算机 笔记，删除低价值笔记并同步 README 与 Anki 卡片。"
status: completed
reason:
related_noted: []
next_step: ""
---

# 003-按新规范重写知识笔记并同步 Anki

## 范围

- 按 learning NOTE.md 的「人类真正需要学的内容」重写 `repos/wiki/docs/020-计算机` 剩余 114 篇笔记；
- 删除 12 篇纯查表/模板/历史型低价值笔记，把术语收进目录级 `术语索引.md` 并更新目录 README；
- 删除这些笔记对应的 Anki 卡片，若有 H1/文件名变化同步更新正面。

## 结果

- 11 个批次重写 114 篇笔记，保留文件名/H1/UUID/常见问题，压缩可即查内容，突出判断、取舍、排障与风险；
- 删除 12 篇低价值笔记，在 7 个目录建立 `术语索引.md` 并更新 README；修复 React 002 对已删生命周期笔记的断链；
- 删除对应 12 张 Anki 笔记/卡片与空的 `010-html` 牌组；校验 Anki 114 张与磁盘 114 篇一一对应；
- `note-metrics.py` 通过（114 笔记 + 7 术语索引，最长 126 行），`pnpm build` 通过。
