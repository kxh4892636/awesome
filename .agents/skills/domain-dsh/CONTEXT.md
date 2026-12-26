---
name: 'DSH'
description: '工作区自研 DeepSeek Harness 扩展的业务域：独立插件包、可开关工具与 Nano Flow 预设。'
relations:
  - to: 'nano-flow'
    description: 'DSH 的 nano-flow 预设负责 Plan、领域文档和记忆维护。随包 learning 技能通过 nnf anki 操作本机 Anki。'
metadata:
  owner: 'dsh'
---

# DSH

工作区自研 DeepSeek Harness 扩展的业务域：以独立插件包承载一组可独立开关的工具（嵌套 skill 发现、office 技能屏蔽等），并提供 Nano Flow Agent 预设，与上游仓库解耦。

## Language

### 嵌套 skill 发现

**嵌套 skill**：
位于 `.agents` 树中、处于内建一层形态之外的 `SKILL.md` 技能；由本域插件任意深度发现。
_Avoid_：子 skill、深层 skill、二级 skill

**内建一层形态**：
`.agents/skills/<skill>/SKILL.md`（及根下平铺 `.md`），DSH 内建 provider 唯一发现的技能位置。
_Avoid_：顶层 skill、直接子级 skill

**注册名**：
嵌套 skill 在 DSH 目录中的名称，取自 skill frontmatter 的 `name` 原样。
_Avoid_：命名空间名、前缀名

**声明优先**：
同来源内同名技能冲突时内建一层形态胜过嵌套 skill 的取胜规则；显式声明者胜。跨来源仍按上游来源序（project > custom > user > bundled）。
_Avoid_：嵌套优先、注册顺序优先

### 工具集

**工具集**：
一个插件包内可独立开关的多项能力；`@kxh4892636/dsh-toolkit` 是唯一实例。
_Avoid_：插件集合、子插件

**工具开关**：
按工具 id 持久化的启用状态，宿主持有、面板可写；关闭即卸载该工具在宿主与界面的全部效果。
_Avoid_：配置项、feature flag

**office 屏蔽**：
把宿主机内置的 office 技能从技能注册表读取面（`list` / `snapshot` / `get`）过滤掉的开关效果；不注销 provider、不改技能文件，关闭即还原。
_Avoid_：删除 office 技能、卸载 office 插件

**模型响应超时**：
`model-timeout` 默认关闭。启用后，插件通过宿主 `settings` 将根级和各 provider 的 `streamIdleTimeoutMs` 设为同一时长。按正整数秒设置，默认 60 秒。宿主在连续无数据达到阈值时中断请求，按自身策略重试。只要持续有数据，请求总时长可以超过阈值。

插件在覆盖前分别记下原值，配置更新时也会处理新增的 provider。关闭后恢复各自的原值，原先没有该字段的就移除。恢复失败时工具标记为 `failed`，保留原值供重试（002-模型响应超时主动中断并重试）。
_Avoid_：自建重试循环、总超时、改宿主仓库

### 无限故事

**无限故事插件**：
独立仓 [`dsh-infinite-story`](../../../repos/dsh-infinite-story)（包名 `@kxh4892636/dsh-infinite-story`）的 DSH 插件：把长篇故事跑成持久状态机——规则进系统提示、状态落盘、写作时拦截漂移；故事模式默认关，一次只对一个会话生效。与 `dsh-toolkit` 分开发布，设计见 [2026-10-31-无限故事插件](../../plans/reference/2026-10-31-无限故事插件/spec.md)。
_Avoid_：dsh-toolkit 的一个工具、story 插件

### Nano Flow 预设

**nano-flow 预设**：

本插件声明的 Agent 预设。它装配固定提示词、工作区 `AGENTS.md` 中的 DREAM 块和随包技能，通过 PTC 提供 `nano_flow_create`、`nano_flow_bind`、`nano_flow_check`、`nano_flow_dream`。校验和扫描在进程内执行。工具呈现和源码分层的依据见 ADR 011、020。

版本曾从 1.0.5 回到 0.6.x，同一版本号也有不同构建。查能力时核对源码提交、安装件和实际会话。随包技能以当前目录和 provider 注册表为准，第三方技能的来源与本地差异查各自的 `SOURCE.md`。

