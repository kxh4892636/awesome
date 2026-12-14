# GUIDE

`awesome` 工作区的会话启动快照（本地目录仍叫 `kxh-kit`）。这里只放索引与指针：结论在下列文档里，需要细节就点进去，不要在这里复述。

## 工作区形态

- 容器仓 `kxh4892636/awesome` 只做工作区与仓库管理：根上只有 `.agents/`、`scripts/`、`workspace.yaml`、说明文件与运行目录，**没有 `package.json` / 锁文件 / `node_modules`**（[common ADR 002](common/adr/002-容器仓只做工作区管理.md)）。
- 八个包各是一个独立仓，平铺在 `repos/<名>`，各自带 `.git`、`pnpm-lock.yaml` 与工具链；清单是根 `workspace.yaml`（name / url / branch / path）。改代码要进对应子仓，容器仓 `git status` 看不到子仓改动。
- 跨仓依赖只走「仓内 `release/*.tgz` + public raw URL」：不发 npm、不用 Release 资产、不用 git 源码（[common ADR 003](common/adr/003-跨仓制品走仓内tgz与raw链接.md)）。
- 只存在于磁盘的私有内容（如 `repos/wiki/docs/010-记录`）不进任何 git；搬目录必须整目录搬移，验收与踩坑见 [common 002 工作流](common/workflows/002-拆分单仓为多个独立仓/002-拆分单仓为多个独立仓.md)。

## 领域

- **DSH**（`dsh`）：`@kxh4892636/dsh-toolkit` 工具集与 DSH 版 Agent 预设（宿主侧完整形态）；手调 `pretty-doc` 产出飞书文档（[adr 017](dsh/adr/017-pretty-doc产出飞书文档并走svg画板.md)）；同域另有独立仓 `dsh-infinite-story`（长篇写作状态机插件，不属 toolkit）。词表见 [dsh/CONTEXT.md](dsh/CONTEXT.md)。
- **nano-flow**：`nnf` CLI 只剩 `anki` / `self` / `fixture`；`workspace` 命令组与文档流程 skill 已于 2026-11-09 下线，流程改由 dsh 的 nano-flow 实现提供。词表见 [nano-flow/CONTEXT.md](nano-flow/CONTEXT.md)。
- **common**：跨域共享约定（工作区形态、容器仓与子仓、受管 skill、执行模态、发布包依赖、Vite+ 工具链）。词表见 [common/CONTEXT.md](common/CONTEXT.md)。
- **wiki**（`wiki`）：`repos/wiki` 是 Docusaurus 个人知识站，栏目 = `docs/` 一级编号目录，每级目录自带 `README.md` 落地页；知识笔记在 `020-计算机`，二级目录编号对齐 `090-归档`（[adr 008](wiki/adr/008-知识笔记目录对齐归档编号.md)），其中 `030-工程化` 与 `040-系统设计` 已平铺成一层（后者 45 篇，2026-11-24）；`020-八股文梳理` 只剩算法、非技术两个 tag 文件。**mindmap 插件已撤、改用 mermaid 主题**，`<Mindmap>` 只剩插件仓 0.1.0 与历史 note（[adr 007](wiki/adr/007-导图退出站点改用mermaid主题.md)）。知识笔记一篇一卡、牌组跟目录走，增删改名后照 [003](wiki/workflows/003-同步知识笔记的Anki卡片/003-同步知识笔记的Anki卡片.md) 对齐。词表见 [wiki/CONTEXT.md](wiki/CONTEXT.md)。
- **etf**（`etf`）：`repos/etf` 是单应用行情产品（client / server / shared），看板 = 摘要 + K 线/虚拟均线 + 估值双面板（四格读数单选一格决定下方分位折线）；证券目录五个指数，目录顺序即列表顺序与默认标的；数据落本机 SQLite 的 `daily_bars` 与 `security_valuation`，按需刷新、历史缺段走 `sync:market` / `sync:valuation`，加证券走 [003](etf/workflows/003-新增证券接入/003-新增证券接入.md)；线上跑在 ali 的 `http://123.57.92.26/etf/`（子路径 + systemd + nginx，HTTP 裸 IP），部署、备份与回滚见 [004](etf/workflows/004-部署etf到服务器/004-部署etf到服务器.md)。词表见 [etf/CONTEXT.md](etf/CONTEXT.md)。
- music / video 各自是产品域。全部入口见 [CONTEXT-MAP.md](CONTEXT-MAP.md)。

## 不可违反的约定

