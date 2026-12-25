---
name: "003-按新规范重写知识笔记并同步 Anki"
description: "按最新 learning NOTE.md 重写 repos/wiki/docs/020-计算机 笔记，保留结构标识并按取舍判据强化判断、排障与边界，同步 Anki 卡片。"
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

## 第二轮（2026-12-17，最新 learning 技能）

- 9 个批次重写 `020-计算机` 全量 126 篇中的 119 篇，7 篇复验后符合新规范保留原样；文件名、H1、UUID、frontmatter 与「常见问题」均未变；
- `note-metrics.py`：126 篇、最长 126 行（上限 233）、超 8 条小节 0、每节条数均值 4.1/P90 6.0、单条字数均值 36.5/P90 53.0；
- 结构自检：0 处 frontmatter/H1/常见问题变化、无 `## 参考`、相对链接无缺失；
- `pnpm build`（repos/wiki）通过，仅保留既有 blogDir 缺失警告；
- Anki：磁盘 126 篇与 Anki 126 条笔记逐条比对正面/背面/牌组 0 差异；经用户确认删除孤立卡片 `1797398995430`（UUID `c8403aa9-0d65-49ca-af88-7c65f4d9d7e8`），`nnf anki sync` 同步成功；
- 改动在工作区（`repos/wiki` 119 篇与 Plan 文档）未提交。
