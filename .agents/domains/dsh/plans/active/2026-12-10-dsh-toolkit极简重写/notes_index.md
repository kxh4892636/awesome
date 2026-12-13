# Notes Index

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Related Note |
| --- | --- | --- |
| [001-底座与宿主层重写](001-底座与宿主层重写.md) | 重写 contract、host（store/services/tools/routes）、index 与 nested-skill，消除双重队列与 chokidar 失效风暴。 | 002-文档校验与dream纯TS提速重写, 003-预设装配轮转与轨迹日志重写 |
| [002-文档校验与dream纯TS提速重写](002-文档校验与dream纯TS提速重写.md) | 将 documents 与 dream 合并为纯 TS 同进程执行，实现快速 frontmatter 解析、缓存、真 plan 过滤与增量 log 扫描。 | 001-底座与宿主层重写, 003-预设装配轮转与轨迹日志重写 |
| [003-预设装配轮转与轨迹日志重写](003-预设装配轮转与轨迹日志重写.md) | 删除 compaction-bridge 与 mount-report，重写 preset/plugin/runtime/rotate/skills 与 planning（内存缓冲 plan-log 与 ETag note 快照）。 | 001-底座与宿主层重写, 002-文档校验与dream纯TS提速重写 |
| [004-前端TSX重写与单步构建](004-前端TSX重写与单步构建.md) | 以 6 个 TSX/TS 文件重写 client（接入 304 与 visibilitychange），移除 wrap-client.mjs 并开启 minify。 | 001-底座与宿主层重写, 003-预设装配轮转与轨迹日志重写 |
| [005-测试覆盖基准实测与审查提交](005-测试覆盖基准实测与审查提交.md) | 重建测试满足 80% 覆盖率与 vp check，跑性能与行数基准对比，完成 ponytail-review 修复后提交。 | 001-底座与宿主层重写, 002-文档校验与dream纯TS提速重写, 003-预设装配轮转与轨迹日志重写, 004-前端TSX重写与单步构建 |