> 纠正（2026-12-24，006-七个随包技能允许模型调用、004-同步工作区并安装合并版）：两个 0.6.29 安装包分别核对了 581 和 594 个文件。版本号无法唯一标识制品。
_Avoid_：流程开关、nano-flow 命令行

> 纠正（2026-12-22，wiki 011-更新 learning 笔记示例图解规范并本地安装）：版本按仓内与目标 profile 的 `package.json` 分别核实。`code-implement` 的替代技能名为 `kxh-flow`。

随包技能 `code-spec`、`compress-notes`、`dream`、`kxh-flow`、`kaizen`、`learning`、`pretty-doc` 均支持用户手动调用和模型按需调用。加载技能不扩大任务授权范围。

**learning**：

DSH toolkit 随包技能 `kxh-learning`，注册名 `learning`。Markdown 知识笔记读 `NOTE.md`，制卡读 `ANKI.md`，两者都要时先写笔记再制卡。站点目录、短链和牌组映射归 wiki。

- 内容验收先分清综述和定向问题。综述保留核心分支，机制写到足以解释代价和适用条件。用相邻场景、条件变化和一条易误信的 AI 建议自测判断依据。
- 在技能目录运行 `python3 scripts/note-metrics.py <文件或目录> --check`。逐篇检查整份 Markdown ≤ 377 行和七项分布上限，按未取整值判定。该行数只约束知识笔记。Plan 的 note 数量与字节上限见「生效上限」。

> 纠正（2026-12-23，001-重写知识笔记生成规则与示例、002-试写验收与本地安装，toolkit `65ccb41`）：learning 已移除速查卡路由。ADR 018 仅留作历史。

**固定提示词**：

- [system](../../../repos/dsh-toolkit/src/nano-flow/prompts/system.md) 与工作区 `AGENTS.md` 的 DREAM 块由[预设插件](../../../repos/dsh-toolkit/src/nano-flow/plugin.ts)组装。`contextMaxBytes` 只限制 CONTEXT.md 的篇幅。
- [user](../../../repos/dsh-toolkit/src/nano-flow/prompts/user.md) 每轮追加。创建子代理显式传 `provider`、`model`、`reasoning_effort`。查找提取用 `low`，整理比较用 `medium`，复杂权衡用 `high`，极复杂任务用 `max`。不支持时选最接近且不超过目标的档位。
- [orchestration](../../../repos/dsh-toolkit/src/nano-flow/prompts/orchestration.md) 只在当前会话开启调度模式时注入。开关按 `sessionId` 存在 `$DSH_HOME/toolkit/nano-flow-scheduling.json`，新会话默认开启，显式关闭保存为 `false`，已有设置优先，忽略旧全局 `schedulingMode`。主会话划清依赖和写入边界，同轮派出独立任务后结束回合。子代理实际执行，按需直接交换信息，最终结果自动回传。转向用 `send_message`，不用 `wait_agent`（001-默认开启 Nano Flow 调度模式、003-子Agent并行调度提示词优化）。
_Avoid_：persona、系统提示

> 纠正（2026-11-08，note 006）：本节原写 `prompts/agents.md`；该文件已改名为 `prompts/system.md`，注入段名 `nano-flow:system`（原名会被当作 `AGENTS.md` 自动注入）。

**领域文档**：
`.agents/skills/domain-<slug>/` 是领域目录。`SKILL.md` 是入口，`CONTEXT.md` 定义术语和边界，`questions/`、`adr/`、`workflows/` 存放问题、决策与工作流。用 `nano_flow_create({ kind: "domain", domain: "dsh" })` 补齐领域骨架。workflow 只校验 `<名>/<名>.md` 入口，细节、脚本和资源按业务功能就近放置，由入口用相对路径引用。
_Avoid_：wiki、知识库、notes.json

**文档校验**：

`nano_flow_check` 默认检查整个工作区，包括领域入口、Plan UUID、YAML 头、编号、篇幅、状态与 active Plan 的 note 数量。只查单域时传 `domain`（如 `dsh`），只查单个 Plan 时传 `plan`（UUID 或唯一目录名）。同时提供时分别检查两者。

