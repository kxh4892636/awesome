---
name: '001-发布dsh-toolkit并真机验收'
description: '将已审dsh-toolkit改动提交、打包并安装到当前实际profile，分别验证源码、包、磁盘与宿主进程生效。'
---

# 发布 dsh-toolkit 并真机验收

修改插件后需要本机生效时，按一个交付循环执行；只要求commit的任务不自动安装或重启。

## 1. 确认边界与版本

确认当前宿主真实CLI、进程与profile，不能凭操作系统或历史默认猜desktop/web。桌面CLI与PATH上的npx CLI发现根不同；当前运行profile以实际进程为准。保存原安装版本、file tgz路径/字节/hash及profile package、lock、配置备份，旧包在交付完成前不删除。

完成条件：目标唯一、修改和安装获明确授权、旧包可恢复；未获重启授权不终止当前会话或启动替代GUI。

## 2. 审查、验证与提交

在子仓执行，容器status不反映子仓。先读真实脚本配置、最终diff和新增文件，核对身份、写域、调用者及故障回归；所有Must-fix关闭后才提交。

- 全根回归：`pnpm exec vp test src scripts`，不能只跑默认src漏掉scripts新增测试。
- 类型与lint使用现有type-aware/type-check配置。审查临时脚本不提交时，可明确完整正式source范围 `pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts`；保留全root诊断及scope差异，不修改规则或ignore遮蔽失败。既有vendor压缩资源未被工具选择时单列原hash与分发验收，不虚称所有文件均lint。
- 格式只处理本次明确变更与新增，第三方原文/pin/许可不动。全部命令与退出码、实际源码/产物hash及未验边界落工作note。
- 审查后按精确改动清单stage并核staged内容/身份，不git add -A夹带tmp、日志、产物或他人改动；正常commit不绕hooks。版本沿仓库现有patch惯例更新，manifest变化也须验收。

完成条件：测试及正式source静态/格式通过、独立审查覆盖最终版本、提交只有获准源码改动。

## 3. 打包并验证真实制品

在dsh-toolkit执行 `pnpm pack`；prepack必须重新跑build，不能只靠prepublishOnly或旧dist。库编译的vp pack不等于已经制作tgz。

核包内manifest name/version/main/exports/dsh声明、README/cordis配置、完整dist集合及每项字节/hash、技能provider和所有相对import/reference路径。程序化验收只能用独立自建Git fixture、合成证据和隔离HOME/XDG/DSH_HOME及Git变量/空template/hooks；验证目标根、元数据和index都在fixture，不让临时工作区探到真实父仓。fixture内commit只用于验证正式bundle与真实checker，不能运行真实dream技能或读取/消费真实轨迹。记录原始命令/exit并清理自有fixture；程序化通过不等于实际模型/GUI已验。

完成条件：包内版本与已审提交一致，prepack没有改变已审源码/lock，实际产物与验收hash一致；tarball路径保留供profile file依赖使用。

## 4. 官方CLI安装并核磁盘

使用已确认当前宿主的CLI，示例：

```sh
dsh plugin --profile web add <absolute-packed-tgz>
```

desktop需使用桌面程序实际CLI，不盲装两个profile。先确保旧file依赖的tgz仍存在；直接add可成功更新时不先remove。确需remove/add须先核当前CLI能力、备份和回退步骤，失败如实诊断并通过已知旧包官方路径恢复，不手改node_modules。

安装后核官方plugin list、磁盘manifest/version、全部dist bytes/hash、配置与provider/技能目录；peer诊断与宿主实际SDK加载路径分开核对，不盲增profile依赖或隐瞒warning。保存旧包与备份，不能把CLI exit0当所有加载检查都成功。

完成条件：安装目标准确、磁盘制品和已验包一致、安装/诊断结果及回退状态完整记录。

## 5. 核进程生效与验收

bundle与提示词作用域可能在宿主启动/预设挂载时缓存。磁盘版本、动态skill可读、已有进程已加载模块是不同证据；不因刷新页面或新文件出现就宣称全链生效。需要重启时明确报告待重启，获授权后再执行；无dev watcher时不承诺client自动更新，也不启动替代服务器冒充当前GUI更新。

在隔离工作区用测试数据核对 PTC 中的四个工具。保持真实 Plan、绑定表、轨迹与游标原状。

1. 用 `nano_flow_create` 创建领域、独立 Plan 和 note。检查 `.agents/skills/domain-<slug>/` 与 `.agents/plans/active/`，记录 `spec.md` 的 UUID。
2. 用 `nano_flow_bind` 分别按 UUID 和目录名绑定，核对 NOTE 面板与当前 Plan 的 `log.jsonl`。
3. 用 `nano_flow_check` 分别检查单域、单 Plan 和整个工作区，确认自动修复与索引更新后重跑无报错、无修复。
4. 用 `nano_flow_dream` 执行 `scan` 和 `mark`，验证同一 UUID 的 Plan 移入 `reference` 后仍沿用原游标。

