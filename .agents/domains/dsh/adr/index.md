# ADR

<!-- 由 nano_flow_check 生成，请勿手改 -->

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
| [009-Plan绑定只经bind工具](009-Plan绑定只经bind工具.md) | 会话↔Plan 绑定只由 nano_flow_bind 写入；check 与 plan-log 不自动绑定。轮转是唯一例外，把旧会话自己那条绑定过继给新会话（013）。 | accepted |
| [010-note按交付单元划分](010-note按交付单元划分.md) | note 以可独立验收的交付单元划分：同单元返工并入，只有验收或状态需分别表达时才拆。 | accepted |
| [011-预设挂PTC执行器](011-预设挂PTC执行器.md) | nano-flow 预设直接挂 dsh-tool-executor-ptc，并以宿主 code-runtime 为前提；已弃用的呈现选型器不再使用。 | accepted |
| [012-源码按能力分层](012-源码按能力分层.md) | nano-flow 源码按能力分六个目录、发布布局 dist/nano-flow 不变，分层与提示词硬规则用测试断言固定。 | superseded |
| [013-轮转把Plan绑定过继给新会话](013-轮转把Plan绑定过继给新会话.md) | 轮转后把旧会话自己那条绑定写进新会话 id，看板与轨迹立刻续上同一 Plan；只认旧绑定，不恢复「唯一 active Plan」启发式。 | accepted |
| [014-dream按存量与盘点维护而不只吃增量](014-dream按存量与盘点维护而不只吃增量.md) | dream 的输入除游标后的新 turn 外，还包括每域全部 active+reference 的存量 Plan 与领域文档盘点；无增量轮次照样复核，并可归档无用的 reference Plan。 | accepted |
| [015-轮转不扣用户promptRPC](015-轮转不扣用户promptRPC.md) | 轮转命中后立即回 accepted，四步在后台跑，避免客户端断连丢消息与输入框残留。 | — |
| [016-note状态推进以提示词为主](016-note状态推进以提示词为主.md) | 开工即 in_progress 靠固定提示词落地；check 只对 active+pending 且有未提交改动的 note 报警，不改状态、不派生。 | accepted |
| [017-pretty-doc产出飞书文档并走svg画板](017-pretty-doc产出飞书文档并走svg画板.md) | 手调 pretty-doc 只产出飞书文档：DocxXML 承载版式，画板用 diagram-design 模板出 SVG、皮肤按元素属性写；配色走 Lark 色板。 | accepted |
| [018-cheatsheet用html分栏经chrome出png](018-cheatsheet用html分栏经chrome出png.md) | cheatsheet 用 Markdown 作源、HTML/CSS 分栏、Chrome headless 截 300dpi PNG；随包 marked 解析富文本与 mermaid，固定 4 栏。 | accepted |
| [019-Plan-note超限先保鲜](019-Plan-note超限先保鲜.md) | 单个 active Plan 的 note 默认上限 89，超过时 check 报错并要求先合并或删除 note。 | accepted |
| [020-源码与校验扁平化重写](020-源码与校验扁平化重写.md) | dsh-toolkit 1.0.0 起源码按宿主面加能力扁平分层，校验与轨迹扫描改为进程内 TS，撤销六目录能力分层与独立 .mjs 脚本。 | accepted |
