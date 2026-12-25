---
id: 4462a7db-0b84-4108-aa8f-4eccd51c0ee6
name: "subagent轮转阈值压缩与并行调度"
description: "为 subagent 增加定向 pre-step 原生压力压缩并优化并行调度提示词，保持主会话自动压缩关闭与既有轮转不变，完成提交、安装与验证。"
status: completed
---

# subagent轮转阈值压缩与并行调度

## 目标

让 DSH 创建的 subagent（含 spawn、fork 与嵌套委派）在 pre-step 安全边界执行原生压力压缩；主会话不启用原生自动压缩，既有 rotateAt 与 PRE/POST 轮转保持不变。

## 方向与契约

- 在现有 `applyNanoFlow` 内增加 subagent 专用 pre-step 监听器，不新增 preset、配置或宿主改动。
- 只处理 `origin === "subagent"` 或 `delegationDepth > 0` 的会话；从该 agent 所属 preset generation 取得 `compaction` 服务并调用公开 `compactIfNeeded(agent, "pressure", signal)`。
- 主会话不注册额外自动压缩行为，`rotate.ts` 与既有主会话轮转不变。
- 在 preset 中把原生 `thresholdRatio` 静态设为 `0.4`，实际阈值仍受输出预留与 headroom 约束；保留比例和取消语义交给原生压缩器。本交付不承诺动态 rotateAt、PRE/POST、model-switch 或 overflow-retry。
- 2026-12-22 用户已确认按上述调整后的范围开始执行，并完成审查、commit、本地安装和 push。

## 进度与证据

- 已确认现状：`rotate.ts` 在压力判断前显式跳过 subagent 与嵌套委派，且已有测试固定该旧行为。
- 初版删除排除后定向测试 29/29、全量 172/172、check 与 build 通过；独立审查证明测试 stub 漏掉真实宿主约束，因此已撤回初版，不作为有效交付。
- 真实 DSH 0.3.0-rc.4 的普通 `sessionController.prompt` 拒绝 subagent；可用 `SubagentRuntime.prompt` 替代投递，但公开契约没有阻止 `SubagentManager` 在空闲且 inbox 为空时自然结算的 hold/pin 能力，无法保证 PRE→compactNow→POST 完整执行。
- 当前 `repos/dsh-toolkit` 已回到干净 HEAD，基线全量 166/166、check 与 build 通过。未 commit、未安装、未 push。
- 追加调研排除“直接 compactNow”方案：运行中 agent 会同步报 busy，不能排队；等待空闲又会与自然 settlement 竞争，无法保证任务中途安全压缩。
- 当前 nano-flow 预设共享 `compaction-basic auto: false`，主会话与继承预设的 subagent 都没有 pre-step 自动压缩。改为 `auto: true` 可让 subagent 在 step 边界安全压缩并兜住上下文溢出，但对整个预设生效，可能抢跑或重复主会话 0.55 轮转，且阈值不能动态跟随面板 `rotateAt`。
- 新可行方向：在 `applyNanoFlow` 增加仅匹配 subagent / nested delegation 的 `agent/pre-step` 监听器，调用当前 generation 的公开 `compaction.compactIfNeeded(agent, 'pressure', signal)`。主会话直接跳过；无需第二 preset，可覆盖 spawn、fork 与嵌套委派，复用原生压力压缩的安全 step 边界。
- 该监听器满足“主会话不开原生自动压缩、subagent 开启压力压缩”，但不是动态 `rotateAt` 与 PRE/POST 轮转；不自动获得 model-switch / overflow-retry 策略。专用 subagent preset 也可隔离配置，但注册、health 与可见 preset 成本更高，且主会话发起的 fork 不覆盖，因此不优先。
- 用户已授权修复完成后的 commit、本地安装与安装后的 push；执行以有效实现和复审清零为前提。
- 定向实现已落地 `plugin.ts`：真实 pre-step 事件下主会话不解析、不调用压缩，subagent / nested delegation 使用当前 generation 的 `compactIfNeeded`；`preset.ts auto:false` 与 `rotate.ts` 未改。定向 23/23、全量 175/175、build 通过，真实 Cordis + BasicCompactionEngine 冒烟为主会话 0 次、subagent 1 次调用。独立复审中。
- 用户新增的原生 `thresholdRatio: 0.4` 已落地，独立 ponytail-review 最终为零有效发现、Verdict Ship。独立真实 compaction 冒烟中 subagent 与 depth=2 均从 6025 压到 3712 tokens，生产 0.4 配置用例从 45025 压到 27112 tokens；全量 180/180 与全仓 check 通过。
- 下一步：独立复审清零后完成全仓门禁、commit、本地安装、生效核对与 push。

