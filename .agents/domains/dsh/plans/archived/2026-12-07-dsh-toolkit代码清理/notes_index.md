# Notes Index

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Related Note |
| --- | --- | --- |
| [001-基础契约入口与host和nested-skill清理](001-基础契约入口与host和nested-skill清理.md) | 收敛 contract.ts 公共契约，清理 index.ts/host/nested-skill 死代码、重复 IO/队列与缺陷，修复 Windows 分层门禁与配置文档。 | — |
| [002-client前端死代码清理与目录重构](002-client前端死代码清理与目录重构.md) | 清理 client 死 CSS/死 Store/死图标，修复设置加载吞错与跨会话闪屏，拆解超长组件使 src/client 目录与 props 达标。 | 001-基础契约入口与host和nested-skill清理 |
| [003-nano-flow核心子模块清理与大函数拆分](003-nano-flow核心子模块清理与大函数拆分.md) | 清理 assembly/session/planning 历史轮转死代码，修复 rotate/create/mount-report 缺陷，去重并拆分 6 个超 89 行函数。 | 001-基础契约入口与host和nested-skill清理 |
| [004-documents与dream缺陷修复和超限拆分](004-documents与dream缺陷修复和超限拆分.md) | 修复 dream/scan 与 documents/lib 缺陷，清理死模板与未引用导出，去重格式化逻辑并拆分超 610 行文件与大函数。 | — |
| [005-ponytail审查全量验收与提交](005-ponytail审查全量验收与提交.md) | 运行全量 check/test/build，按 ponytail-review 审查 diff 并自动修复有效问题，提交代码并同步领域文档。 | 001-基础契约入口与host和nested-skill清理, 002-client前端死代码清理与目录重构, 003-nano-flow核心子模块清理与大函数拆分, 004-documents与dream缺陷修复和超限拆分 |
| [006-工作区清理废弃pi-toolkit内容](006-工作区清理废弃pi-toolkit内容.md) | 从工作区彻底删除已废弃的 pi-toolkit 与 pi 域所有目录、skill、配置声明及跨域死链，确保全工作区 nano_flow_check 通过。 | — |
| [007-新增随包diagram-design技能](007-新增随包diagram-design技能.md) | 引入上游 cathrynlavery/diagram-design 的 skills/diagram-design 为 dsh-toolkit 随包 skill，补齐 SOURCE.md/LICENSE、忽略规则、测试与构建验收。 | 005-ponytail审查全量验收与提交 |
| [008-提交pretty-doc并打包安装0.5.100到web-profile](008-提交pretty-doc并打包安装0.5.100到web-profile.md) | 按发布工作流提交 pretty-doc 改动与版本升级，执行 pnpm pack 与 dsh plugin --profile web add 安装并核验磁盘制品。 | 005-ponytail审查全量验收与提交, 007-新增随包diagram-design技能 |
