# Notes Index

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Related Note |
| --- | --- | --- |
| [001-浏览器解析Figma可行性探查与输入核查](001-浏览器解析Figma可行性探查与输入核查.md) | 实测 bsk 在无 Dev 权限的 Figma 网页端可提取的节点、样式、图层、截图与 SVG 能力，并读取测评用飞书 PRD 明确页面与状态范围。 | 002-设计并编写浏览器Figma-D2C技能 |
| [002-设计并编写浏览器Figma-D2C技能](002-设计并编写浏览器Figma-D2C技能.md) | 遵循 writing-for-agents，融合 codin-d2c-cli 与 codin-d2c-long-horizon 方法论，在 repos/dsh-toolkit/src/nano-flow/skills/ 创建浏览器直采 Figma 的 D2C skill。 | 001-浏览器解析Figma可行性探查与输入核查, 003-PRD与Figma端到端实测与效果测评 |
| [003-PRD与Figma端到端实测与效果测评](003-PRD与Figma端到端实测与效果测评.md) | 严格按新 skill 流程对指定飞书 PRD 与 Figma 设计稿执行提取、生成与浏览器运行视觉走查，产出客观测评报告与缺陷清单。 | 002-设计并编写浏览器Figma-D2C技能, 004-依据测评迭代技能并完成dsh-toolkit验收 |
| [004-依据测评迭代技能并完成dsh-toolkit验收](004-依据测评迭代技能并完成dsh-toolkit验收.md) | 修复实测暴露的 skill 缺陷，验证 dsh-toolkit 动态发现/单测/构建，更新相关领域文档并收敛 nano_flow_check。 | 003-PRD与Figma端到端实测与效果测评 |
| [005-发布并安装dsh-toolkit-1.0.1](005-发布并安装dsh-toolkit-1.0.1.md) | 按 dsh 001 发布工作流在 dsh-toolkit 提交 browser-figma-d2c、升级 1.0.1、打包 tgz 并通过官方 dsh CLI 安装到 web profile 核验磁盘一致。 | 004-依据测评迭代技能并完成dsh-toolkit验收 |
