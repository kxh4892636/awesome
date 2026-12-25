---
id: ceff766a-d034-4816-845e-74084e061db7
name: "NanoFlow迁入nnf与跨Agent协作"
description: "将 Nano Flow 通用能力迁到 nnf CLI，统一管理跨 Agent 的计划、领域知识、原生会话索引和全局指令。"
status: completed
---

# NanoFlow迁入nnf与跨Agent协作

## 目标

把 Nano Flow 的通用能力（计划与领域文档管理、会话绑定与轨迹、全局指令与受管技能、跨 Agent 调度约定、dream 增量提炼）迁到 `repos/nano-flow` 的 `nnf` CLI，统一管理跨 Agent 的计划、领域知识、原生会话索引和全局指令。

## 迁移前机制

当前由 DSH 预设插件（`dsh-toolkit`）提供 `nano_flow_create`/`nano_flow_check`/`nano_flow_bind`/`nano_flow_dream`、固定提示词与随包技能；文档在 `.agents/domains/{domain}/`，Plan 按域分目录；绑定表在 `$DSH_HOME/toolkit/nano-flow-plan-bindings.json`，轨迹为 Plan 内 `log.jsonl`。

## 已定边界

- 工作区目录：去 `.agents/domains`；Plan 打平到 `.agents/plans/{active,reference,backup}`（按生命周期、不按域，`archived` 改称 `backup`）；`.agents/skills/domain-xxx` 承载领域知识。
- 工作区标识：接受 `.agents/nano-flow.json`，区分根目录并记录 `schemaVersion`，解决嵌套仓目录定位；它不承担开关作用，缺失不能据此禁用。
- 通用能力只在 `repos/nano-flow` 的 `nnf` CLI 实现。`dsh-toolkit` 保留极薄 nano-flow 预设：以 PTC 默认组成为基线，核对旧预设的实际工具裁剪差异，继承 PTC 行为并只保留旧裁剪部分；不保留旧 Nano Flow 业务逻辑、日志采集、重复注入、Skill provider、模式开关、自定义轮转等额外行为；非相关工具保留。
- DSH 绑定与面板：仅 nano-flow 预设挂载 `plan_bind` 工具（绑定 Plan 并显示当前 Plan 的 Note 面板），与预设绑定；继续通过 `nnf plan bind/bound/status`，DSH 传宿主会话信息；绑定必须直接联动 Note 面板。不新增日志读取工具。
- 自动压缩：nano-flow 预设默认启用宿主自动压缩；全局压缩阈值与保留比例设置工具对所有预设生效，两项参数独立，不与调度开关混淆；不改现有用户配置；已按用户授权安装新版 dsh-toolkit 与同 web profile 的 nnf；不改全局 PATH、全局指令、个人技能。
- 计划与 note 仍是工作状态权威，Agent 直接读 spec 与 note；不引入 context / plan context，不依赖核心库对外导出。
- Plan 稳定标识：每个 Plan 有持久稳定标识（使用 UUID），目录、名称、生命周期变化不改变标识；绑定、Dream 进度与知识溯源均用它关联；迁移存量时分配并保证幂等，检测重复标识。
- 领域知识：领域指引写入 `SKILL.md`，术语、ADR、questions、workflows 同目录；通用判断原则进工作区 `AGENTS.md`；区分工作区通用指引与领域知识，人为维护内容与个人偏好分开；领域文档迁移/检查不覆盖人工内容（AGENTS.md 注入块覆盖规则见下；Kaizen 权限见下）。
- 轨迹：bind 每次显式接收当前 Agent、session id、原生会话存储路径；首次在 Plan 内建 `log.md`，后续并发安全、幂等追加；Plan 下 `log.md` 会话索引和 Dream 处理进度本机私有，不入 Git，不经共享文档或迁移泄露；缺路径显式失败；不复制新 `log.jsonl`。单一解析说明（如 `session-log.md`）覆盖 Codex、Claude Code、DSH 的路径定位与读取/增量方法，并标注实测来源；跨计划切换须界定证据范围。
- 全局指令与技能：原 `system.md`、`user.md`、`orchestration.md` 内容合并为唯一一个 Markdown 提示词源文件 `prompts/nano-flow.md`，一次注入全局 `AGENTS.md` 的一对标记，默认调度；旧三文件名只作迁移来源。不得把 orchestration 放在块外、单独作为可选安装或只让 DSH 注入。安装后全局生效、所有工作区适用，不以逐仓 init/opt-in 为前提。标记只表示可更新范围，不赋予角色权限。nnf 注入/更新时按唯一有效的一对特殊起止标记，用单一 Markdown 源全文直接覆盖替换标记内全部内容，含 Kaizen 或人工修改；无需先做差异确认、不合并、不因块内修改拒绝更新、不需要 force；标记外内容原样保留。标记本身缺损或重复属边界不明，沿用已有独立处理。通用指令与 workspace 的通用经验仍区分。技能迁到 `nnf` 分发，复用 `nnf self skill` 与 `.nano-flow-managed.json`；独立 Skill 目录保护不变，验证冲突、标记损坏、升级、幂等与卸载；首次安装也要保护同名人工目录。
- Kaizen 权限：Kaizen 可修改当前 Agent 可访问的所有 `AGENTS.md` 的全部内容（全局、工作区、子目录、跨仓及其他可访问路径），包含人工规则、Dream 经验区、nnf 受管区块与标记内外，无路径或区块白名单；不等于主动遍历批量改文件，不扩展到非 `AGENTS.md`，也不改变 Dream 权限。nnf 自动维护范围与 Kaizen 可修改范围分开。
- 调度：调度内容随唯一提示词源文件一次注入全局 `AGENTS.md`，默认开启，注入后不需要额外模式、会话开关、动态注入或状态管理；保留角色职责、防递归和无子代理能力可直接执行的边界。
- dream：方案见 007（已实现 `scan+mark`）：适用于各种 Code Agent，可由未参与的另一 Agent 接手；Plan/Note 是可独立使用的证据，CLI 不需要理解任意新宿主消息语义，新增未内置 Agent 仅通过单一解析文档接入。读原生日志索引与解析说明，本机进度按工作区、稳定 Plan 标识、宿主、会话、绑定段隔离；进度本机私有、不入 Git；Dream 不修改全局受管内容（全局指令受管区与受管 Skill）；缺失时可报告、不误推进；保留历史日志，避免误覆盖领域 Skill。
- 迁移：用户已明确授权正式迁移并移除明确废弃的旧 Plan 轨迹 `log.jsonl` 的两处工作区为 `awesome/.agents` 与 `kxh-workspace/.agents`；保留原生会话、`log.md` 与业务日志。迁移前输出只读清单并准备回滚；实际迁移后不能再用旧工具写源布局（旧工具会写 `.agents/domains`）。旧版 writer 在旧 Plan 路径不存在时跳过且不创建目录，因此无需停旧会话；迁走旧目录后确认无旧路径回写，再清理 36 个废弃 `log.jsonl`（含仅日志目录）；当前绑定不变，迁移后 9 项收尾在新路径处理（001–009 均已完成，本 Plan 留在 active）；保留他人未提交改动。