检查会修复确定性问题，如派生 spec 状态、对齐文件名和清理非 blocked 的 reason。工具更新各分区 `index.md`、`notes_index.md` 和 spec 的「追踪 Note」（只列未完成项）。不生成总图，不写绑定。若有自动修复，重跑至 0 报错、0 自动修复。规则见 [rules.ts](../../../repos/dsh-toolkit/src/nano-flow/documents/rules.ts) 与 [validate.ts](../../../repos/dsh-toolkit/src/nano-flow/documents/validate.ts)，入口见 [check.ts](../../../repos/dsh-toolkit/src/nano-flow/documents/check.ts)。
_Avoid_：自动纠正、静默改写

**Plan**：

Plan 独立存放在 `.agents/plans/{active,reference,backup}/<目录名>/`。`spec.md` 头字段 `id` 是稳定 UUID，改名或迁移时保留。生命周期由所在目录决定，迁移时同步相对链接、复核绑定并运行校验。`spec.md` 与 note 记录工作状态，索引与面板是派生视图。开工即置 note 为 `in_progress`，`blocked` 必写 `reason`，`completed` 不代表用户已验收。

经用户确认后，调用 `nano_flow_create` 创建 Plan，传 `kind: "plan"` 和 `name`（如 `2026-12-01-支付改造`），默认进入 `active`。创建 note 用 `kind: "note"` 和 `plan`（UUID 或目录名），传 `title` 自动编号，或传带编号的 `name`。两者都不传 `domain`，创建后不会自动绑定。
_Avoid_：story、DAG、任务列表

**交付单元**：
note 的划分单位：一个可独立验收的交付物；同一单元内的返工、补测、修正与验证并入原 note，只有验收条件或状态需要分别表达（会单独 `blocked`、单独验收）时才拆（[ADR 010](adr/010-note按交付单元划分.md)）。
_Avoid_：原子子任务、按主题聚合

**批量写**：

工作状态有实际变化时写回当前 Plan 的范围、进度、证据与未验边界，不在只读研究轮制造文档改动。工作区仍最多两批人工文档写入；生成物只由校验工具写。面板/索引允许轮内滞后；不是所有输入都要求跨域维护一遍。
_Avoid_：状态先行、实时逐条写

**会话↔Plan 绑定**：

表在 `$DSH_HOME/toolkit/nano-flow-plan-bindings.json`，按会话保存 `planId`、`planPath`、`cwd`、`boundAt`；同会话只有一个绑定，用 `nano_flow_bind` 的 `plan` 传 UUID 或目录名，再次调用即切换。只有显式 bind 写绑定，create/check/dream 都不暗写。绑定只决定 Note 看板与 `log.jsonl` 的落点，不改 Plan 内容与 note 状态。入口见[绑定工具](../../../repos/dsh-toolkit/src/nano-flow/planning/tools.ts)和[表读写](../../../repos/dsh-toolkit/src/nano-flow/planning/state.ts)。
_Avoid_：当前 Plan、任务上下文

**生效上限**：
toolkit 面板「Nano Flow 设置」维护的数值来源，持久化在 `$DSH_HOME/toolkit/nano-flow.json`；上限只由面板与 `nano_flow_check` 生效，不再向提示词注入「篇幅限制」块，不把具体数字写死在提示词里。

面板的整组恢复默认与单字段复位只改表单草稿，保存后写入磁盘。`contract.ts` 的 `DEFAULT_NANO_FLOW_SETTINGS` 定义文档出厂值。spec 34 KB / note 13 KB / 描述 144 字 / 单个 active Plan 89 条 note / CONTEXT 89 KB / question 13 KB / ADR 8 KB / workflow 34 KB / DREAM 块 21 KiB。两种压缩阈值的生效时机见「上下文重置」（004-面板配置子代理压缩阈值）。

note 数超过 `planMaxNotes` 时，check 报错并指向随包 [compress-notes](../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-compress-notes/SKILL.md) 技能；技能做盘点、合并、删除、重编号与复核，目标是证据允许的最小条数，不贴着上限停。
_Avoid_：魔法数字、硬编码阈值

