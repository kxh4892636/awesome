---
name: 'DSH'
description: '工作区自研 DeepSeek Harness 扩展的业务域：独立插件包、可开关工具与 Nano Flow 预设。'
relations:
  - to: 'nano-flow'
    description: 'DSH 工具集的嵌套 skill 工具使 Nano Flow 以嵌套 skill 形式分发的主流程 skill 能被发现与调用。'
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
同来源内同名师冲突时内建一层形态胜过嵌套 skill 的取胜规则；显式声明者胜。跨来源仍按上游来源序（project > custom > user > bundled）。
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
工具集里默认关闭的 `model-timeout` 工具：启用后通过宿主 `settings` 服务把各命名空间的 `streamIdleTimeoutMs` 写成设定值（默认 60 秒，按正整数秒配置），持续无数据达到超时由宿主主动中断并复用宿主重试；关闭时恢复用户原值或取消该字段。
_Avoid_：自建重试循环、总超时、改宿主仓库

### 无限故事

**无限故事插件**：
独立仓 [`dsh-infinite-story`](../../../repos/dsh-infinite-story)（包名 `@kxh4892636/dsh-infinite-story`）的 DSH 插件：把长篇故事跑成持久状态机——规则进系统提示、状态落盘、写作时拦截漂移；故事模式默认关，一次只对一个会话生效。与 `dsh-toolkit` 分开发布，设计见 [2026-10-31-无限故事插件](plans/reference/2026-10-31-无限故事插件/spec.md)。
_Avoid_：dsh-toolkit 的一个工具、story 插件

### Nano Flow 预设

**nano-flow 预设**：

本插件声明的 Agent 预设，挂固定提示词、领域启动快照、动态上限、create/check/bind/dream 四工具及随包技能；工具由 PTC 执行器呈现（[ADR 011](adr/011-预设挂PTC执行器.md)），文件工具含 `apply_patch`（0.6.1 起）。1.0.0 起源码按 KISS 重写为 30 个文件 / 4.3k 行，`src/nano-flow/` 只留 `documents/`、`dream/`、`planning/`、`prompts/`、`skills/` 五个能力目录加根层单文件，校验与扫描改为进程内 TS（[ADR 020](adr/020-源码与校验扁平化重写.md)）。0.6.0 随宿主 DSH 0.3.0-rc.1 迁移，版本号从 1.0.5 折回 0.6.x，别按 semver 推断新旧。0.5.x 版本账：0.5.91 源码已提交：上限调整（删除篇幅限制注入、GUIDE 34 KB、Plan note 89 条）；0.5.92 用原样导入的 writing-for-agents 替换 to-skill，新增 compress-notes；0.5.90 已移除 ap/ad；调研/执行是自然任务分支，通用规则按需引用。writing-for-agents 固定 Matt Pocock skills 提交 255351f，含 MIT 许可和[SOURCE](../../../repos/dsh-toolkit/src/nano-flow/skills/writing-for-agents/SOURCE.md)。0.5.94 删除 backup-plan（Plan 归档不再由它推进），原样导入设计技能 hallmark：固定 Nutlope/hallmark 提交 04977e1（MIT），只去掉 5 个只认 `node --test` 的用例，夹具留给 refcheck；该目录不按本仓 lint/fmt 规则改写，包体因此从 0.93 MB 涨到 6.1 MB（主题预览图占 5.5 MB）。0.5.95 曾加手调技能 code-implement（正文固定一句「遵循 code-spec 与 ponytail 实现，再调 ponytail-review 复查修复后 commit」，只可人工点名），1.0.4 起由随包技能 [kxh-flow](../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-flow/SKILL.md) 取代，剧本分在 `playbooks/`。0.5.96 统一 workflow 目录口径：入口 `<名>/<名>.md` 之外可放 `reference/`、`scripts/` 与静态文件，提示词与超限提示都指向下沉细节，dream 每次先加载 `writing-for-agents`。0.5.99 新增手调技能 [show-me](../../../repos/dsh-toolkit/src/nano-flow/skills/show-me/SKILL.md)（原样导入 humanlayer/skills 提交 4d69d20，MIT），并把 ponytail / ponytail-audit / ponytail-review 同步到上游 ebd8654（三目录补 SOURCE.md 与 LICENSE，正文逐字，只去掉宿主不识别的 `argument-hint` 与 `license`，audit 另保留 `disable-model-invocation` 手动调用开关）。0.5.100 原样导入上游 `cathrynlavery/diagram-design`（`bba73a8`，MIT，带 `LICENSE` / `THIRD_PARTY_LICENSES.md` / `SOURCE.md`）为随包 skill，`pretty-doc` 改为复制它的模板出图，并撤掉 `scripts/larkify_svg.py` 与 `assets/lark-palette.json`（随包 skill 13 个）；0.5.101 给 dream 加 `domain-*` 领域 skill 同步；0.5.102 GUIDE 出厂上限降到 21 KB；0.5.103 重排 system / user 提示词，`## 运行时规则` 改为只在推进 Plan/note 或改领域文档时执行。实际技能目录与 provider 为清单权威，旧 Plan 内的列表仅是历史。pretty-doc 的飞书文档链路见 ADR 017。
_Avoid_：流程开关、nano-flow 命令行