## 仍待确认

1. 005/006：不默认读全局 `AGENTS.md` 的宿主（如 Claude Code）兼容方式仍待确认，不能宣称已覆盖。
2. 001/002：无 `.agents/nano-flow.json` 时的详细根目录策略与首次落盘时机仍待确认。

## 依赖与进度

- 9 个 note 均已完成；008 保持 `completed`；本 Plan 留在 active。
- 实际迁移、旧日志清理、回滚保护与最终安装已验证；未发布推送；当前进程重启后才加载新版；收尾文档随本次提交。
- 依赖顺序：001 盘点 → 002 文档命令 → 003 绑定与索引 → 004/005 知识与指令技能 → 006 调度 → 007 dream → 008 DSH 切换与存量验收；009 全局自动压缩阈值与保留比例与 008 独立。
- 基线（建本计划前）：7 个域、64 份完整 Plan（active 5 / reference 20 / archived 39），另有 wiki 仅日志目录；本 Plan 新增后需重盘。

## 验收

- 9 个 note 的验收项已达成并保留，无模板残留。
- `nnf check` 限域限 Plan 0 错误、0 变化；`awesome` 全量只读检查 0 错误 / 0 警告 / 0 变化（历史：曾因未追踪 domain-common workflow 出现 2 错误 / 1 警告 / 1 待更新索引，已在本轮修复并刷新）；`kxh-workspace` 0 错误 / 1 同值旧 id 警告 / 0 变化。
- 安装后全局生效、所有工作区适用，无需逐仓 init/opt-in；工作区标识可定位嵌套仓根目录且缺失不禁用。
- Plan 稳定标识在目录、名称、生命周期变化后保持不变；存量迁移分配幂等且能检测重复。
- `log.md` 与 Dream 进度本机私有、不入 Git、不泄露；Dream 不修改全局受管内容。
- 调度默认开启，无额外模式、会话开关、动态注入或状态管理；唯一提示词源文件一次注入全局 `AGENTS.md` 的一对标记。
- Kaizen 可修改当前 Agent 可访问的所有 `AGENTS.md` 全部内容，无路径或区块白名单；不因此主动遍历批量改文件，不改 Dream 权限。
- nnf 更新 `AGENTS.md` 时块内由单一源全文直接覆盖（含块内人工/Kaizen 修改），块外原样保留；块内与块外同时修改后首次更新及重复更新幂等均符合预期；独立 Skill 目录保护不变。
- 008 完成极薄 nano-flow 预设（继承 PTC 行为、只保留旧裁剪差异）、仅预设内挂载的 Plan 绑定与 Note 面板、旧模块/重复工具清理与跨 Agent 同一 Plan 工作交接、旧会话、回滚验证；其他非 Nano Flow 功能原样保留。
- 两处 `.agents` 正式迁移完成，废弃旧 Plan 轨迹 `log.jsonl`（共 36 个）移除，原生会话、`log.md` 与业务日志保留；迁移后不再用旧工具写源布局；迁走旧目录后确认无旧路径回写再清理；kxh-audit 隔离演练的 12 项 check 错误修复并复演通过。
- 两根总图已删除，校验和迁移不再生成总图；各域 CONTEXT 与关系/索引保留。
- 009 全局压缩阈值与保留比例两项独立参数可动态设置并对所有预设生效；nano-flow 预设默认启用宿主自动压缩；不混同旧 `subagentThresholdRatio` 或调度开关；不改现有用户配置；已按用户授权安装新版 dsh-toolkit 与同 web profile 的 nnf；不改全局 PATH、全局指令、个人技能。
- dream 可由未参与的另一 Agent 接手；新增未内置宿主仅通过单一解析文档接入。