## 并行交付：调度模式

- 在本页输入框左下工具区、模型选择器左侧增加一个布尔复选控件，名称为“调度模式”。
- 选中状态按会话隔离：新会话默认关闭，仅对应会话开启时注入 `repos/dsh-toolkit/src/nano-flow/prompts/orchestration.md`，关闭时不注入，不影响其他会话或全局设置；旧全局 `schedulingMode` 值不参与。
- 用户已把 `user.md` 的部分提示词移动到 `orchestration.md`，必须保留这些人工改动，不回移、不覆盖。
- 会话选中态独立持久化到 `$DSH_HOME/toolkit/nano-flow-scheduling.json`；开启/关闭、会话切换与刷新竞态要做单测、真实 rc.4 模块验证和浏览器复核，未安装前不声称 3080 live 生效。
- 在 `src/nano-flow/skills/kxh-kaizen/SKILL.md` 同步说明 `orchestration.md` 的用途、与“调度模式”开关的关系及开启后的注入行为，保持 skill 简洁、不复制整份提示词。
- 调度实现与 kaizen 文档已完成：全量 180/180、86 个文件格式、52 个文件 lint/typecheck、build 和 diff check 通过；用户两份 prompt 正文保持不变，产物包含 orchestration 与 kaizen 新说明。安装前 GUI 实测待做，现进入独立审查。
- 独立调度审查发现两项需修复：refreshContext 会重算 `nano-flow:input` 并覆盖已改写的 orchestration；加载/保存失败仅用 title 提示无法由键盘/读屏感知。其余无阻塞发现，方向改为新增无 provider 的 waterfall-only context，并用真实 refreshContext 测试；同时补可见失败反馈、非法 API 值测试与 README/CONTEXT 事实同步。
- 两项返修后独立复审 Must/Should 均为零，Verdict Ship；真实 rc.4 refreshContext、fiber cleanup 和 aria-live 均核验。全量 179/179、86 fmt、52 lint/typecheck、build、diff check 通过。
- 最终交付已按 workflow 升为 0.6.21 并本地提交 `eecabf7 feat(nano-flow): 子代理定向压缩与调度模式开关`，24 files，子仓 clean。`dsh plugin --profile web add` 已安装 `.temp/release-0.6.21/kxh4892636-dsh-toolkit-0.6.21.tgz`，安装 manifest 与 tarball 内代码、client、prompt、kaizen 文档哈希全部匹配。
- 安装后真实 SystemPrompt/POST 和 BasicCompactionEngine 验收通过：调度开关各自 200、非法值 400、refresh 保留、warnings 0；主会话压缩服务 0 次、subagent/depth=2 均 45025→27112 tokens。
- 用户重启后两项真实运行态验收通过：调度 GUI 点击/Space、API/磁盘一致、刷新保持，live prompt 仅在开启时注入且 5 steps 不重复；spawn 与 nested 均真实触发 0.4 压力压缩并正常完成，主会话无 compaction。
- 完成 `git pull --ff-only`（Already up to date）与 push：`31d3df6..eecabf7 main -> main`，远端 main 与 HEAD 均为 `eecabf7f772f39af88ceb3565e85c672cf65f131`，子仓 clean，未推容器仓。证据在 `.temp/verify-0.6.21-live/`。

## 交付结果