- 生成物只由 `nano_flow_check` 写：`CONTEXT-MAP.md`、各 `index.md`、`notes_index.md`、spec 的 `## 追踪 Note`。它还就地修「由既有事实唯一确定」的问题并报「已自动修复 N 项」，再跑一次为 0 才收敛（[dsh 文档校验](dsh/CONTEXT.md)）。
- Plan 是唯一权威状态；note 四态 `pending / in_progress / blocked / completed`，`blocked` 必带 `reason` 写清在等什么（[006](dsh/adr/006-note阻塞态以reason表达.md)）；开工即 `in_progress`，check 只对 `active` 下 `pending` 且有未提交改动告警（[016](dsh/adr/016-note状态推进以提示词为主.md)）。
- 一条 note = 一个可独立验收的交付单元，同单元返工并入、不新开（[010](dsh/adr/010-note按交付单元划分.md)）。
- 每轮最多两次批量写（轮首记方向、轮末补进度与证据），每批之后跑一次 `nano_flow_check`；面板与索引一轮之内允许滞后。
- 恢复已有 Plan 的那一轮只读：先 `nano_flow_bind`，再只报告，等用户第一条后续消息放行。
- Plan 绑定只由 `nano_flow_bind` 与轮转过继写（[009](dsh/adr/009-Plan绑定只经bind工具.md)、[013](dsh/adr/013-轮转把Plan绑定过继给新会话.md)）；过继只按「目录存在」判断，Plan 迁 reference 后的空壳目录照样被继承（[014](dsh/questions/014-轮转为何绑定到已归档Plan.md)）。`GUIDE.md` 正文只由 dream 重写。
- 上下文续接：DSH 侧在同会话内通过 `rotate.ts` 协调上下文重置（原历史新会话轮转已废弃）；每轮结束前仍需把检查点写回 spec 与 note。
- 领域文档的校验规则由 `repos/dsh-toolkit/src/nano-flow/documents/rules.ts` 与 `validate.ts` 执行（YAML 头 + 小写 `questions/` + 三位编号，上限数值以面板为准，见 [dsh 生效上限](dsh/CONTEXT.md)）。随包旧 skill 的布局（`story.md`、`QUESTIONS.md`、四位编号）不适用于本工作区。

## 记忆维护

- 触发：DSH 每日 09:00 定时投递 `/dream …`；消息源不是 user、手势不注入，靠模型按路径读 `repos/dsh-toolkit/src/nano-flow/skills/kxh-dream/SKILL.md`（注册名 `dream`）（[dsh 017](dsh/questions/017-定时投递的dream取不到技能.md)、[dsh 007](dsh/adr/007-dream由宿主定时任务投递新会话.md)）。人工 `/dream` 最稳。
- 游标在 `$DSH_HOME/toolkit/nano-flow-dream.json`，只在 commit 成功后推进；PTC 会话里 `run_code` 的 `process.env` 为空，不传 `statePath` 就报「找不到游标路径」（[dsh 011](dsh/questions/011-dream找不到游标路径.md)）。游标按「Plan 路径 + 会话」记 `lastTurn`，Plan 迁 `reference` / `archived` 后旧条目不再命中，scan 会把该 Plan 整批 turn 重报——比对旧 turn 上界确认无增量，再按当前路径 mark 收口。
- 五个 pass：纠错 → 提炼 → 建链 → 晋升 → 剪枝；只写本轮范围内的域与 `common`（新证据域 + 落后域），其他域只读；收尾跑 `nano_flow_check` 并 `git commit`（`docs(dream): …`），工作区不干净就拒绝。
- 同步领域 skill：`.agents/domains/` 每个业务域一个 `.agents/skills/domain-{domain}/SKILL.md`，缺则建、与域文档漂移则改、域删则删。
- 分层：L0 `<plan>/log.jsonl` 轨迹、L1 note、L2 领域文档 + `## 相关`、L3 本文件。读轨迹用 pwsh + `python3` 切片，别用 `read`（撞 50 KB 上限，[common 008](common/questions/008-本机没有bash怎么切片轨迹.md)）；`log.jsonl` 已是 v2，`turn` 是整数游标，旧 v1 记录被 scan 跳过（[dsh 012](dsh/questions/012-dream扫描提示跳过的记录.md)）。
- 篇幅上限以面板设置为准（toolkit「Nano Flow 设置」，`nano_flow_check` 按它校验）；数值不在本文件抄第二份，默认值与复位入口见 [dsh 生效上限](dsh/CONTEXT.md)。

## 热点入口

