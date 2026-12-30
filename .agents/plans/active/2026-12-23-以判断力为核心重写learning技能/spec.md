---
id: 1df5d55f-420b-4c95-a42e-98d9164f171c
name: "以判断力为核心重写learning技能"
description: "以 reframe 判断力重写 learning 笔记规则并本地安装核对；实机以新版生成 wiki 020-知识 核心知识笔记并完成全站构建终验与 Anki 制卡回读。001–011 已完成，Plan 保留在 active。"
status: completed
---

# 以判断力为核心重写learning技能

## 目标

用 reframe 的判断力方法重写 `repos/dsh-toolkit/src/nano-flow/skills/kxh-learning` 的规则与示例，让读者获得可用于判断、选择与排障的理解，而非术语或实现细节清单。

- **消歧**：先分清同一名称下易混的问题、概念或情形，再给判断线索；定义服务于辨别。
- **术语取舍**：按对理解、选择和排障的影响决定去留；必要术语用白话讲角色，可即查的枚举、参数和源码步骤留给按需查询。
- **证据边界**：区分材料直接支持的事实、据此推断、证据不足处；类比要说明成立处与失效处。
- **改写问题**：把宽泛或含混的提问改为指向判断与条件的问题；与「常见问题」照录原文的契约分开，不互相覆盖。

落笔落实 What/Why、最小必要机制、条件变化、迁移和识别 AI 错误：讲清是什么与为什么值得用，只留支撑判断的机制，说明条件变化后结论如何变、类比可迁移到哪、哪里失效，并给可识别的误述、反例或核对信号。

## 范围与底线

- 001/002 重写 `NOTE.md`，保留 Markdown、手调入口、路由与制卡契约；保留旧统计用法，扩展 `scripts/note-metrics.py --check` 及 TS 回归；经试写、独立审查、门禁、本地提交、打包安装并核对重启后的运行时注册。
- 用户手调 `/learning` 后追加实机产出阶段，三条产出 note 只维护本 Plan；当时未 push、未发布、未部署，未改动旧资料与旧卡。
- `090-归档` 与 `020-计算机` 原样保留、不改写；`docs/020-八股文梳理` 三文件的删除是用户改动，不碰。lead 已新增根 `_category_.json` 与 `docs/README.md` 一行修复，当时未提交、未发布。

## 交付单元

006、007 已完成。`020-知识` 的 713 篇笔记分属 8 个分类、26 个领域。`090-归档/020-计算机` 已改名为 `020-计算机知识笔记`，14 组 ID 冲突消除。类型检查、构建和独立审查通过，生成 4496 个 HTML 文件，无新增警告。

008 已按用户确认的 A 方案完成本机迁移。预览后用户自行删除旧 `020-计算机` 的 126 张卡并明确确认，未恢复。迁移前后均为 713 张卡，全部牌组从 29 个变为 37 个。知识根组下有 8 个分类和 26 个叶组。逐卡核对通过，原 26 个空叶组已清理。本次未云同步、提交、推送或部署。

- [001-重写知识笔记生成规则与示例](001-重写知识笔记生成规则与示例.md)：**completed**。重写规则示例，扩展逐篇硬限制校验与回归。
- [002-试写验收与本地安装](002-试写验收与本地安装.md)：**completed**。试写验收、本地安装与重启后运行时注册核对。
- [003-全量来源清单与问答采集](003-全量来源清单与问答采集.md)：**completed**。四路来源全量读完、分拣采集、43 分片与 28 份终态报告收口，原件哈希未变。
- [004-分领域知识笔记与验收](004-分领域知识笔记与验收.md)：**completed**。10 领域 21 段 170 个空号归零，逆向还原 713 篇字节一致，站点复验通过。
- [005-自动制卡与回读](005-自动制卡与回读.md)：**completed**。一次 apply 创建 713 卡并逐项回读，旧 126 学习状态不变，只读复扫 713 synced、0 待增。

## 历史验收：001、002（completed）