- 两条 note 的原始 0.6.21 交付均已完成并推送。
- 未覆盖小项：加载失败仅有组件测试；fork 子代理真实启动完成但未单独推至 400k 触发压缩，spawn 与 nested 已有真实触发证据。
- 2026-12-22 调度模式会话级返工：note 002 复用同单元完成，两条 note 再次全 completed，Plan 保持 active；特性提交 `d4ac78c0503ae636097a01c6b3a5114a0b26052d`、版本提交 `82244ae2faea4979b30f1856f65a9868cceaedd0`（0.6.24）已本地提交并安装到 web profile，用户已重启完成 0.6.24 的 live 接口与真实 UI 验收；未跑真实模型，未 push。

## 追加迭代

- 只评估不修改 DSH 宿主的实现路径；主会话 compactNow 目前内部固定 retainTokens=0，不能复用 preset 的 retainRatio。
- 当前先落地 subagent 原生 retainRatio=0.13，auto=false 与 thresholdRatio=0.4 保持不变；主会话保留参数路径先给方案，不擅自改轮转协议。
- 用户实测反馈“调度模式”复选框黑色选中态与 DSH 整体视觉不一致；返工 note 002，仅做宿主 token/组件风格对齐与真实 GUI 复核，不改变开关语义。
- 样式返工仅改 styles.ts 一行选中态 border/background，使用DSH原生复选框同源 `--dsw-alias-state-business-primary`，不写死颜色；浅/深对比4.23:1/8.12:1，179/179、check/build通过。after截图为浏览器候选样式原型，尚需安装后复核。
- subagent retainRatio=0.13 已落地，定向23/23、全量179/179、check/build/diff check通过；真实200k窗口引擎验证保留5条/30040 tokens，0.16对照6条/36048，主compactNow仍固定保留1条6008。
- 仅改 toolkit 且保持 PRE→turn end→idle compactNow→POST 的现协议时，没有小而安全的主会话自定义retainTokens路径：公开接口无参数，原生选区与idle事务不支持工具包直接控制；替代需重设计pre-step/共享配置或fork约400+行事务，均不建议为单一参数采用。
- subagent retainRatio=0.13 经独立审查零发现并本地提交 `8bef48be48b519d5cf69c19c4b9980f526ee6470`（未安装/未push）。用户随后允许评估 compactIfNeeded 链路重构，但明确要求行为结果不变；先核对 rotateAt、PRE/POST、idle 持久化、独立主从保留配置和错误/去重语义是否可满足兼容性门槛，不直接改写协议。
- 用户明确主会话与 subagent 可共用 `retainRatio: 0.13`，解除分开保留配置的限制；主会话保留量可因此从原硬编码0变为共享0.13，其余触发和PRE/POST/持久化行为仍按兼容性门槛核对。
- 兼容性核查结论：即使共享0.13，pre-step compactIfNeeded 仍不能保证其他行为结果不变。动态rotateAt与原生0.4压力口径、PRE/POST顺序、turn:null/selected-span/flush与turn内whole-surface事务、queue/latch/错误恢复时序均会改变；未改产品代码，需要用户明确放宽协议或允许上游增加compactNow保留参数。
- 用户最终选择保持当前 `compactNow`，不再研究或实施 compactIfNeeded 主会话重构。主会话保留与轮转协议不变；本次仅保留已审查并提交的 subagent `retainRatio:0.13` 调整。
- 用户已明确指令本地安装下一交付：复跑门禁、按workflow升级patch版本并本地提交、tgz安装到web profile，核对subagent0.13与调度新语义色；不push，不擅自重启宿主。
- 本地安装已完成：门禁179/179、86fmt/52check/build通过，版本提交 `c32929e chore(release): 0.6.22`，tgz安装到web profile且585/585文件哈希匹配。main领先origin三个提交，未push。
- 0.6.22安装dist的0.13真实引擎验收通过：200k窗口保留5条/30040，主会话pre-step0调用、compactNow仍仅留1条6008，warnings0。宿主内存仍为0.6.21服务端模块，0.13 live待用户重启。
- 调度样式已通过页面刷新真实生效：浅蓝#4176e6、深#7aaaff，check对比4.23:1/8.12:1，focus、保存disabled=0.5、错误aria-live与无横滚均实测；主题与schedulingMode=true均已恢复证据初值。
- 调度选中色修复经独立审查零发现并本地提交 `947c62d86c30351026270120e5ebfe4c525bd332`。当前 main 比 origin 多两个本地提交（0.13与样式）；尚未安装或push，GUI仍加载0.6.21旧包。
- 追加返工（2026-12-22）：用户要求把“调度模式”选中状态改为会话级；原实现从全局 nano-flow 设置读取 `schedulingMode`，各会话共用。Plan 已从 `reference` 整目录迁回 `active`，复用 note 002 置为 `in_progress`；GUIDE 只读暂仍指向旧路径，领域 CONTEXT 的会话级口径随后按实施结果同步。
- 返工已完成并本地提交 `d4ac78c0503ae636097a01c6b3a5114a0b26052d`（子仓 main，`feat(nano-flow): 调度模式按会话隔离`，仅本次审过的 15 文件；提交后子仓 clean，未 push、安装或发布）。`schedulingMode` 移出全局设置，新增按 sessionId 存储的独立状态与 API；新代码忽略旧全局值，新会话默认关闭。
- 最终 ponytail-review 发现 A→B→A 在途保存竞态；修复为切回等待同会话保存落定、保存不随离场中止、迟到响应不改写其他会话，3 红转绿后复审 Ship。全量测试 188 通过、2 条因 Windows 软链权限跳过，check、build、diff check 通过。
- 实测证据：`.temp/verify-scheduling-rc4/result.json` 17/17、0 失败（真实 `dsh-system-prompt` 0.3.0-rc.4、cordis 4.2.1，4 个源文件哈希与提交内容一致），覆盖会话级注入、磁盘持久化、刷新/重载、fiber 清理与旧全局对象不参与；`.temp/verify-scheduling-browser/evidence.json` ok=true、22 步全过（Chrome 内真实 React 开关，模拟 fetch + 替代 Checkbox），覆盖独立选中、刷新回显与保存竞态，不等同于安装后 GUI 实测。
- 发布与本地安装（`.temp/release-0.6.24/release-report.json`）：在已审特性提交 `d4ac78c` 之上生成版本提交 `82244ae2faea4979b30f1856f65a9868cceaedd0`（`chore(release): 0.6.24`，仅 `package.json`，分支 main，未 push）；`pnpm pack` 的 prepack 重新 build，tarball `repos/dsh-toolkit/kxh4892636-dsh-toolkit-0.6.24.tgz` 6,353,924 bytes、SHA-256 `401d56466ca4f50b065870ca583c409104b7de08f317a5c135823dea26b41cb9`。报告门禁：测试 16 文件 188 通过、2 条因 Windows 软链权限跳过；lint 52 文件 0 warnings/0 errors；check 86 formatted、52 lint/typecheck；build exit 0。官方 `dsh 0.3.0-rc.4` 对 web profile `plugin add` exit 0，manifest/list 为 0.6.24；`installed-verification.json` 核对安装件 585 文件、13,505,042 bytes、tree SHA-256 `108b343a38c9dc0548f346c5a169c9455d5f41d682ec7e7c97f8c6cb2b9399ca` 与解包 tarball 一致；`installed-runtime-result.json` 直接加载安装件 `dist/index.mjs`，隔离安装件 11/11 通过、0 失败、0 warnings。peers check exit 1 为本地 profile 缺 5 个宿主 SDK peer、未改 profile，宿主供应 SDK。
- 重启前快照与边界：发布报告的 runtime 段记录旧服务 PID 40928（0.6.23 服务端对新 `/api/toolkit/nano-flow/scheduling` 返回 404，而 3080 已下发 0.6.24 新客户端）；当时为保护会话未重启，live 验收留待重启后，不把磁盘安装与运行态生效混同。
- 重启后 live 验收（`.temp/verify-live-0.6.24/evidence.json`，2026-12-22T22:01:31+08:00）：用户已重启，127.0.0.1:3080 PID 34256（`node.exe`，21:54:41 启动，`dsh web --no-open`）加载 0.6.24 安装件；live bundle 200、4,565,658 bytes，served toolkit 切片 SHA-256 `06f963c66bfe355b09bf8f4f6879d02fe58443d02a9cd8b66dd11d840a4acfce` 与安装件一致。真实后端随机临时会话 ID 接口矩阵 19/19 通过：全局设置 GET 200 仅 10 个键且无 `schedulingMode`，缺 sessionId 返回 400，新 ID 默认 false，A/B 独立开关互不影响，清理后回读 false，原 UI 会话只读回显 true。调度状态文件验收前后均 1 个开启会话、条目摘要 `f84ac484780d2ef0bbee52619a71309c9b90be32543d408da66779943fe544db` 一致、无临时 ID 残留；全局设置磁盘文件未改，旧全局 `schedulingMode:true` 仍留原文件但被忽略且不出现在 GET。
- 真实 UI 验收：隔离已认证 Agent Window 刷新后复选框选中 true 与 session API 回显一致（只读）。点击仅在页内 fetch 包装层把 scheduling 端点 query/body `sessionId` 改写为随机临时 UI ID，所有请求仍达真实后端、无响应 mock，其他请求不改写；两次真实点击临时 ID false→true，原 UI 会话 API 始终 true；移除包装刷新仍 true 且页面健康；清理临时 ID 回读 false、原会话保持 true，恢复验收前基线。未跑真实模型，模型侧 orchestration 注入未做 live 生成验证。
- 交付状态：0.6.24 安装、磁盘、隔离运行件、live 接口与真实 UI 验收完成；未 push、未跑真实模型。note 002 复用同单元收口为 completed，Plan 保持 active；领域 CONTEXT 已同步会话级口径，GUIDE 只读未改（仍列旧 reference 路径，待 dream 维护）。

