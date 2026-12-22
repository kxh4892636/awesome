---
name: 004-Go工程化与React笔记对齐常见问题
description: 按「常见问题」补漏与裁冗余更新 Go（7 篇）、030-工程化（4 篇）、050-客户端/010-React（7 篇）。
status: completed
reason:
related_noted: []
next_step:
---

# 004-Go工程化与React笔记对齐常见问题

## 结果

- 由 `go-eng-react-updater` 完成 Go（7 篇）、工程化（4 篇）、React（7 篇）共 18 篇审校与更新。
- 手改稿保护：Go `001`/`004`、Vite `002`、Vue与React `007` 均完整保留用户手改；清理了 `001-GMP` 残留的「伪抢占」条目与断引，并将 `007` 的概念索引表格规范化为列表。
- 重点：补齐 Go Channel 底层锁与直拷、三色标记混合写屏障、Go 1.18+ slice 扩容公式、defer/return/panic 顺序、React Fiber 双缓存与 Lane 调度、SSR 水合流程等；修正 `005-渲染流程` 将 `useLayoutEffect` 误放绘制之后的错误与 `003-代码质量闸门` 的 `changlog` 拼写；裁剪未提问的「常见误区/常见坑/观察 GC」，将高频核心小节晋升到「常见问题」。
- H1/文件名变更：无；全部 `id` 保持不变。
- `note-metrics.py`：18 篇最长 178 行（0 超限），每节均值 3.4、P50 3.0、P90 6.0、超 8 条 0.0%。
