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

### Nano Flow 预设

**nano-flow 预设**：

本插件声明的 Agent 预设，挂固定提示词、领域启动快照、动态上限、create/check/bind/dream 四工具及随包技能；工具由 PTC 执行器呈现（见[ADR 011](adr/011-预设挂PTC执行器.md)）。0.5.91 源码已提交：上限调整（删除篇幅限制注入、GUIDE 34 KB、Plan note 89 条）；0.5.92 用原样导入的 writing-for-agents 替换 to-skill，新增 compress-notes；0.5.90 已移除 ap/ad；调研/执行是自然任务分支，通用规则按需引用。writing-for-agents 固定 Matt Pocock skills 提交 255351f，含 MIT 许可和[SOURCE](../../../repos/dsh-toolkit/src/nano-flow/skills/writing-for-agents/SOURCE.md)。0.5.94 删除 backup-plan（Plan 归档不再由它推进），原样导入设计技能 hallmark：固定 Nutlope/hallmark 提交 04977e1（MIT），只去掉 5 个只认 `node --test` 的用例，夹具留给 refcheck；该目录不按本仓 lint/fmt 规则改写，包体因此从 0.93 MB 涨到 6.1 MB（主题预览图占 5.5 MB）。0.5.95 新增手调技能 [code-implement](../../../repos/dsh-toolkit/src/nano-flow/skills/code-implement/SKILL.md)：正文固定一句「遵循 code-spec 与 ponytail 实现，再调 ponytail-review 复查修复后 commit」，`disable-model-invocation` 只可人工点名。0.5.96 统一 workflow 目录口径：入口 `<名>/<名>.md` 之外可放 `reference/`、`scripts/` 与静态文件，提示词与超限提示都指向下沉细节，dream 每次先加载 `writing-for-agents`。0.5.99 新增手调技能 [show-me](../../../repos/dsh-toolkit/src/nano-flow/skills/show-me/SKILL.md)（原样导入 humanlayer/skills 提交 4d69d20，MIT），并把 ponytail / ponytail-audit / ponytail-review 同步到上游 ebd8654（三目录补 SOURCE.md 与 LICENSE，正文逐字，只去掉宿主不识别的 `argument-hint` 与 `license`，audit 另保留 `disable-model-invocation` 手动调用开关）。实际技能目录与 provider 为清单权威，旧 Plan 内的列表仅是历史。pretty-doc 与 learning 的飞书文档/速查卡能力未撤，详见[ADR 017](adr/017-pretty-doc产出飞书文档并走svg画板.md)、[ADR 018](adr/018-cheatsheet用html分栏经chrome出png.md)。
_Avoid_：流程开关、nano-flow 命令行

**固定提示词**：

[system](../../../repos/dsh-toolkit/src/nano-flow/session/prompts/system.md)保留权威状态、许可上限和条件入口；文档契约、任务验收及超限整理位于其 reference，命中条件才读。[user](../../../repos/dsh-toolkit/src/nano-flow/session/prompts/user.md)不再触发每轮强制维护或固定委派时长/模型。[装配](../../../repos/dsh-toolkit/src/nano-flow/assembly/plugin.ts)每步冻结 system/user 配对，下步重读提示词与资源，注入 v2 内容哈希；GUIDE 超出本包贡献预算时截断并保留只读指针，必要规则超限则拒绝静默截断。contextMaxBytes 只约束本包 UTF-8 贡献，不证明完整模型请求 token 准入。改源码、安装磁盘、已有宿主进程生效是三个状态。
_Avoid_：persona、系统提示

> 纠正（2026-11-08，note 006）：本节原写 `prompts/agents.md`；该文件已改名为 `prompts/system.md`，注入段名 `nano-flow:system`（原名会被当作 `AGENTS.md` 自动注入）。

**领域文档**：
`.agents/domains/{domain}/` 下的 CONTEXT、questions、adr、workflows 与 plans；文档以 YAML 头声明 `name` / `description`，索引由 `nano_flow_check` 生成，模型不改生成物。workflow 是目录，入口 `<名>/<名>.md` 是唯一被校验的文档，同级可带 `reference/` 细节文档、`scripts/` 脚本与静态文件，由入口用相对路径引用。
_Avoid_：wiki、知识库、notes.json