## 实施记录

- 2026-12-25 用户确认开始全部实现；001–009 全部置为 `in_progress`。
- 2026-12-25 完成迁移、清理与验证；001–007、009 置为 `completed`，008 在安装完成后置为 `completed`，本 Plan 留在 active。

## 用户追加指令

- 取消总图：两根已删，校验和迁移不再生成总图；各域 CONTEXT 与关系/索引保留。
- 已安装新版 dsh-toolkit，并在同 web profile 安装 nnf 供解析；不改全局 PATH、全局指令、个人技能；未发布推送、未重启。

## 已完成与证据

- 两处 `.agents` 正式迁移完成：`awesome` 7 域、65 计划（6/20/39）、30 附件，17 份旧 Plan `log.jsonl`（含仅日志目录 1 份）已删除；`kxh-workspace` 6 域、32 计划（3/5/24）、110 附件哈希一致，19 份旧 Plan `log.jsonl` 已删除。
- 绑定与 Dream：`awesome` 旧绑定 38 个中 30 个匹配（补 17），其余 8 个无证据；`kxh-workspace` 59 个绑定均匹配（补 18）；旧 Dream 15 计划 37 会话有据（补 7 计划 9 会话）。
- 校验：本 Plan 限域限 Plan `nnf check` 0 错误 / 0 变化；`awesome` 全量只读检查 0 错误 / 0 警告 / 0 变化（历史：曾因未追踪 domain-common workflow 出现 2 错误 / 1 警告 / 1 待更新索引，已修复该 workflow 的 `## 相关` 外链位置并刷新索引）；`kxh-workspace` 0 错误 / 1 同值旧 id 警告 / 0 变化；两根均有私有备份、无新增断链、原生会话未动；`kxh-workspace` 手改和并发写保留、不提交。
- 旧日志清理后普通 rollback 会保护性拒绝；恢复使用非日志备份并先核查并发更改。
- 发布前最小文档修复：根仓公开仓；将 `domain-common` workflow 003 的 `## 相关` 飞书参考链接原样移到正文 `## 参考文档`，保留本地 `CONTEXT.md` 链接；链接为普通文档路径，无查询参数或访问凭据。`check --domain common --fix` 仅刷新该 `workflows/index.md`；全量只读检查 0 错误 / 0 警告 / 0 变化；本轮未暂存、未提交、未推送。
- 路径核对：两根 `.agents/domains` 均不存在；`.agents` 下无 `CONTEXT-MAP.md`；`.agents/plans` 下无 `log.jsonl`。
- 设计落地：唯一提示词源文件为 `prompts/nano-flow.md`；Plan 稳定标识使用 UUID；`.agents/nano-flow.json` 为 `schemaVersion` 1；旧 `nano_flow_create`/`check` 不再用于写源布局。
- nnf `7e623a6`：1144/1144、distribution 4/4、CLI 隔离 37+38，最终包入口 `268f7398…`；dsh-toolkit `2cf64ce` 0.6.30：99/99。
- 安装：现有 Web profile 真实安装完成，0.6.30 唯一且启用，匹配验收包；nnf 0.0.1 同 profile 普通依赖，默认解析通过。两份发行包在同一隔离 Web profile 安装专项 11/11、宿主 17/17；两份未手改旧布局样本通过，0 新断链，无总图。
- 提交与保护：`awesome` 迁移提交 `3be5060`；`kxh-workspace` 未提交，保护并发编辑；收尾文档随本次提交，本轮未暂存、未提交、未推送。
- 重启边界：官方插件入口返回 `restart-required`，当前进程仍为 0.6.29，未重启，不能宣称当前 GUI 已加载。
- 历史：建本计划前基线 7 域、64 份完整 Plan（active 5 / reference 20 / archived 39），另有 wiki 仅日志目录。