> 纠正（2026-12-24，002-适配dream游标扫描与技能文档为纯v2）：轨迹格式为 v2，游标文件版本为 v3。用两个会话的同号 turn 验证推进其中一个后，另一个仍能被扫描到。

按改动范围核对运行态。

- 同一版本重新打包时，按提交、包的 SHA-256 和逐文件比对结果辨认安装件。比较数量前注明统计的是整个包还是 `dist`。合并版 0.6.29 的 594 个包文件中有 591 个属于 `dist`。
- 提示词更新后，分别核对源码、目标 profile 的安装文件与宿主实际注入的文字。例如新增 `max` 档时，记录新会话收到的最高档及回退规则。当前会话仍按收到的提示执行。
- 用两个无配置的新会话验证调度。A 显式关闭，保存返回前切到 B 再切回 A。B 应保持默认开启，A 应等保存结束后再回读。保存成功后重载 A 仍关闭，失败时可重试。
- 重新装配提示词。开启时 `nano-flow:input` 后应有独立的 `nano-flow:orchestration`，刷新上下文后仍只有一份。关闭后仅移除调度段，思考强度规则仍在。缺少会话 ID 或输入段时不注入调度段。
- 调整校验、看板或扫描缓存时，按相关条目复测等长且同修改时间的改写、Git 短暂失败后恢复，以及部分推进后的再次扫描。
- 随包技能更新后，核实新进程监听原端口、使用目标 profile。在已登录会话只读请求 `POST /api/skills/list`，核对唯一注册名、入口路径与技能文件哈希。`code-spec`、`compress-notes`、`dream`、`kxh-flow`、`kaizen`、`learning`、`pretty-doc` 应为 `modelInvocable=true`，仅手动调用的 `in-your-own-words`、`ponytail-audit`、`reframe`、`sharpen`、`show-me` 应为 `modelInvocable=false`。两组均须 `userInvocable=true`。注册通过后另记是否实测模型生成（006-七个随包技能允许模型调用）。
- 将压缩阈值改为不同值，核对新会话用新值，存量会话及其子代理仍用旧值。自动压缩与 `/compact` 分开验。确认会话 id 和绑定不变，宿主出现 `compaction/start`、`compaction/summary`、`compaction/end` 和 `compact-checkpoint`，绑定 Plan 记录 summary 和 end 两类压缩事件。

> 纠正（2026-12-29，toolkit `fc70e71`）：当前版已移除模型超时工具。旧版的超时设置恢复测试仅适用于保留该工具的构建。

分层记录证据，明确未验证的模型、GUI、技能行为和待重启事项。按约定验收后关闭 note，迁入 reference 另需用户确认。

## 相关

- [合并版安装](../../../../plans/reference/2026-12-24-nano-flow默认调度与模型响应超时重试/004-同步工作区并安装合并版.md) — 核对同版本构建的包哈希和文件统计范围。
- [四档思考强度](../../../../plans/reference/2026-12-24-nano-flow默认调度与模型响应超时重试/003-补充四档思考强度论述.md) — 区分提示词落盘和运行态注入。
- [调度模式开关与提示注入](../../../../plans/reference/2026-12-21-subagent轮转阈值压缩与并行调度/002-增加调度模式开关与提示注入.md) — 复现切换会话时的保存竞态与刷新覆盖。
- [默认开启调度](../../../../plans/reference/2026-12-24-nano-flow默认调度与模型响应超时重试/001-默认开启%20Nano%20Flow%20调度模式.md) — 核对后续变更的缺省值和显式关闭优先级。
- [随包技能调用](../../../../plans/reference/2026-12-21-subagent轮转阈值压缩与并行调度/006-七个随包技能允许模型调用.md) — 区分技能可发现、可读取与模型自主选择。
- [面板读数](../../CONTEXT.md) — 检查 note 缓存与 HTTP 304 的边界。
- [游标漏报](../../questions/012-dream扫描提示跳过的记录.md) — 验收部分推进后剩余会话可见。
- [待办警告](../../adr/016-note状态推进以提示词为主.md) — 核对 Git 故障恢复后仍能发现未提交改动。
- [002-PATH上的dsh不能装desktop插件](../../questions/002-PATH上的dsh不能装desktop插件.md) — CLI发现根决定可操作profile。
- [004-插件被判定incompatible](../../questions/004-插件被判定incompatible.md) — 安装前核宿主与包的版本声明。
- [001-desktop-dump-config报错](../../questions/001-desktop-dump-config报错.md) — 占用状态不明时不贸然重启。
- [011-预设挂PTC执行器](../../adr/011-预设挂PTC执行器.md) — 工具形态依赖宿主运行时，不靠提示词保证。
- [015-Windows上单测假红的两处平台假设](../../questions/015-Windows上单测假红的两处平台假设.md) — 路径断言应使用平台API。