**上下文重置**：

保持同一会话和活体 agent，经[压力监听与 controller 包装](../../../repos/dsh-toolkit/src/nano-flow/rotate.ts)自动轮转：订阅 `sessionProjections.onChanged` 的 `contextPressure`，挂载时扫描一次 live sessions，设置面板更新（订阅设置存储）时复查全部 live sessions；只处理主会话（非 subagent、delegationDepth 为 0）、实际组合预设为 `nano-flow`、有活体 agent 且能取到 `compaction.compactNow` 的会话，按 `projectedTokens ?? pressureTokens >= contextWindow * rotateAt` 判越线。agent 或预设暂不匹配不写锁存，后续高压事件可重试；缺压缩服务按高压期去重 warn 一次。越线确认目标后登记 pending 并按存活会话对象写入高水位锁存（WeakSet，不设淘汰容量），不强杀正在执行的工具或流式输出：若 `agent.status === "running"` 且宿主 `inbox.nextTurn` 为空，直接以 `mode: "steer"` 注入前置检查点（告知即将执行轮转，暂停进行中任务、更新 `spec.md` 与 note 后结束本轮），在下一 step 边界介入并等当前 turn 正常 `turn/end`（若 `steer` 落盘前原 turn 已结束则改等新 turn）；空闲、未暴露 `status` 或 `inbox.nextTurn` 已有预存消息时先等 `agent.whenIdle`（10 分钟超时）再以 `mode: "queue"` 注入检查点。检查点拒绝、异常结束（`aborted`/`error`/`blocked`）或超时只 warn、按 `rpcId` 清理 `inbox` 中未消费的残留检查点消息并中止本次轮转（不压缩、不误发后置恢复）；正常结束后等空闲调 `compactNow`（失败只 warn），再以 `mode: "queue"` 注入后置恢复（告知轮转已结束，读 `spec.md` 与 `notes_index.md`、执行 `nano_flow_check`，有未完成任务则继续执行），宿主 `accepted` 即收尾放行。后置恢复开头固定一行 `/kxh-flow`，宿主把该恢复消息记为 `source.kind === "user"`，恢复轮即按技能手势注入 kxh-flow 技能正文（[question 019](questions/019-轮转后输入里的skill手势还触发吗.md)）。登记起同会话新到的 queue 请求延后确认并保留各自 `AbortSignal`：入队前已中止直接拒绝，等待中取消移出 FIFO 并拒绝原 Promise 且不再投递；收尾用各调用者原 receiver 与原信号调用真实 `prompt` 准入并结算原 Promise（排在后置恢复之后）。steer 与其他会话不截。压缩后记录是否降压（`lowered`），收尾若未降压且仍高则保持锁存，已降压则清锁存，若放行期续跑已再次越线则立即补触发二次轮转。关闭开关中止后续注入并按序结算暂存请求。轮转不换会话，子 agent 与后台 job 原样存活。
_Avoid_：建新会话、归档、删除会话日志、改 `session.v4.jsonl.zstd`

**子代理压力压缩**：

[预设插件](../../../repos/dsh-toolkit/src/nano-flow/plugin.ts) 在 `agent/pre-step` 对 `origin === "subagent"` 或 `delegationDepth > 0` 的任务调用原生 `compactIfNeeded(agent, "pressure", signal)`，覆盖 spawn、fork 与嵌套委派。`auto: false`，`retainRatio` 为 0.13，实际触发点还受输出预留和 headroom 限制。主会话沿用检查点、空闲时 `compactNow`、后置恢复的流程，不能用 0.13 推算其保留量（001-subagent支持轮转阈值压缩）。

> 纠正（2026-12-23，004-面板配置子代理压缩阈值）：主会话 `rotateAt` 默认 0.55，保存会复查活跃会话。子代理阈值 `subagentThresholdRatio` 可独立配置，范围 `(0.13, 1]`，默认及旧配置缺项时取 0.4。保存后重启 DSH，下次预设注册才读取。面板回显只能证明设置值。

