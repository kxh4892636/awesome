---
name: "003-子Agent并行调度提示词优化"
description: "精简改写 DSH orchestration 调度提示词，落地并行委派、主会话统筹与子代理直接协作，并完成本地提交、打包安装与验证。"
status: completed
reason:
related_noted: []
next_step: "无；已完成提交、打包安装与独立复核，待用户授权重启宿主后生效"
---

# 003-子Agent并行调度提示词优化

## 交付

- 仅改写 `repos/dsh-toolkit/src/nano-flow/prompts/orchestration.md`：简洁体现尽量多派有独立产出的子代理、同轮并发、主会话统筹依赖分工与写入边界调度及汇总、子代理直接 `send_message` 交换必要信息并回报主会话、避免重复和空转；保留原约束与人工改动（原文件干净、仅两行）。
- 用户先明确授权仅该提示词在 `repos/dsh-toolkit` 本地提交；后续追加授权按仓库规则打包 tgz 并本地安装到当前 web profile。未推送/发布，未主动重启宿主，未改其他源码、测试或配置文件。
- 本 note 原为 `etf` Plan 的 note 002，按用户要求并入既有 Plan 并作为 note 003；ETF note 001 与历史日志不动。

## 验收

- dispatch-test 复测：3 个相关测试文件 32/32 通过；仓库 `pnpm run check` 与全量 `pnpm run test -- --run` 通过。
- dispatch-review 两条有效发现（子代理看不到本提示词、最终结果 send_message 与 worker.md 规则7冲突）均修订并复核消除，无新阻断。
- 发布门禁、包/安装内容与提交逐字一致、install-check 独立复核结果见进展；运行中宿主重启要求明确记录。

## 进展

