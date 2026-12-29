# ADR

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status |
| --- | --- | --- |
| [001-嵌套skill任意深度发现](001-嵌套skill任意深度发现.md) | 在项目与用户 .agents 树中任意深度发现合法 SKILL.md，并保留来源优先级。 | accepted |
| [002-会话管理改由宿主路由与按钮](002-会话管理改由宿主路由与按钮.md) | 早期会话管理以模型工具交付；当前撤回改为宿主路由 + 会话工具栏按钮。 | superseded |
| [003-内容搜索不再由本插件补丁启用](003-内容搜索不再由本插件补丁启用.md) | 早期用上游 session-query 与 patch 启用内容搜索；当前 toolkit 不再打这个补丁。 | superseded |
| [004-会话初始化上下文以系统消息注入](004-会话初始化上下文以系统消息注入.md) | 会话启动上下文以系统提示词段注入，不伪装成用户消息触发模型调用。 | accepted |
| [005-fake-ip解析经代理声明修正](005-fake-ip解析经代理声明修正.md) | mihomo fake-IP 返回保留网段导致 web fetch 被拒时，用 harness home 代理声明修正。 | accepted |
| [006-note阻塞态以reason表达](006-note阻塞态以reason表达.md) | note 用 blocked + reason 表达等待，放弃 waiting/needs 与 DAG，按状态和 next_step 推进。 | accepted |
| [007-dream由宿主定时任务投递新会话](007-dream由宿主定时任务投递新会话.md) | dream 由宿主 Schedule 每日把 dream 指令投到新建的 nano-flow 会话，不内建定时器；游标让至少一次投递变幂等。 | accepted |
| [008-轮转绑定继承旧会话的Plan](008-轮转绑定继承旧会话的Plan.md) | 轮转后的自动绑定继承轮转前会话的 Plan，与工作区 active Plan 数量无关；无绑定或目录失效时跳过。 | superseded |
| [009-Plan绑定只经bind工具](009-Plan绑定只经bind工具.md) | 仅 nano_flow_bind 建立或切换绑定。按 UUID 重查 Plan，原生压缩沿用原会话。 | accepted |
| [010-note按交付单元划分](010-note按交付单元划分.md) | note 以可独立验收的交付单元划分：同单元返工并入，只有验收或状态需分别表达时才拆。 | accepted |
| [011-预设挂PTC执行器](011-预设挂PTC执行器.md) | Nano Flow 经宿主 PTC 注册表向 run_code 提供工具，按实际会话中的 SDK 验收。 | accepted |
| [012-源码按能力分层](012-源码按能力分层.md) | nano-flow 源码按能力分六个目录、发布布局 dist/nano-flow 不变，分层与提示词硬规则用测试断言固定。 | superseded |
| [013-轮转把Plan绑定过继给新会话](013-轮转把Plan绑定过继给新会话.md) | 旧版跨会话轮转只过继原会话的绑定。现行原生压缩沿用原会话。 | deprecated |
| [014-dream按存量与盘点维护而不只吃增量](014-dream按存量与盘点维护而不只吃增量.md) | dream 的输入除游标后的新 turn 外，还包括每域全部 active+reference 的存量 Plan 与领域文档盘点；无增量轮次照样复核，并可归档无用的 reference Plan。 | accepted |
| [015-轮转不扣用户promptRPC](015-轮转不扣用户promptRPC.md) | 旧版轮转提前受理输入以避免客户端断连，现行预设已移除该流程。 | deprecated |
| [016-note状态推进以提示词为主](016-note状态推进以提示词为主.md) | 开工即 in_progress 靠固定提示词落地；check 只对 active+pending 且有未提交改动的 note 报警，不改状态、不派生。 | accepted |
| [017-pretty-doc产出飞书文档并走svg画板](017-pretty-doc产出飞书文档并走svg画板.md) | 手调 pretty-doc 只产出飞书文档：DocxXML 承载版式，画板用 diagram-design 模板出 SVG、皮肤按元素属性写；配色走 Lark 色板。 | accepted |
| [018-cheatsheet用html分栏经chrome出png](018-cheatsheet用html分栏经chrome出png.md) | 历史方案。learning 已移除用 HTML 分栏和 Chrome 截图生成 PNG 速查卡的路由。 | deprecated |
| [019-Plan-note超限先保鲜](019-Plan-note超限先保鲜.md) | 单个 active Plan 的 note 默认上限 89，超过时 check 报错并要求先合并或删除 note。 | accepted |
| [020-源码与校验扁平化重写](020-源码与校验扁平化重写.md) | 工具箱校验、扫描改为进程内 TypeScript 的取舍，以及后续精简与性能评估的比较口径。 | accepted |