- 实现提交本地 `38aa386`，版本提交 `62064a2`（0.6.25）；`repos/dsh-toolkit` 当时干净、未 push。全仓回归 197 过、2 跳；lint／类型检查、fmt、check 通过。独立试写 GC 40 行、CAP 72 行均过 8 项硬限制与三项判断自测。
- 0.6.25 打包并安装到 web profile，585 个文件与包内逐一同哈希；旧 0.6.24 包与安装回退备份保留。用户重启后新 PID 38288 于 2026-12-23 02:15:50 +08 启动、监听 127.0.0.1:3080；postskill 只读调用技能列表 HTTP 200、`ok:true`，learning 指向 web profile 的 0.6.25 `SKILL.md`，5 个技能文件 SHA-256 与源一致。
- 当时只验到运行时注册；后续用户手调 `/learning` 进入实机产出。详细边界见 001、002，两 note 不再改动。

## 实机产出最终口径（用户最新口令优先）

**撤销**此前「低频可查的细节也全迁、逐个 API 补齐」及由此派生的验收条款。`090-归档` 原样完整保留；`020-知识` 只包含人值得长期掌握的关键核心知识体系概念。

- **逐源阅读仍须完成**：两棵本地目录逐篇、两站问答逐题（正文、含实质内容的导航、追问、示例与配图）都读完；读全是核对与取材，不是把全部细节搬进新稿。
- **按概念核完整性**：关键分类与分支、原理因果、概念之间的联系、适用条件、取舍与代价、典型误区要讲清，并支持迁移；不能丢掉核心分支。
- **保留判据**：去掉该内容会不会影响理解机制、做选择或预测结果？会则保留，否则留在原归档。保留必要的最小示例、反例、图与推演；API 只作说明概念的例子，不因概念常见于代码就误删核心。
- **留在归档、不进新稿或卡片**：纯手写函数题、实现套路、API/参数/属性/状态码/命令/工具配置背诵、枚举速查、机械操作教程等。私密内容不写；安全限防御与安全工程；保留当前事实，错旧内容说明替代；真正重复才合并。
- **不能用条目数逼全迁，也不能丢核心分支**。笔记时效优先、正文不出现题库引用/站名/题号，关键处配可离线渲染的图解或可核实例，并过新版 learning 的 377 行与分布硬限制。

## 终验结果（2026-12-23 04:12 +08 前实证）

证据位于 `.temp/knowledge-1223/`；以下据 `coverage/index/final-gate.json`、`quality/final/`、`render/final-verified/`、`archive/preservation/`、`cs/preservation/`、`wikimeta/build-attempt8.log`、`wikimeta/build-verification.json` 与 `ankiinfo/` 原始终态报告核实。细节与边界见 003–005。

### 003 completed：来源与原件

- **全量闭环**：本地 1869 项（正文 1342 + 导航 283 + 附件 244）与线上主问题 113（base 73、go 40）合计 **1982 派单项**；另计追问 **222**（base 109、Go 113）。43 个 owner 分片全部核完，**28 份**终态报告到齐，`unreported_final_reports=[]`。`final-gate.json`（04:00:19 +08）`mechanical.status=pass`、errors 0；动作 keep 239 / merge 1285 / omit 152 / nav 301 / obsolete 5，12 个重叠组去重；补充文件 38、540 行；目标正文 713、导航文档 0、孤儿 0、缺失目标 0。
- **原件未变**：`090-归档` 1728 文件 / 40,067,726 B、`020-计算机` 141 文件 / 427,858 B，共 1869 项逐文件 SHA-256 与首次清点基线、`repos/wiki` HEAD `ab0f57f` 的 Git blob 独立核对一致；作用域无缺失、多余、隐藏或未跟踪项。证明始于首次清点基线，不声称更早历史或外部公证；图片按字节核验。

### 004 上轮验收基线（编号返工前）