> 纠正（2026-12-22，wiki 011-更新 learning 笔记示例图解规范并本地安装）：版本按仓内与目标 profile 的 `package.json` 分别核实。`code-implement` 的替代技能名为 `kxh-flow`。

随包技能 `code-spec`、`compress-notes`、`dream`、`kxh-flow`、`kaizen`、`learning`、`pretty-doc` 均支持用户手动调用和模型按需调用。加载技能不扩大任务授权范围。

**learning**：

DSH toolkit 随包技能 `kxh-learning`，注册名 `learning`。Markdown 知识笔记读 `NOTE.md`，制卡读 `ANKI.md`，两者都要时先写笔记再制卡。站点目录、短链和牌组映射归 wiki。

- 内容验收先分清综述和定向问题。综述保留核心分支，机制写到足以解释代价和适用条件。用相邻场景、条件变化和一条易误信的 AI 建议自测判断依据。
- 在技能目录运行 `python3 scripts/note-metrics.py <文件或目录> --check`。逐篇检查整份 Markdown ≤ 377 行和七项分布上限，按未取整值判定。该行数只约束知识笔记。Plan 的 note 数量与字节上限见「生效上限」。

> 纠正（2026-12-23，001-重写知识笔记生成规则与示例、002-试写验收与本地安装，toolkit `65ccb41`）：learning 已移除速查卡路由。ADR 018 仅留作历史。

**固定提示词**：

- [system](../../../repos/dsh-toolkit/src/nano-flow/prompts/system.md) 与工作区 `GUIDE.md` 由[预设插件](../../../repos/dsh-toolkit/src/nano-flow/plugin.ts)组装。`contextMaxBytes` 只限制 CONTEXT.md 的篇幅。
- [user](../../../repos/dsh-toolkit/src/nano-flow/prompts/user.md) 每轮追加。创建子代理显式传 `provider`、`model`、`reasoning_effort`。查找提取用 `low`，整理比较用 `medium`，复杂权衡用 `high`，极复杂任务用 `max`。不支持时选最接近且不超过目标的档位。
- [orchestration](../../../repos/dsh-toolkit/src/nano-flow/prompts/orchestration.md) 只在当前会话开启调度模式时注入。开关按 `sessionId` 存在 `$DSH_HOME/toolkit/nano-flow-scheduling.json`，新会话默认开启，显式关闭保存为 `false`，已有设置优先，忽略旧全局 `schedulingMode`。主会话划清依赖和写入边界，同轮派出独立任务后结束回合。子代理实际执行，按需直接交换信息，最终结果自动回传。转向用 `send_message`，不用 `wait_agent`（002-增加调度模式开关与提示注入、003-子Agent并行调度提示词优化）。
_Avoid_：persona、系统提示

> 纠正（2026-11-08，note 006）：本节原写 `prompts/agents.md`；该文件已改名为 `prompts/system.md`，注入段名 `nano-flow:system`（原名会被当作 `AGENTS.md` 自动注入）。

**领域文档**：
`.agents/domains/{domain}/` 下的 CONTEXT、questions、adr、workflows 与 plans；文档以 YAML 头声明 `name` / `description`，索引由 `nano_flow_check` 生成，模型不改生成物。workflow 是目录，入口 `<名>/<名>.md` 是唯一被校验的文档，同级可带 `reference/` 细节文档、`scripts/` 脚本与静态文件，由入口用相对路径引用。
_Avoid_：wiki、知识库、notes.json