**文档校验**：

一个 nano_flow_check 工具，两种副作用边界：缺省 apply:false 在同步内存文件视图中扫描、计算确定性修复和派生视图，不写工作区；apply:true 才显式应用修复及生成物。ok 表示拟修视图无剩余错误，sourceOk 表示源文无待修复，needsApply 表示仍有未应用差异或无法完整裁定；fixed/updated 只计真实写入，planned 仅给诊断/路径/hash摘要。记忆提交必须严格 ok/sourceOk=true、needsApply=false，不把虚拟通过当源文有效。作用域过滤先于未选 Plan 校验，最终生成 spec 再验篇幅；合法修复不猜业务原因。原共享 documents/lib 规则未改，DSH 专属执行/IO适配见[checker](../../../repos/dsh-toolkit/src/nano-flow/documents/check-domain.mjs)。apply 预查内容/目录/真实路径漂移、暂存后复核，不是多文件事务或系统级 CAS；中途失败如实报告部分应用。
_Avoid_：自动纠正、静默改写

**Plan**：

工作规格与若干可独立验收 note 的集合，spec/note 是工作状态权威，索引和面板为派生视图。新文档稳定身份放 metadata.nanoFlow.id UUID；工作区身份为 .agents/nano-flow/workspace.json，只有显式 create/bind 初始化，读接口不补写或迁移历史。status 沿用 note 四态与 spec 三态；blocked 必写原因，开工即 in_progress。关闭另记 metadata.nanoFlow.closeOutcome（verified/accepted_as_is/cancelled）及可选 closeReason/closeEvidence，缺席=未裁定；completed 不自动证明验收通过。生命周期仍以 active/reference/archived 目录为唯一约定，不新增元数据副本或自动迁移。格式与字段细节见[文档契约](../../../repos/dsh-toolkit/src/nano-flow/session/prompts/reference/documents.md)。
_Avoid_：story、DAG、任务列表

**交付单元**：
note 的划分单位：一个可独立验收的交付物；同一单元内的返工、补测、修正与验证并入原 note，只有验收条件或状态需要分别表达（会单独 `blocked`、单独验收）时才拆（[ADR 010](adr/010-note按交付单元划分.md)）。
_Avoid_：原子子任务、按主题聚合

**批量写**：

工作状态有实际变化时写回当前 Plan 的范围、进度、证据与未验边界，不在只读研究轮制造文档改动。工作区仍最多两批人工文档写入；生成物只由校验工具写。只读检查与显式修复区分，面板/索引允许轮内滞后；不是所有输入都要求跨域维护一遍。
_Avoid_：状态先行、实时逐条写

**会话↔Plan 绑定**：

v2 表默认位于 $DSH_HOME/toolkit/nano-flow-plan-bindings.v2.json，按会话保存 workspaceId、固定 workspaceRoot realpath、planId、根内相对 planPath、boundAt；同会话只有一个绑定，旧表不读不迁移。只有显式 bind/rebind 写绑定，不由 create/check/dream 暗写。解析先核 workspace/Plan UUID 和全路径，缺失、损坏、重复身份或祖先/叶子软链拒绝，不退到工具 cwd 或 process.cwd 猜另一根。面板使用绑定根，无/无关 header cwd 不替代绑定；显式 config 根冲突仍拒绝。rebind 顺带按可取得的持久化列表及活会话清死条目，列表缺席/失败/空集合不猜删。入口见[绑定](../../../repos/dsh-toolkit/src/nano-flow/planning/bind.ts)和[解析](../../../repos/dsh-toolkit/src/nano-flow/planning/plan-log.ts)。
_Avoid_：当前 Plan、任务上下文

**生效上限**：
toolkit 面板「Nano Flow 设置」维护的数值来源，持久化在 `$DSH_HOME/toolkit/nano-flow.json`；上限只由面板与 `nano_flow_check` 生效，不再向提示词注入「篇幅限制」块，不把具体数字写死在提示词里。