## 剩余工作

- 008 最终交付已完成：现有 Web profile 已安装 0.6.30 且唯一启用，nnf 0.0.1 同 profile 普通依赖，默认解析通过；未改全局 PATH、全局指令、个人技能，未发布推送。
- nnf `7e623a6` 已通过 1144/1144 与 distribution 4/4；收尾文档随本次提交。
- 重启后才生效：官方插件入口返回 `restart-required`，当前进程仍为 0.6.29，未重启，不能宣称当前 GUI 已加载；重启后确认加载 0.6.30 并复验面板/压缩。

## 只读咨询记录

- 用户问：现在 nano-flow 的 check 对于领域文档的限制是什么？是硬编码吗。
- 已核实：`rules.ts:48-58` 的 `DEFAULT_CHECK_LIMITS` 为硬编码默认值：spec 34KiB、note 13KiB、note description 144 字符、Plan 最多 89 note、context 89KiB、question 13KiB、adr 8KiB、workflow 入口 34KiB、guide 21KiB。
- CLI 边界：`nnf check --help` 仅开放 `--dry-run`、`--compact`、`--debug`、`--workspace`、`--plan`、`--domain`、`--fix`，没有 limits 参数，也未发现环境或配置覆盖；内部 `runCheck` 支持 limits。
- 链接规则：`render.ts:57-87` 要求只允许一个 `## 相关` 且为最后一个章节、不能为空；条目为 `- [标题](相对.md) — 原因`，链接只允许存在的本地 `.md`，原因不能为空；外部 URL 放正文。
- 004 的只读咨询已完成，不改校验代码；原重构、安装与 008 交付结论保留。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