**文档校验**：

一个 `nano_flow_check` 工具，调用即扫描并写：按 YAML 头、三位编号、篇幅、status/reason/related_noted 与 active Plan 的 note 上限校验，就地修确定性项（spec 状态派生、name 对齐文件名、非 blocked 的 reason、多行头折行、缺 questions 目录），并重建 CONTEXT-MAP.md、questions/adr/workflows 的 index.md、notes_index.md 与 spec 的「追踪 Note」（只列未完成 note，completed 不进表）。`domain` 只校验该域且不重写 CONTEXT-MAP，`plan` 只校验该 Plan；它不写 Plan 绑定。报告分错误 / 警告 / 已修复 / 已更新索引四段，提交前必须无错误。规则见[rules.ts](../../../repos/dsh-toolkit/src/nano-flow/documents/rules.ts)与[validate.ts](../../../repos/dsh-toolkit/src/nano-flow/documents/validate.ts)，工具入口与路径适配见[check.ts](../../../repos/dsh-toolkit/src/nano-flow/documents/check.ts)。
_Avoid_：自动纠正、静默改写

**Plan**：

工作规格与若干可独立验收 note 的集合，spec/note 是工作状态权威，索引与面板是派生视图。status 沿用 note 四态与 spec 三态；blocked 必写原因，开工即 in_progress；completed 只表示 note 状态，不等于验收通过。生命周期只由 active/reference/archived 目录表达，不另存元数据副本、不自动迁移，迁移时同步相对链接。格式与字段细节见固定提示词的「领域文档规则」与[checker 规则](../../../repos/dsh-toolkit/src/nano-flow/documents/rules.ts)。
_Avoid_：story、DAG、任务列表

**交付单元**：
note 的划分单位：一个可独立验收的交付物；同一单元内的返工、补测、修正与验证并入原 note，只有验收条件或状态需要分别表达（会单独 `blocked`、单独验收）时才拆（[ADR 010](adr/010-note按交付单元划分.md)）。
_Avoid_：原子子任务、按主题聚合

**批量写**：

工作状态有实际变化时写回当前 Plan 的范围、进度、证据与未验边界，不在只读研究轮制造文档改动。工作区仍最多两批人工文档写入；生成物只由校验工具写。只读检查与显式修复区分，面板/索引允许轮内滞后；不是所有输入都要求跨域维护一遍。
_Avoid_：状态先行、实时逐条写

**会话↔Plan 绑定**：

表在 `$DSH_HOME/toolkit/nano-flow-plan-bindings.json`，按会话记绑定的 Plan 目录；同会话只有一个绑定，再次调用 `nano_flow_bind` 即切换。只有显式 bind 写绑定，create/check/dream 都不暗写。绑定只决定 Note 看板与 `log.jsonl` 的落点，不改 Plan 内容与 note 状态。入口见[绑定工具](../../../repos/dsh-toolkit/src/nano-flow/planning/tools.ts)和[表读写](../../../repos/dsh-toolkit/src/nano-flow/planning/state.ts)。
_Avoid_：当前 Plan、任务上下文

**生效上限**：
toolkit 面板「Nano Flow 设置」维护的数值来源，持久化在 `$DSH_HOME/toolkit/nano-flow.json`；上限只由面板与 `nano_flow_check` 生效，不再向提示词注入「篇幅限制」块，不把具体数字写死在提示词里。

面板的整组恢复默认与单字段复位只改表单草稿，保存后写入磁盘。`contract.ts` 的 `DEFAULT_NANO_FLOW_SETTINGS` 定义文档出厂值。spec 34 KB / note 13 KB / 描述 144 字 / 单个 active Plan 89 条 note / CONTEXT 89 KB / question 13 KB / ADR 8 KB / workflow 34 KB / GUIDE 21 KB。两种压缩阈值的生效时机见「上下文重置」（004-面板配置子代理压缩阈值）。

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

