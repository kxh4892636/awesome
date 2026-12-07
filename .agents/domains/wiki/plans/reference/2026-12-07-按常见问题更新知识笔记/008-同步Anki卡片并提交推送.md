---
name: 008-同步Anki卡片并提交推送
description: 按 workflow 003 全树比对并同步本机 Anki 卡片，随后提交并推送 repos/wiki 改动。
status: completed
reason:
related_noted: []
next_step:
---

# 008-同步Anki卡片并提交推送

## 结果

1. **Anki 同步与复验**：
   - 全树比对 `deck:kxh*` 126 张卡与磁盘 126 篇笔记：125 张完全一致，仅 `noteId=1795423277028`（UUID `220d7dd8-67fc-4e60-a000-16eb28a330cc`）正面仍含旧文件名；
   - 通过 `nnf anki notes update` 将正面更新为 `计算机系统-多级缓存-多级缓存起什么作用？`（背面短链未变）；
   - 复验 10 个叶子牌组张数合计 126（`25+1+13+1+8+15+7+4+45+7`），与磁盘逐一对齐。
2. **提交与推送（`repos/wiki`）**：
   - `397b3d0 docs(020-计算机): 按常见问题双向对齐全量 126 篇知识笔记并重命名 005-多级缓存`
   - 已推送至 `origin/main`，工作区干净。