- **冻结终稿**：`final-gate.json` / `final-manifest.json`：**713 篇 / 26 个一级领域目录 / 2,531,815 B**，聚合 SHA-256 `9f3bbd521b3577e0a0e5942dcc99c35d35da59056a17c4d97d994963e90bac09`。相对 03:55:56 正式基线 713 篇 / 2,531,833 B，仅两处授权文本变化：`060-JavaScript与TypeScript/009-原型链new与instanceof.md` +2 B（给裸 `Rabbit.prototype = {}` 加行内反引号），`050-Go/035-怎样等待并收集多个Goroutine结果.md` -20 B（改并行与 close 措辞）；Go 005/010 回基线，其余逐文件一致，`2531833+2-20=2531815`。
- **质量、MDX 与实渲**：`quality/final/manifest.md` 结论通过、error 0（warn 21、signal 209 为提示），learning `note-metrics.py --check` 退出 0、`passed=true`：713 篇、16534 条、5436 节、最长 160 行、超限 0。`quality/final/mdx-audit.md`：713/713 解析编译成功，parseErrors/compileErrors 0、MDX 表达式/JSX/ESM 节点 0、findings 0。`render/final-verified/report.md`：585 篇含 **644** 个 Mermaid，原始全量离线实渲 644 ok / 0 warning / 0 error，宽/裁切/空白/字体等全 0；原始实渲、原始清单与最终清单按「路径 + 图源 SHA-256」比对 **644/644 完全一致**，两处文本修改未动图源，最终清单与盘上逐文件字节哈希不符 0。
- **全站构建终验**：wikimeta 第 8 次正式 `pnpm build`（`DOCUSAURUS_PERF_LOGGER=true`、`DOCUSAURUS_NO_PERSISTENT_CACHE=true`、`RAYON_NUM_THREADS=4`）于 04:07:16–04:08:43 +08 完成，exit **0**，`Generated static files in "build"`，构建 **84.40s**（SSG 20.18s，Broken links checker 828.31ms）。`build-attempt8.log` 有非阻断 LaTeX strict 提示 82 行（`unicodeTextInMathMode` 80、`unknownSymbol` 2）及 blogDir 不存在提示，无构建 error。`build-verification.json`（04:09:10）：26 领域、713 篇、2,531,815 B，逐篇路径/字节/SHA-256 与冻结 `final-manifest.json` **713/713 完全一致、零漂移**；`html_total=4488`、UUID 目录 2056；`extra_md`、重复 id、坏 UUIDv4、缺 H1、缺正文、缺短链、缺 UUID 目录、`anki:false` 均为空。入口与 docs 索引检查通过；5 个特别核验 HTML 保留 `Rabbit.prototype = {}` 字面量与代码元素、数据库公式、Go 035 新句且旧句不在；旧构建目录与 server bundle 已清理。
- **UI 临时证据事故留档**：`ledger/ui.supplements.jsonl` 曾被误覆盖；重建 **17 条**（6970 B，SHA-256 `d3d3b9b34c1c633e33f60c1645ca1946c7ebdbf384b0ce4ad8138d8ec32d5d24`），`verify-ui` 只读复核 17/17 语义与结构通过。覆盖前未保存副本/哈希，**原字节不可还原、不可证等同**；旧第 1 条措辞确与重建版不同；输出范围已加保护，事故记录保留不美化。

### 005 completed：Anki 实写、回读与复扫

- **执行前**：`pre-apply-check.json`（04:09:55 +08）确认稿件 713 篇 / 2,531,815 B / 714 文件未变、原快照 `preview-20261222T195959221Z-95f28c778369` 自校验通过且与当前计划指纹一致 `95f28c778369d162792ec12e61d75bf09a3f81e43344ea1daee71e9c449b65e0`、713 ready / 0 冲突；Anki 写前 16 牌组、126 笔记 / 126 卡，模型契约「基础」[正面,背面]「卡片1」通过，`readyToApply=true`。指纹绑定原快照为唯一写入依据。
- **唯一一次 apply**：`ankiinfo/apply-report.json`（04:09:59 +08 记录）`mode=apply`、`executed=true`：requested / created / verifiedCreated / confirmed / observedCreated 均 **713**，`unexpectedObserved=[]`、`issues=[]`、`remaining=[]`、`writeError=null`、`readbackError=null`；既有 126 条 `unchangedExisting=true`。仅此一次真实写入。
- **写入后逐项回读**：`final-verification/post-apply-readback.json`（04:12:49 +08）`verdict=PASS`。Anki 总牌组 **43**（新增根 `kxh::020-知识` + 26 个叶子，共 27；`addedDecksExactlyExpected=true`、`removedDecks=[]`、`oldDecksAllPreserved=true`）；总笔记 **839** / 总卡 **839** = 旧 126 + 新 713；unique UUID 839、UUID 与正面重复组均 0；`notes.verifiedNewNotes=713`、`anomalies=[]`、`allNewHaveOneCard=true`、旧笔记仍在且精确 126；每篇正反面字段、牌组、模型、noteId/cardId 一一核对。
- **旧进度不变**：`learning-state-before.json` 与 `learning-state-after-old.json` 对照，旧 126 卡原始学习字段 `rawLearningStateDeepEqual=true`，规范化状态 SHA-256 均 `293e93a239bc5a25b1c1ed82c1c8da2a0295234fdac68548833ec6f538351ba2`、`oldNormalizedStateEqual=true`。
- **只读复扫**：`final-verification/post-apply-preview.json` 对应快照 `preview-20261222T201129152Z-8dcaaf00a755`（04:11:29 生成、04:12:53 读取，fingerprint `8dcaaf00a7557a36687cd329057017561429af4d9097f27d14d758d2bac60bf8`）：`scanned=713`、`synced=713`、`ready=0`、`conflict=0`、`excluded=0`、`invalid=0`；后端只读，现有 kxh 笔记 839、牌组 43。该复扫快照仅作证据，不授权再次写入。