**恢复只读**：
用户说“恢复”“继续”且会话还没加载 Plan 时先调用 `nano_flow_bind` 绑定目标 Plan，再只读加载：读 `spec.md` 与 `notes_index.md`，报告进度与可推进队列；除 bind 的会话绑定外不写文件、不执行 note。恢复报告之后的第一条用户消息才放行；用户已在恢复消息里给出具体任务时不等待这条放行，bind 后直接执行该任务。
_Avoid_：自动续跑、恢复即执行

**note 面板**：

nano-flow 输入框上方的只读面板，绑定有效时默认展开，未绑定时隐藏。可见页面按 `sessionId` 每 5 秒请求快照，标题、摘要与列表共用该快照。面板不初始化身份、不改日志。

- 标题取当前绑定 `spec.md` 的 YAML `name`（`planTitle`），缺失或空白时回退到目录名（`planName`）。快照每次读取完整 spec，标题参与 ETag，改名时即使 mtime 未变也会刷新。
- 列表直接读取编号 note 的前 4 KB，按修改时间和大小缓存，跳过 completed，坏头显示 blocked（005-Note面板显示绑定Plan标题）。
_Avoid_：待办面板、todo 面板、任务列表

**Plan 轨迹日志**：

预设主会话每个完整 turn 结束时，[producer](../../../repos/dsh-toolkit/src/nano-flow/planning/plan-log.ts) 按 [log-schema.ts](../../../repos/dsh-toolkit/src/nano-flow/log-schema.ts) 的契约向 Plan 目录下的 `log.jsonl`（与 spec.md 同级）追加 `v: 2` 的 `session` / `turn` / `event` 记录：turn 带 sessionId、整数 turn、输入输出与 tools 的 name/args/ok/result，全量落盘不截断；子代理沿 parentSession 写同一份日志。绑定切换后新轮次写入新 Plan 的日志。dream 用 `nano_flow_dream` 按「Plan + 会话」游标读它，不自己扫。运行态改写 v2 要宿主重启装载新版本，验收见 [note 004](../../plans/backup/2026-12-11-通用日志格式v2重写/004-ponytail-review审查修复与本地提交.md)。
_Avoid_：会话转录、原始事件日志、audit log

### 记忆维护（dream）

**记忆分层**：

L0 是本机轨迹及原事件指针，L1 是 spec/note 工作结论，L2 是领域知识与相关互链，L3 是工作区 `AGENTS.md` 的 DREAM 块，提炼跨领域可复用的判断原则。工作状态以 spec/note 为准。DREAM 块只由一名 dream 维护者更新，保留块外的人工指引。
_Avoid_：记忆库、知识图谱、第五层

**dream**：

[随包技能](../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-dream/SKILL.md) 先用 `nano_flow_dream({ action: "scan" })` 取工作区新证据、存量 Plan 和领域文档盘点，按内容判断涉及哪些领域。按纠错、提炼、建链、晋升和剪枝五步维护，没有增量也做复核。保留人工入口和 Plan 正文。`reference` 仅在结论已上浮、spec 与 note 全部完成且无唯一出处时迁 `backup`，每次提交最多 3 个。`active` 迁 `reference` 需用户确认。
_Avoid_：自动复盘、kaizen、离线批处理

> 用户可手动输入 `/dream`。定时消息（`source.kind === "schedule"`）不触发用户手势，模型可按注册名 `dream` 加载技能。执行记忆维护仍需用户或定时任务授权。旧版禁用模型调用时的限制见 [question 017](questions/017-定时投递的dream取不到技能.md)。

> 纠正（2026-12-24，007-GUIDE 提炼跨领域判断原则）：用户明确要求单独维护 GUIDE 时，只检查目标文件的改动和并发变化。专项只改 GUIDE，由交付方统一校验，按用户授权单独提交。专项不读轨迹、不调用扫描或推进游标。

**dream 游标**：

`scan` 读取 v2 轨迹。v3 游标按 `plans[UUID].sessions[sessionId].lastTurn` 保存已处理的 turn 上界。游标缺失或版本不符时，从头扫描。`nano_flow_check` 和提交均成功后，才用 `nano_flow_dream` 的 `action: "mark"` 推进已处理会话，`marks` 中每项传 `planPath`（优先用扫描返回的 UUID）、`sessionId` 和 `turn`（连续处理完的轮次上界）。