## 并行调度提示词优化（2026-12-22）

- 用户指定本 Plan 由 `2026-12-21-subagent支持轮转阈值压缩` 整目录更名为 `2026-12-21-subagent轮转阈值压缩与并行调度`；先按要求并入 `reference`，随后按用户最新要求整目录迁回 `active`（见下节「生命周期变更」）。原 note 001、002、历史 `log.jsonl`（5,475,275 字节，SHA-256 `4b7d1a4c032527277ab755080c1367da5f5f3cef2f6c17044dc00b9e5f11fe1d`）与全部内容保留，原两条 note 仍 completed。
- 新增 note 003（completed）：优化 `repos/dsh-toolkit/src/nano-flow/prompts/orchestration.md`，明确并行委派、主会话统筹依赖分工与写入边界、子代理按需直接 `send_message` 交换必要信息并回报、避免重复与空转，保留原约束。dispatch-test 复测 3 个相关测试文件 32/32 通过；dispatch-review 两条有效发现修订复核消除，无新阻断。
- 本地提交 `68e057a docs(nano-flow): 明确并行调度与子代理协作规则`（仅该提示词 +3/-2，未推送）；全仓门禁 `pnpm exec vp test run src scripts`（16 文件 188 passed / 2 skipped）、`pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts`（52 文件 0 warning/0 error）、`pnpm run check`（86 文件格式通过、52 文件无错）均 exit 0。
- 打包与安装：备份在 `.temp/dsh-toolkit-install-2026-12-22/`；`pnpm pack` exit 0 生成 `repos/dsh-toolkit/kxh4892636-dsh-toolkit-0.6.24.tgz`（6,354,216 字节，SHA-256 `a468ff816f13974f333b25ee6eab58b80c1b92613b478f00b4f5dd784052c9e8`）；官方 `dsh plugin --profile web add` exit 0，web profile 已安装 585 文件与解包内容逐一 SHA-256 一致，提示词 1,320 字节 3 行、SHA-256 `7a8ccceb780dd095d3112858f1e5bd019c1b54583f2aaf46649504c967ac44b7`、git blob `7ef457daa5f3d2be3e2d3a7289ed032077080562` 与 HEAD 一致；WARN 同路径源替换、5 个 peer dependencies 提示，未增依赖。install-check 独立复核通过：仓库 src、仓库 dist、新 tgz 成员、安装文件提示词均 1,320 字节且 SHA-256 `7a8ccceb780dd095d3112858f1e5bd019c1b54583f2aaf46649504c967ac44b7`，blob 均 `7ef457daa5f3d2be3e2d3a7289ed032077080562`；Python tarfile 内存逐文件比对 585/585 匹配、bad=[]、额外 0；旧包备份可回退。
- 生效边界：未推送、发布或重启宿主；运行中宿主 PID 34256 仍缓存旧提示词，刷新无效，需后续获授权重启（或新进程）才加载新文本；仅 nano-flow preset 且该会话开启调度模式时注入，新会话默认关闭。ETF 侧跨域追踪已清理，ETF note 001 与历史日志保留。
- note 003 已收尾为 completed，本 Plan 三条 note 全部 completed；已按用户后续要求整目录迁回 `active`、未迁 reference 归档，不再自动迁移。GUIDE 按要求只读未改，仍指旧路径待 dream 维护。