- 2026-12-22 开工：已读 worker.md、implement.md 与 domain-dsh / writing-for-agents / ponytail / code-spec；已核对容器仓与 dsh-toolkit 的 git status，目标文件原为两行、dsh-toolkit 工作区干净。方向：读取提示词上下游与引用测试，保持两段原文约束并补足并行调度与子代理通信规则，改完通知 dispatch-test、dispatch-review 与 lead。
- 2026-12-22 修订：初稿通知测试与独立审查。dispatch-test 首轮 3 文件 32 测试通过；dispatch-review 指出本提示词只注入开启调度模式的主会话，子代理须由委派消息转达协作规则，且最终结果应随收尾答复自动回传（与 worker.md 规则7一致）。已改第 2、3 行并由 dispatch-review 复核两项均消除，dispatch-test 复测 3 文件 32/32 通过（859ms）。
- 2026-12-22 门禁与提交：`repos/dsh-toolkit` 仅 `src/nano-flow/prompts/orchestration.md` 一个文件 +3/-2；`git diff --check` 通过；`pnpm run check` exit 0（86 文件格式通过、52 文件 lint/类型零告警错误）；`pnpm run test -- --run` exit 0（16 文件，188 passed / 2 skipped）。已本地提交 `68e057a docs(nano-flow): 明确并行调度与子代理协作规则`，子仓工作区干净，未推送/发布。当时 `dist` 与运行中宿主仍为旧提示词。
- 2026-12-22 追加本地安装：用户明确要求调度 Markdown 规则 commit 后本地安装，lead 授权维护 note 002 并打包 tgz 安装到当前 web profile、核对磁盘与提交一致，不动 ETF 预览、不推送/发布、不主动重启宿主。方向：先备份 profile/旧包与记录版本，再走 `pnpm pack` 与官方 `dsh plugin --profile web add`，完成后通知 install-check 独立复核。
- 2026-12-22 迁出 ETF：原 note 002 的全部正文证据先迁入独立 `dsh` Plan（编号 001），删除 ETF 旧 002；ETF spec.md 仅清除本任务的生成追踪，ETF note 001 与历史 `log.jsonl` 未动。
- 2026-12-22 并入既有 Plan 并更名：临时独立 Plan 空壳清理，本 note 保留全部正文证据作为 `2026-12-21-subagent轮转阈值压缩与并行调度` 的 note 003；原 Plan 目录 `2026-12-21-subagent支持轮转阈值压缩` 整目录更名，原 note 001/002、历史 `log.jsonl`（5,475,275 字节，sha256 `4b7d1a4c032527277ab755080c1367da5f5f3cef2f6c17044dc00b9e5f11fe1d`）与全部内容保留且哈希未变。
- 2026-12-22 生命周期调整（用户要求）：本 Plan 先按要求迁入 `reference`，随后按用户最新要求整目录迁回 `active` 为 `dsh/active/2026-12-21-subagent轮转阈值压缩与并行调度`；本 note 与三条 note completed 状态保留，我子会话绑定已更新到 active 路径，重启宿主后生效的要求不变。
- 2026-12-22 打包前复核与门禁（进行中的安装验证）：`repos/dsh-toolkit` 干净，HEAD `68e057a9f21335ec18324b44cfc967e6abc5ee72`；`pnpm exec vp test run src scripts` exit 0（16 文件，188 passed / 2 skipped），`pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts` exit 0（52 文件 0 warning 0 error），`pnpm run check` exit 0（86 文件格式通过，52 文件 lint/类型零错误）。
- 2026-12-22 打包：先备份旧 tgz、旧安装包全量 dist 清单与 profile 配置到 `.temp/dsh-toolkit-install-2026-12-22/`（旧 tgz sha256 `401d56466ca4f50b065870ca583c409104b7de08f317a5c135823dea26b41cb9`，6353924 字节）。`pnpm pack` exit 0（prepack 重新 build），新包 `repos/dsh-toolkit/kxh4892636-dsh-toolkit-0.6.24.tgz`：6354216 字节，sha256 `a468ff816f13974f333b25ee6eab58b80c1b92613b478f00b4f5dd784052c9e8`；包内 manifest `@kxh4892636/dsh-toolkit@0.6.24`，582 个 dist 文件与 repo dist 全一致，相对旧安装仅 `dist/nano-flow/prompts/orchestration.md` 变，其余 581 个 dist 文件同 hash；包内/仓库/HEAD 的提示词 git blob 同为 `7ef457daa5f3d2be3e2d3a7289ed032077080562`，sha256 `7a8ccceb780dd095d3112858f1e5bd019c1b54583f2aaf46649504c967ac44b7`（1320 字节 3 行）。打包后子仓仍干净、提交未重复。
- 2026-12-22 安装到当前 web profile：官方 CLI `C:/Users/kxh/AppData/Local/npm-cache/_npx/c8633a242642d858/node_modules/.bin/dsh.cmd plugin --profile web add <新包绝对路径>` exit 0；输出 WARN 将旧 `file:` 源替换为同路径绝对源，pnpm 报 5 个 peer dependencies 问题（未盲增 profile 依赖）；profile package.json、cordis.yml、cordis.patch.yml、pnpm-workspace.yaml hash 未变，仅 pnpm-lock.yaml 随新包更新。磁盘 `C:/Users/kxh/.dsh/profiles/web/node_modules/@kxh4892636/dsh-toolkit` 的 manifest 为 0.6.24，已安装 585 文件与解包内容 SHA-256 逐一相同（585/585，diff 0），其中 orchestration.md 为 1320 字节，sha256 `7a8ccceb780dd095d3112858f1e5bd019c1b54583f2aaf46649504c967ac44b7`、git blob `7ef457daa5f3d2be3e2d3a7289ed032077080562`，与提交逐字一致。已通知 install-check 独立复核，结果待回报。
- 2026-12-22 install-check 独立复核通过：`repos/dsh-toolkit` HEAD `68e057a9f21335ec18324b44cfc967e6abc5ee72` 工作区干净无 diff；仓库 src、仓库 dist、新 tgz 成员、已安装 dist 的提示词均为 1320 字节、SHA-256 `7a8ccceb780dd095d3112858f1e5bd019c1b54583f2aaf46649504c967ac44b7`，HEAD blob、tgz 成员 blob 与安装文件 blob 均为 `7ef457daa5f3d2be3e2d3a7289ed032077080562`；install-check 用 Python tarfile 只读在内存逐文件比对，常规文件 585、匹配 585、bad=[]、安装目录额外 0；旧包备份实测 6353924 字节、SHA-256 `401d56466ca4f50b065870ca583c409104b7de08f317a5c135823dea26b41cb9`，可回退。运行宿主 PID 34256（启动 21:54:41）早于安装 mtime 23:09:15 且未重启，仍加载旧正文，需用户授权重启（或新进程）后生效；仅 nano-flow preset 且该会话开启调度模式时注入，新会话默认关闭。install-check 全程只读，未写入/安装/提交/推送/重启。
- 生效边界：未推送/发布远端，未重启宿主；当前运行中宿主进程仍缓存旧提示词，刷新页面不更新，需后续获授权重启宿主（或新进程）才加载新文本。

## 最终提示词

主会话只负责统筹调度：拆分任务、按依赖排定先后与并行、划清各子代理分工与写入边界、必要转向及结果汇总；所有实际执行（读取、只读查询、浏览器/平台操作、代码或文档修改、校验、测试等）均交给 `subagent`。尽量多派有独立产出的子代理：无依赖的工作在同回合一次性发起多个 `subagent` 并发执行，有依赖的等前置结果到位后再派。发起后直接结束本回合等回传，转向用 `send_message`（禁止 `wait_agent`）。

子代理只做自己边界内的工作，已有子代理负责的部分不重复做；可继续拆分委派，但须由子代理落地实际执行，不得空转循环。子代理之间按需用 `send_message` 直接交换必要信息，进展按需用 `send_message` 同步主会话，最终结果随收尾答复自动回传，不另发 `send_message` 给直接父会话。子代理严守原始约束，不因委派放宽写入、发布、提交确认门槛，默认禁止 `git commit`、`git push` 与改 `.agents/domains/`（显式授权除外）。

向 `subagent` 委派或发消息时，明确列出其应调用的 skill、应阅读的领域文档入口/路径、交付边界与需其遵守的协作规则（含与相关子代理直接通信、进展同步）。