- 最近迁到 `reference` 的 Plan：dsh [2026-12-10-浏览器Figma-D2C技能](dsh/plans/reference/2026-12-10-浏览器Figma-D2C技能/spec.md)、[2026-12-07-dsh-toolkit代码清理](dsh/plans/reference/2026-12-07-dsh-toolkit代码清理/spec.md)、wiki [2026-12-07-按常见问题更新知识笔记](wiki/plans/reference/2026-12-07-按常见问题更新知识笔记/spec.md)。
- 进行中（`active`，全部在 dsh）：[2026-12-10-dsh-toolkit极简重写](dsh/plans/active/2026-12-10-dsh-toolkit极简重写/spec.md)（note 全 completed，等确认迁 `reference`）、[2026-12-10-Plan允许artifacts子目录](dsh/plans/active/2026-12-10-Plan允许artifacts子目录/spec.md) 与 [2026-12-11-通用日志格式v2重写](dsh/plans/active/2026-12-11-通用日志格式v2重写/spec.md)（都卡在重启宿主后真机验收）。
- 本工作区形态的来源：[common 2026-11-14-拆分单仓为多仓库](common/plans/reference/2026-11-14-拆分单仓为多仓库/spec.md)（9 条 note 全 completed，拆出独立子仓并推到 public，容器仓改名 awesome）。
- 更早的 `reference` Plan 按域目录查；已归档的例子：dsh [2026-11-13-nano-flow功能与链路梳理](dsh/plans/archived/2026-11-13-nano-flow功能与链路梳理/spec.md)（0.5.50 时的模块地图，结论已由 [adr 020](dsh/adr/020-源码与校验扁平化重写.md) 与 CONTEXT 承接；原 012 已被 020 取代）、etf [2026-11-16-证券估值看板](etf/plans/archived/2026-11-16-证券估值看板/spec.md)（结论收口在 [etf 002](etf/workflows/002-估值数据接入/002-估值数据接入.md) 与 [adr 006](etf/adr/006-估值曲线统一以成立以来分位为纵轴.md)、[009](etf/adr/009-估值指标单选用可点选读数面板.md)）。
- 更早的 dsh Plan：[2026-11-09-nano-flow优化迭代](dsh/plans/reference/2026-11-09-nano-flow优化迭代/spec.md)（16 条，收口在 [源码按能力分层](dsh/adr/012-源码按能力分层.md)）。
- 源码：dsh 侧 `repos/dsh-toolkit/src/` 按宿主面分 `host` / `client` / `nested-skill` / `shared`，`nano-flow/` 内按能力分 `documents` / `dream` / `planning` / `prompts` / `skills`（1.0.0 重写后的布局，[020](dsh/adr/020-源码与校验扁平化重写.md)）；预设挂 `tool-registry-ptc`（[011](dsh/adr/011-预设挂PTC执行器.md)）。
- 交付工作流：[dsh 001 发布并真机验收](dsh/workflows/001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md)（含 nano-flow 侧走查清单）、[etf 002 估值数据接入](etf/workflows/002-估值数据接入/002-估值数据接入.md)、[music 001 部署曲库与站点](music/workflows/001-部署曲库与站点到服务器/001-部署曲库与站点到服务器.md)、[common 001 Vite+ 大版本升级](common/workflows/001-vite-plus大版本升级/001-vite-plus大版本升级.md)、[common 002 拆分单仓为多个独立仓](common/workflows/002-拆分单仓为多个独立仓/002-拆分单仓为多个独立仓.md)。
- 常见坑：各域问题索引——[dsh](dsh/questions/index.md)（恢复只读、预设缺工具、悬浮提示锚点、Windows 假红）、[etf](etf/questions/index.md)（上游 `count` 截断、Windows 监听临时目录、E2E 连带假红）、[wiki](wiki/questions/index.md)（MDX 吃 `doc:` 后缀、本地只监听 `::1`、导图样式副本）、[common](common/questions/index.md)（私有仓制品装不上、bsk 操作 GitHub、发布包依赖、覆盖率门槛、没有 `bash` 怎么切片轨迹）、[music](music/questions/index.md)（音频 e2e 墙钟、zustand 持久化断言）、[nano-flow](nano-flow/questions/index.md)（受管 skill 不更新、`nnf` 找不到）。

## 用法

新会话先确认目标与所属域；`/ask`、`/do` 两个流程 skill 已删除（2026-11-13），目标或方案没定就直接问清再动手。过程结论写 note，稳定结论等 dream 上浮到领域文档，别在两处重复定义。

## 篇幅限制

数值以面板设置为准（toolkit「Nano Flow 设置」，`nano_flow_check` 按它校验），别在这里抄第二份。超过上限时按顺序处理：

1. **压缩**：只删 note、领域文档、代码或命令能重新查到的内容，并在删除处留指针。
2. **拆分**：压完仍有事实无处可查时，拆成各自新编号的文件（`NNN-…`），不用 `note-1.md` 这类分片名。spec 不拆分（细节下沉到 note，`spec.md` 留相对链接）；CONTEXT 不拆分（上限够大，继续压缩）。