## 生命周期变更（2026-12-22）

按用户要求从 reference 整目录迁回 active 并重新绑定。迁移前后 6 个文件哈希一致，001 至 003 均为 completed，暂无待推进的 Note。

2026-12-22 已推送调度提示词提交 `68e057a`，核对 dsh-toolkit 远程 main 与本地一致。本次未重启宿主。

## 子代理阈值设置（2026-12-23）

在设置面板新增子代理压缩阈值，默认 0.4，独立于主会话轮转，保留比例仍为 0.13。

已实现 subagentThresholdRatio，范围 (0.13, 1]。保存后在下次预设注册时读取，面板提示重启 DSH 生效。旧配置回退 0.4，主会话 rotateAt 不变。 17 个测试文件共 197 通过、2 跳过，check、build、git diff --check 通过。隔离调用真实 BasicCompactionEngine，模拟 200K 窗口、输出预留 4096，0.375 / 0.4 / 0.57 / 1 分别在 75000 / 80000 / 113999 / 130368 tokens 进入压力处理，前一 token 不触发。未调用模型，未提交、安装或重启。

2026-12-23 本地提交 9c5dca3，0.6.27 已安装至 web profile，585/585 文件匹配。隔离加载验证默认 0.4、0.13 拒绝、保存后重新注册 0.57 且主轮转 0.9 独立。未推送，未重启 PID 45996，待用户重启后验收真实面板。

