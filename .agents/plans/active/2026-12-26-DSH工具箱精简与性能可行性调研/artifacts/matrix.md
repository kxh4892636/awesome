# dsh-toolkit 功能等价验收矩阵

基线为 `repos/dsh-toolkit` 0.6.30，提交 `198167d361ca2f416f6845819e350d5f81b44518`。下列路径从产品仓根目录算起，冒号后为行号。清单来自源码、说明及现有测试的静态核对。除缺口 3 引用的实测外，本清单未执行测试或真机验收。

用相同的隔离样本分别运行基线与候选版，比较返回值、文件、事件顺序、重启及卸载结果。先核定行为差异，再分开计时首次运行、缓存命中、内容变化和故障恢复。单项加速不能代表整个插件。

| 项目 | 验收行为 | 证据 |
|---|---|---|
| 01 包与入口 | 保留 ESM 导出、类型、Cordis 配置和客户端加载。根插件与预设单独挂载，宿主提供 React 和 UI 组件。 | `package.json:10-32`、`vite.config.ts:29-60`、`src/index.ts:167-220` |
| 02 四个开关 | 默认关闭。串行初始化与变更，先保存再挂载，同值不重装。启用后可显示失败，注册期间关闭只注销一次。 | `src/host/tools.ts:71-134`、`src/host/tools.ts:168-225` |
| 03 HTTP 与存储 | 状态、设置、会话调度支持 GET 和 POST，看板仅 GET。保留 400 分类与 500 响应、12 项设置局部更新、旧状态读取、原子写和写失败后重试。 | `src/contract.ts:1-53`、`src/host/routes.ts:45-139`、`src/host/store.ts:16-145` |
| 04 模型超时 | 仅限制连续无数据时长，范围 1–2147483 秒。根及新增 provider 按版本更新，冲突重试一次。关闭恢复原值或撤销覆盖，恢复失败留待重试。 | `src/host/model-timeout.ts:44-221`、`src/host/model-timeout.test.ts:49-309` |
| 05 嵌套技能 | 三种来源优先级 201/301/501，避开宿主处理的一层技能。远端不扫本机，保留链接规则、解析回退、取消、缓存失效、监听失败标记不完整及冷却重试。 | `src/nested-skill/provider.ts:169-289`、`src/nested-skill/nested-skill.test.ts:215-411` |
| 06 Office 屏蔽 | 只针对 dsh-office 提供的技能过滤 list、snapshot 和 get。快照失败时检查实际获取结果。卸载保留后来插件的包装，文档工具不受影响。 | `src/host/tools.ts:16-50`、`src/host/host.test.ts:438-519` |
| 07 Nano Flow 预设 | 保留平台 Shell、经 run_code 调用的四工具、目标、调度、两种委派方式及模型发现。校验本地与远端边界、唯一 DREAM 块、轮次标记、调度提示去重及 17 个随包技能。 | `src/nano-flow/preset.ts:28-86`、`src/nano-flow/plugin.ts:39-143`、`src/nano-flow/scheduling-prompt.ts:9-49`、`src/nano-flow/skills.ts:14-84` |
| 08 创建与绑定 | 工作区标记优先，按 UUID 或唯一目录名解析。创建不覆盖、不自动绑定，note 取首个空号。改绑串行且写前重验 UUID，存活信息缺失不清表，坏表读空且拒绝覆盖。 | `src/index.ts:51-68`、`src/nano-flow/planning/tools.ts:76-217`、`src/nano-flow/planning/state.ts:43-119` |
| 09 文档检查 | 全量、按域、按 Plan 和组合筛选均可用。保留旧格式宽松模式、限额、关联、状态派生与手写区。重复 UUID 不改双方，扫描不全不刷新索引，自动修复后复查应收敛。 | `src/nano-flow/documents/validate.ts:219-246`、`src/nano-flow/documents/documents.test.ts:925-1292` |
| 10 Note 看板 | 规格全文读取，note 读前 4 KB，坏头显示阻塞，完成项隐藏。支持弱 ETag、列表和通配符。无绑定返回 200 空快照，先每秒重试三次，再每 5 秒轮询，隐藏页面暂停。 | `src/nano-flow/planning/state.ts:133-222`、`src/host/routes.ts:120-136`、`src/client/notes-dock.tsx:30-86` |
| 11 浏览器与会话调度 | 四个插槽，分组设置可取消，旧响应不得覆盖新状态。调度默认开。切换会话再返回时等待旧保存，卸载可取消读请求，保存继续。 | `src/client/index.tsx:38-55`、`src/host/store.ts:149-153`、`src/client/scheduling-toggle.test.tsx:175-403` |
| 12 上下文轮转 | 主会话越线或改阈值时复查，按运行和排队状态选择介入方式。保留等待超时、取消、防重入、暂存输入先进先出、压缩失败恢复与卸载。子代理逐步取当前服务，失败继续。 | `src/nano-flow/rotate.ts:296-522`、`src/nano-flow/plugin.ts:118-136`、`src/nano-flow/rotate-queue.test.ts:20-507` |
| 13 Plan 日志 | v2 会话、轮次及事件记录保留完整内容。父子共写防环，同文件串行，落盘前复查 UUID 和链接。重启按绑定时间回填并跳过继承事件，去重，卸载等写完。 | `src/nano-flow/planning/plan-log.ts:411-619`、`src/nano-flow/planning/plan-log.test.ts:176-700` |
| 14 Dream 游标 | 扫描跳过 backup，跨生命周期查重。v3 按 Plan 和会话记进度，兼容旧路径和迁移记录。处理半行、截断及读取警告。推进前整批校验，只进不退，坏游标拒写。 | `src/nano-flow/dream/tool.ts:9-30`、`src/nano-flow/dream/scan.ts:328-395`、`src/nano-flow/dream/scan.ts:466-538` |
| 15 随包资源与脚本 | 打包递归复制提示词和技能资源。learning 的 Python 命令行保留统计 JSON、--check、--exclude、退出码和逐笔记判断，377 行及 2.2% 恰等于上限时通过。 | `scripts/copy-nano-flow-assets.mjs:7-22`、`src/nano-flow/note-metrics.test.ts:103-438` |