面板支持整组「恢复默认」与单字段复位图标，两者都只改表单草稿、仍由「保存」落盘（2026-11-19 用户选定）。出厂值 spec 34 KB / note 13 KB / 描述 144 字 / 单个 active Plan 89 条 note / CONTEXT 89 KB / question 13 KB / ADR 8 KB / workflow 34 KB / GUIDE 34 KB / rotateAt 0.55——描述字数、GUIDE 上限与轮转阈值曾同日从 233 字、13 KB、0.618 调整，GUIDE 于 2026-11-30 再提到 34 KB。只改默认值，已保存的 `nano-flow.json` 不动。

note 数超过 `planMaxNotes` 时，check 报错并指向随包 [compress-notes](../../../repos/dsh-toolkit/src/nano-flow/skills/compress-notes/SKILL.md) 技能；技能做盘点、合并、删除、重编号与复核，目标是证据允许的最小条数，不贴着上限停。
_Avoid_：魔法数字、硬编码阈值

**上下文重置**：

0.5.91 保持同一会话和活体句柄，通过[controller 包装](../../../repos/dsh-toolkit/src/nano-flow/session/rotate.ts)协调 queue/steer；删掉两条伪用户维护轮及内存后台提前 accepted。running 时保留原投递、跳过压缩；idle 才尝试压缩，compactNow 内部已有 maintenance，外层不嵌套。同步准入拒绝与异步任务失败区分，压缩 null/异常不当成功放行。真实 persistence 能力具备时，原 prompt 后同实例 flush，再读取原始 prefix 核自有 requestId 回执，才声明该 controller 路径持久受理；失败为 delivery_uncertain，保留 requestId 重试，不谎称未投递。缺接缝仅保宿主原回执，不伪造持久证明。tokenMeter pressure 是错时观测，不是完整请求硬预算；direct followup、最终执行/恰好一次和 SIGKILL 不在本包保证范围。旧新会话过继 ADR 只作历史，不代表现行链路。
_Avoid_：建新会话、归档、删除会话日志、改 `session.v4.jsonl.zstd`

**恢复只读**：
用户说“恢复”“继续”且会话还没加载 Plan 时先调用 `nano_flow_bind` 绑定目标 Plan，再只读加载：读 `spec.md` 与 `notes_index.md`，报告进度与可推进队列；除 bind 的会话绑定外不写文件、不执行 note。恢复报告之后的第一条用户消息才放行。
_Avoid_：自动续跑、恢复即执行

**note 面板**：

nano-flow 会话输入框上方 dock，当前绑定有效时常驻/默认展开，客户端按 sessionId 每 5 秒请求只读快照。直接读编号 note，不依赖生成索引；完整根内正规 spec/note 路径与稳定身份先验，坏数据不跳过冒充完成。completed 但 closeOutcome 缺席仍显示“待裁定”；空列表不能证明验收通过，关闭裁定另外展示。面板读不初始化身份、不改日志。实现见[面板](../../../repos/dsh-toolkit/src/client/notes-dock.ts)和[快照](../../../repos/dsh-toolkit/src/nano-flow/planning/notes.ts)。
_Avoid_：待办面板、todo 面板、任务列表

**Plan 轨迹日志**：

预设主会话的事件由[producer](../../../repos/dsh-toolkit/src/nano-flow/planning/plan-log-service.ts)只读持久化窗口、按完整 turn 追加独立 log.v2.jsonl；旧 log.jsonl 保留且仅展示，不回填为新可消费证据。记录是摘要而非原始转录，保留真实 seq/time/hash 事件指针与原始窗口；PTC 子调用必须匹配实际父链、名称/参数和 start/settle，成功/错误都投影，native结果仅首次对应活跃调用。截断、冲突、缺段、附件/不支持块遗漏写 issues/payloadComplete=false，不能默默消费；不要求不同turn区间相邻或虚构EOF。每次读既存raw前和追加前核完整根内正规叶子，拒绝内外/dangling软链、目录/FIFO，追加前再核Plan身份；原始窗口/hash不使用合成摘要事件证明。显式 create/bind 为本仓本地 exclude 初始化既有raw排除规则，清继承GIT_*且全根/元数据/Plan前置校验，不改.gitignore/untrack，读/scan不初始化。
_Avoid_：会话转录、原始事件日志、audit log