> 纠正（2026-12-24，002-适配dream游标扫描与技能文档为纯v2、本轮 scan）：默认路径由宿主解析。先核对扫描报告中的路径，定位异常时再查问题 011。

> 纠正（2026-12-03，源码与安装 dist 0.5.96）：本小节及上文「固定提示词 / 文档校验 / Plan / 会话↔Plan 绑定 / note 面板 / Plan 轨迹日志 / 记忆分层 / dream」中来自已废弃「NanoFlow 破坏性重构」Plan（2026-11-27，目录已删）的设计描述已按实际实现改回——check 没有 apply 两态，轨迹是 `log.jsonl`，绑定表不带 `.v2`，代码与 dist 里没有 `nanoFlow.id`、`workspace.json`、`closeOutcome`、`dream-consumption.json`、`log.v2.jsonl`；dream 先加载 writing-for-agents 是 0.5.96 起的真实要求（SKILL.md 正文），不属于上述废弃设计。
_Avoid_：进度条、checkpoint

### 插件交付

**DSH 插件**：
以工作区独立包开发、经 `dsh plugin --profile <name> add` 安装的 DSH 扩展；本域产物。
_Avoid_：上游补丁、改动 DSH 仓库

**发现根**：
参与嵌套 skill 扫描的 `.agents` 根：项目 `<gitRoot>/.agents` 与用户 `$DSH_AGENTS_HOME`（缺省 `~/.agents`）。
_Avoid_：skills 根、扫描目录

## 相关

- [011-预设挂PTC执行器](adr/011-预设挂PTC执行器.md) — 核对工具呈现方式。
- [020-源码与校验扁平化重写](adr/020-源码与校验扁平化重写.md) — 核对能力目录与进程内校验的边界。
- [011-dream找不到游标路径](questions/011-dream找不到游标路径.md) — 确认扫描与提交后推进使用同一游标。
- [012-dream扫描提示跳过的记录](questions/012-dream扫描提示跳过的记录.md) — 判读历史格式和异常计数。
- [GUIDE 专项维护](../../plans/reference/2026-12-21-subagent轮转阈值压缩与并行调度/007-GUIDE%20提炼跨领域判断原则.md) — 核对单文件维护的授权边界和七条原则的出处。
- [模型超时与恢复](../../plans/reference/2026-12-24-nano-flow默认调度与模型响应超时重试/002-模型响应超时主动中断并重试.md) — 核对新增 provider、恢复失败与重试的测试。
- [知识栏目分层](../../plans/active/2026-12-23-以判断力为核心重写learning技能/006-按知识领域分层组织知识栏目.md) — 从 learning 进入 Wiki 时，核对分类、叶领域与保留 UUID 的验收。
- [分类后的 Anki 牌组映射](../../plans/active/2026-12-23-以判断力为核心重写learning技能/008-按知识分类迁移%20Anki%20牌组.md) — 同步前查迁移后的目录映射，避免沿用旧的 020-计算机 根组。
- [learning 入口](../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-learning/SKILL.md) — 查笔记与制卡的规则分工。
- [018-cheatsheet用html分栏经chrome出png](adr/018-cheatsheet用html分栏经chrome出png.md) — 查询已移除的速查卡方案。
- [017-pretty-doc产出飞书文档并走svg画板](adr/017-pretty-doc产出飞书文档并走svg画板.md) — 飞书文档仍由独立技能产出。
- [005-Note面板显示绑定Plan标题](../../plans/reference/2026-12-21-subagent轮转阈值压缩与并行调度/005-Note面板显示绑定Plan标题.md) — 核对标题来源、回退、收展与 ETag 验收。
- [001-发布dsh-toolkit并真机验收](workflows/001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) — 区分源码、tarball、磁盘安装与宿主进程生效。
- [002-更新随包远程skill](workflows/002-更新随包远程skill/002-更新随包远程skill.md) — 按 SOURCE.md 检查并同步随包第三方远程 skill 到上游新提交。