## 五个需要单独核验的缺口

1. **配置传递待验证。** 根入口接受 workspace 和 domainRoot，预设只显式传 nanoFlowOnly。用实际注册入口验证工具与提示词能否收到覆盖值。根路由测试只覆盖看板。见 `src/index.ts:167-189`、`src/nano-flow/preset.ts:63`、`src/index.test.ts:651-700`。
2. **同名技能待验证。** 说明称其他来源同名技能不受影响。若快照同时含被屏蔽和允许的同名项，get 会提前返回空。核验宿主是否会提供这种快照。见 `README.md:63-65`、`src/host/tools.ts:29-35`。
3. **热缓存已知缺陷。** 基准实测将 note 描述从“甲”改为“乙”，保持字节数与修改时间不变，热检查漏更新，冷检查才刷新索引。用冷读取对照。看板快照也按这两个属性命中缓存，已有测试明确期待旧描述和原 ETag，见 `src/nano-flow/planning/state.test.ts:385-393`。见 `src/nano-flow/documents/validate.ts:94-105`、`src/nano-flow/planning/state.ts:184-215`。
4. **304 仍需生成快照。** 先解析绑定并取得快照，才判断是否返回 304。应分别测磁盘读取与网络传输，覆盖目录迁移、旧目录复用和 UUID 冲突。见 `src/host/routes.ts:120-136`、`src/nano-flow/planning/state.ts:219-222`。
5. **Git 检查按条件触发。** 仅 active Plan 内有 pending note、描述不以“占位”开头且正文去首尾空白后超过 120 字节时，才查询 Git 的已跟踪改动。Git 失败会跳过该警告。分测有无候选及 Git 可用性。见 `src/nano-flow/documents/validate.ts:70-89`、`src/nano-flow/documents/validate.ts:219-241`。
