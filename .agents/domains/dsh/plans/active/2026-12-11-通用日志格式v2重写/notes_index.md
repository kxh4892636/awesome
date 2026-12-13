# Notes Index

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Related Note |
| --- | --- | --- |
| [001-定义v2契约并重写plan-log生产者](001-定义v2契约并重写plan-log生产者.md) | 定义通用 log.jsonl v2 契约并破坏性重写 plan-log.ts：无截断、子代理同文件落盘、输入噪音清洗、多 step usage 累加与单测。 | 002-适配dream游标扫描与技能文档为纯v2 |
| [002-适配dream游标扫描与技能文档为纯v2](002-适配dream游标扫描与技能文档为纯v2.md) | 破坏性升级 dream/scan.ts、dream/tool.ts 与 dream/kaizen 技能及 README，仅支持 v2 并以 turn 为通用游标。 | 001-定义v2契约并重写plan-log生产者 |
| [003-迁移双工作区全量log.jsonl为v2并验证](003-迁移双工作区全量log.jsonl为v2并验证.md) | 将 kxh-workspace 与 awesome 下全部 24 份历史 log.jsonl（含 pi run 与坏行处理）重写为严格 v2 并通过真实扫描验证。 | 001-定义v2契约并重写plan-log生产者, 002-适配dream游标扫描与技能文档为纯v2 |
| [004-ponytail-review审查修复与本地提交](004-ponytail-review审查修复与本地提交.md) | 执行完整 ponytail-review 并自动修复全部有效问题，跑齐 dsh-toolkit 门禁与构建并完成本地 commit。 | 001-定义v2契约并重写plan-log生产者, 002-适配dream游标扫描与技能文档为纯v2, 003-迁移双工作区全量log.jsonl为v2并验证 |