2026-12-23 用户重启后，3080 进程 PID 46428 于 04:13:59 启动，web profile 0.6.27。真实面板已显示子代理阈值、复位按钮及范围和重启提示。面板、GET /api/toolkit/nano-flow（200）、磁盘的主轮转及子代理阈值均为 0.9。设置文件最后写于 04:14:34，不能据此确认本进程注册时读到的比例。只读验收，未保存、未触发实际模型压缩。

## Note 面板显示绑定 Plan 标题（2026-12-23）

Note 005 已完成本地安装交付。输入框上方面板用当前会话绑定的 Plan 名直接替换「Note」，保留摘要和收展。功能提交 `76ea9d7`，版本提交 `38e9bb7`。长 YAML 头修复后复审通过，198 项测试通过、2 项跳过，lint、check、build 和差异检查均通过。

web profile 已安装 0.6.28，585/585 个文件哈希一致，安装件隔离验收 15 次请求零告警。Chrome 隔离组件在 320 px 和 760 px 下收展无横向溢出。隔离访问宿主页面返回 forbidden，待用户重启后核验实际页面。未重启、未推送。

## 七个随包技能允许模型调用（2026-12-23）

Note 006 已完成。工具仓 `d778275a` 已安装到 web profile，版本 0.6.29，581 个文件逐项匹配。新进程用宿主 SDK 验证七项均可被模型发现、读取，17 项保留手动入口。未执行技能任务或修改定时。当前宿主 PID 39716 未重启，重启后需核对实际会话清单。模型自主选择尚未验证。

## GUIDE 提炼跨领域判断原则（2026-12-23）

Note 007 已完成。容器仓 `d67f943e` 单独提交七条跨领域判断原则，共 15 行、2352 字节。主会话已确认注入。专项未读日志、未动游标。七条 Note 均已完成，计划保留在 active。本轮两仓均未推送。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