预设主会话每个完整 turn 结束时，[producer](../../../repos/dsh-toolkit/src/nano-flow/planning/plan-log.ts) 按 [log-schema.ts](../../../repos/dsh-toolkit/src/nano-flow/log-schema.ts) 的契约向 Plan 目录下的 `log.jsonl`（与 spec.md 同级）追加 `v: 2` 的 `session` / `turn` / `event` 记录：turn 带 sessionId、整数 turn、输入输出与 tools 的 name/args/ok/result，全量落盘不截断；子代理沿 parentSession 写同一份日志。绑定切换后新轮次写入新 Plan 的日志。dream 用 `nano_flow_dream` 按「Plan + 会话」游标读它，不自己扫。运行态改写 v2 要宿主重启装载新版本，验收见 [note 004](plans/archived/2026-12-11-通用日志格式v2重写/004-ponytail-review审查修复与本地提交.md)。
_Avoid_：会话转录、原始事件日志、audit log

### 记忆维护（dream）

**记忆分层**：

L0 是本机轨迹及原事件指针，L1 是 spec/note 工作结论，L2 是领域知识与相关互链，L3 是会话启动时注入的 GUIDE，从不同领域的实践中提炼可复用的判断原则，说明适用条件、选择依据和何时查阅 L2。工作状态不从摘要或游标派生；dream 只写 L2/L3（归档时 `git mv` Plan 目录并修正指向它的链接），Plan 正文与原始轨迹不改写。GUIDE 正文只由 dream 维护；索引与面板是 check / 客户端的派生视图。
_Avoid_：记忆库、知识图谱、第五层

**dream**：

[技能入口](../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-dream/SKILL.md)的常规维护流程先用 `nano_flow_dream` scan 取新证据 / 存量 Plan / 领域文档盘点，定范围，按五个 pass（纠错、提炼、建链、晋升、剪枝）维护，归档无用的 reference Plan，跑 `nano_flow_check`，一次 `git commit`（`docs(dream): …`），成功后 mark 推进游标。无增量轮次做复核 pass，不为跑 pass 制造改动。只写领域文档、GUIDE 与 `.agents/skills/domain-*`（与业务域目录一一对应：缺则建、与域文档漂移则改、域删则删）；spec/note/生成物只读；`reference` 三条同时成立才迁 `archived`（单次最多 3 个），`active` 迁 `reference` 等用户确认。
_Avoid_：自动复盘、kaizen、离线批处理

> 用户可手动输入 `/dream`。定时消息（`source.kind === "schedule"`）不触发用户手势，模型可按注册名 `dream` 加载技能。执行记忆维护仍需用户或定时任务授权。旧版禁用模型调用时的限制见 [question 017](questions/017-定时投递的dream取不到技能.md)。

**dream 游标**：

`nano_flow_dream` 有 scan / mark 两个动作，返回文本。游标在 `$DSH_HOME/toolkit/nano-flow-dream.json`（v3：`plans[planPath].sessions[sessionId].lastTurn`，按「Plan + 会话」记已读到的整数 turn 上界）；scan 只把 turn 大于游标的记录当新证据，mark 在 `nano_flow_check` 与 `git commit` 成功后按 `turn` 推进，只前进不后退。游标缺失、旧版本或 v1/v2 一律当空游标全量重扫（产物幂等）。PTC 会话里 `process.env` 为空，不传 `statePath` 会报找不到路径（[question 011](questions/011-dream找不到游标路径.md)）。接口见[tool](../../../repos/dsh-toolkit/src/nano-flow/dream/tool.ts)与[扫描](../../../repos/dsh-toolkit/src/nano-flow/dream/scan.ts)。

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

- [learning 入口](../../../repos/dsh-toolkit/src/nano-flow/skills/kxh-learning/SKILL.md) — 查笔记与制卡的规则分工。
- [018-cheatsheet用html分栏经chrome出png](adr/018-cheatsheet用html分栏经chrome出png.md) — 查询已移除的速查卡方案。
- [017-pretty-doc产出飞书文档并走svg画板](adr/017-pretty-doc产出飞书文档并走svg画板.md) — 飞书文档仍由独立技能产出。
- [005-Note面板显示绑定Plan标题](plans/active/2026-12-21-subagent轮转阈值压缩与并行调度/005-Note面板显示绑定Plan标题.md) — 核对标题来源、回退、收展与 ETag 验收。
- [001-发布dsh-toolkit并真机验收](workflows/001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) — 区分源码、tarball、磁盘安装与宿主进程生效。
- [002-更新随包远程skill](workflows/002-更新随包远程skill/002-更新随包远程skill.md) — 按 SOURCE.md 检查并同步随包第三方远程 skill 到上游新提交。