### 009 全栈转型 Anki 学习进度表（已完成）

已回读 `repos/wiki/docs/全栈转型学习进度表.md`，26 个领域清单齐全，七阶段依次为后端开发、基础与语言、系统架构、前端深化、AI 应用、AI 深化、通用，共 713 张。通用卡按最后学习估算。未操作 Anki，未提交。已学进度未知，从头估算 713 张新卡。周一开始，通常周一至周五每天 13 张，周末不排进度，每周最多 65 张，假日或少学则顺延。七阶段预计在第 10、25、33、41、51、54、55 个学习日完成，最后一天为第 11 周周五。

### 010 鉴权笔记与卡片归位

已保留用户修改和删除状态。中转站实存 8 篇，5 篇只补鉴权、令牌和并发术语，3 篇正文未动。按原 UUID 移入应用安全 6 篇、服务端开发 1 篇和分布式系统 1 篇。按用户补充删除 1 张无源卡，8 张原卡排程与 24 条复习记录不变。

本机核验完成。Wiki 类型检查、构建、8 条短链与正式页面通过。三领域 59 篇与卡片逐一匹配。未发布或同步 AnkiWeb。

### 011 术语中转站残留卡片归位

现场 000-术语中转站有 9 张卡。按背面 UUID 匹配当前 Wiki 笔记，6 张移入应用安全、1 张移入服务端开发、1 张移入分布式系统；dbce2916-a700-4bd4-a0d3-be90dbf08e3a 已无当前 Wiki 笔记，其卡 1797970252309 留在 000 待确认。

预演与实执行均按原卡 ID 移动 8 张，执行后回读 000 仅剩 1 张，应用安全 17、服务端开发 32、分布式系统 10 张，总卡数 717 不变。8 张卡的笔记 ID、ord、type、queue、due=2501、ivl=1、factor=2500、reps=3、lapses=0 均不变，仅牌组名与 mod 变化。未同步 AnkiWeb。

用户明确授权后删除遗留卡 1797970252309 及一对一孤立笔记 1797970252309。dry-run 仅预览 deleteNotes [1797970252309]，实删 deletedCount=1、cardsDeleted=1；回读 000 牌组笔记与卡片均为空，全库总笔记/总卡数 717→716，三个目标牌组仍为 17/32/10，其余 8 张卡未受影响。未同步 AnkiWeb。

## 残余边界与未做事项

- **独立审计**：`audit-anki` 的独立核验当时仍在进行，未收到其最终结论；本 Plan 只记出证方的实证结果，**不声称独立审计已通过**。
- **未发布**：全站构建为本地 `build`，未部署上线；卡片背面短链按已确认 UUID 模板生成，`https://wiki.kongxiaohan.cn/<uuid>` 的线上可达性待站点实际部署后验证，不声称已可访问。
- 上轮 wiki 产出当时未 commit、push、发布或部署；未迁生命周期、未切换绑定、未触碰目标开关。Plan 留 `active`，后续仅由用户决定归档或迁 `reference`。
- 004 编号返工完成。153 个空号符合分片空档，17 个源于主动撤并。217 篇改名、83 篇修正 146 处相对路径，含算法 050 显式排序共触及 223 篇。205 个链接无失效，26 领域侧栏、上下篇、短链与永久链接核验通过，未写 Anki。详见 004。
- 本 Plan 五项均完成。用户授权全工作区所有 Note 完成后统一提交推送，执行结果待主会话核实。未授权部署。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