### 记忆维护（dream）

**记忆分层**：

L0 是本机轨迹及原事件指针，L1 是 spec/note 工作结论，L2 是领域知识与相关互链，L3 是 GUIDE 启动指针。工作状态不从摘要或游标派生；dream 可写许可 L2/L3 与固定 dsh-toolkit prompts 源码子树，Plan/原始轨迹不改写。GUIDE 正文只由 dream 维护；生成索引只由显式 check 应用生成。
_Avoid_：记忆库、知识图谱、第五层

**dream**：

[技能入口](../../../repos/dsh-toolkit/src/nano-flow/skills/dream/SKILL.md)每次先实际调用 writing-for-agents，再 scan 建证据集、形成可审更新、验收提交；无候选允许保持正文，不为跑 pass 制造改动。知识、提示词及无变更复核都必须经过写作技能，调用失败停止，不以文件 read 冒充调用。提示词维护覆盖固定 repos/dsh-toolkit/src/nano-flow/session/prompts 全部内容，按证据和许可收窄精确文件，不自动扩到其他源码或技能；只 commit 不安装/发布。多写者分配不重叠范围、一个集成者审最终版本。Plan 归档/删除/重命名仅报告候选，另行明确授权处理，不塞入知识消费提交。
_Avoid_：自动复盘、kaizen、离线批处理

> 纠正（2026-11-19，[001-新增backup-plan手工技能](plans/reference/2026-11-19-dream与backup技能化/001-新增backup-plan手工技能.md)、[004-单测与发布验收](plans/reference/2026-11-19-dream维护纳入存量与盘点/004-单测与发布验收.md)）：原写「只能人工或定时任务点名调用」——定时那条不成立。投递消息 `source.kind` 是 `schedule`，技能手势扫描只认 `user`，`skill` 工具又拒 `disable-model-invocation`，所以定时轮取不到技能，只有人工 `/dream` 生效（[question 017](questions/017-定时投递的dream取不到技能.md)）。2026-11-26 改走该条的第一条候选：去掉 `disable-model-invocation` 与 `agents/openai.yaml`，dream 重新可被模型选中。

**dream 游标**：

工具仅 scan/commit（无 mark/statePath/marks），返回 JSON string。scan 从已提交 HEAD 读取同工作区 .agents/nano-flow/dream-consumption.json v3，冻结身份/HEAD/源字节/hash及可消费范围，不读未提交游标；坏记录不当空状态。commit 核冻结来源、HEAD和精确路径，纯 check 原文有效后正文与消费同一 Git 树提交，锁/CAS失败不提前消费，普通异常同步默认 index 并清理独有临时索引。可选 promptPaths 只允许固定子仓 prompts 文件，提示词先独立提交、随后记忆提交；跨仓失败保留分仓结果，未完成不消费；重试核真实 parent/tree/diff/hash，不仅信提交说明。跨仓不原子，HEAD/index不硬崩原子，不保证任意并发文件替换。接口见[tool](../../../repos/dsh-toolkit/src/nano-flow/dream/tool.ts)、[提交](../../../repos/dsh-toolkit/src/nano-flow/dream/commit.ts)。
_Avoid_：进度条、checkpoint

### 插件交付

**DSH 插件**：
以工作区独立包开发、经 `dsh plugin --profile <name> add` 安装的 DSH 扩展；本域产物。
_Avoid_：上游补丁、改动 DSH 仓库

**发现根**：
参与嵌套 skill 扫描的 `.agents` 根：项目 `<gitRoot>/.agents` 与用户 `$DSH_AGENTS_HOME`（缺省 `~/.agents`）。
_Avoid_：skills 根、扫描目录

## 相关

- [001-发布dsh-toolkit并真机验收](workflows/001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) — 区分源码、tarball、磁盘安装与宿主进程生效。
