# Workflows

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description |
| --- | --- |
| [001-vite-plus大版本升级](001-vite-plus大版本升级/001-vite-plus大版本升级.md) | 工作区统一工具链（vite-plus，内置 vite/vitest/tsdown）跨大版本升级时：先用目标版本 CLI 迁移，再按门禁逐项复核兼容设置。 |
| [002-拆分单仓为多个独立仓](002-拆分单仓为多个独立仓/002-拆分单仓为多个独立仓.md) | 把 pnpm 单仓里的多个包拆成各自带历史的独立 git 仓：subtree split 抽历史、整目录搬移保住 ignored 私有内容、逐仓独立化后建远端推送。 |
| [003-浏览器Figma转UI代码](003-浏览器Figma转UI代码/003-浏览器Figma转UI代码.md) | 通过 bsk 直接在已登录浏览器解析 Figma 设计稿（无需 Dev Mode 或 API Token），产出高保真 UI 代码并做浏览器视觉走查。 |
| [004-压缩Plan的Note数量](004-压缩Plan的Note数量/004-压缩Plan的Note数量.md) | 压缩 active Plan 的 note 数量：当 nano_flow_check 报超限或需要保鲜时，按交付单元合并、删冗余并连续重排，压到远低于上限。 |
| [005-代码编写与审查规范](005-代码编写与审查规范/005-代码编写与审查规范.md) | 编写、修改或审查代码时使用；核对目录层级、命名、代码规模、外部边界、测试布局及 TypeScript、CSS、React 规范。 |
| [006-知识笔记与Anki学习](006-知识笔记与Anki学习/006-知识笔记与Anki学习.md) | 整理 Markdown 知识笔记与多栏速查卡、制作 Anki 卡片，或按当日到期卡做知识面试；按目标路由到对应参考文档。 |
| [007-飞书美观文档编写](007-飞书美观文档编写/007-飞书美观文档编写.md) | 把素材写成排版美观的飞书文档：按 TLDR → 分节 → 行动组织 DocxXML，画板由 diagram-design 出 SVG，经 lark-cli 创建回读。 |
