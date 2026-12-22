---
name: "001-subagent支持轮转阈值压缩"
description: "为 subagent 增加定向 pre-step 原生压力压缩，保持主会话自动压缩关闭与既有轮转不变，并完成审查、安装和真实验收。"
status: completed
reason:
related_noted: []
next_step: "0.13已随0.6.22安装并完成组件验收；宿主重启后live生效，未授权push"
---

# 001-subagent支持轮转阈值压缩

## 交付

- spawn、fork 与嵌套 subagent 在 pre-step 调用当前 generation 的原生 `compactIfNeeded` 压力压缩。
- preset 的原生 `thresholdRatio` 设置为 `0.4`；实际阈值仍遵循原生输出预留与 headroom 公式。
- 主会话保持 `auto: false`，不触发该定向压缩，既有轮转不变。
- 不增加 preset 或配置，不修改 DSH 宿主。

## 验收

- 单测覆盖主会话跳过、origin=subagent、delegationDepth>0、服务解析、signal/next 传递及异常行为。
- 测试 preset 的 `thresholdRatio: 0.4` 配置，并确认主会话 `auto:false` 不变。
- 定向测试、完整仓库门禁和真实语义验收通过。
- 独立 ponytail-review 有效发现清零。
- 审查通过后执行用户已授权的本地 commit、tgz 安装、生效核对与 push。

## 进度

- 开工：已绑定 Plan，现状与调用链来自前一轮只读源码核查；等待实施与证据。
- 初版已让 stub 测试覆盖 subagent / 嵌套委派阈值和时序，但独立审查发现普通 prompt 被真实宿主拒绝、子代理会自然结算两个阻塞问题；初版已全部撤回。
- 源码核对结论：宿主已有 `SubagentRuntime.prompt`，但没有公开 hold/pin；仅改 dsh-toolkit 无法安全交付。
- 回退后 `repos/dsh-toolkit` 工作区干净，定向 23/23、全量 166/166、check、build 通过。没有可提交的有效改动，因此授权范围内的 commit、本地安装和 push 尚未执行。
- 追加调研：`compactNow` 要求 idle，不能排队，直接方案不可行；原生 pre-step 自动压缩可在 subagent 运行中安全工作，但 `auto` 是整个 nano-flow 预设共享配置，开启后会同时改变主会话行为，且不等于动态 rotateAt / PRE/POST 轮转。
- 进一步源码核查找到更小路径：只为 subagent / nested delegation 注册 pre-step 监听，复用 `compactIfNeeded` 原生压力压缩；主会话跳过，无需新增 preset，覆盖 spawn/fork/nested。它不满足动态 rotateAt、PRE/POST、model-switch/overflow-retry，需由用户确认目标取舍。
- 用户已确认该取舍并指令开始执行；note 从 blocked 恢复为 in_progress，进入实现。
- 实现仅改 `plugin.ts` 与 `nano-flow.test.ts`：定向 23/23、全量 175/175、build、diff check 通过；真实宿主契约冒烟验证主会话 0 次、subagent 1 次真实 compactIfNeeded。
- 全仓 `pnpm check` 暂被用户另一交付的未跟踪 `prompts/orchestration.md` 格式检查阻塞；未覆盖用户手改，待调度模式任务合法整理后复跑。当前进入独立复审。
- 独立复审 Must/Should/Nice 均为零，Verdict Ship；最终全量 180/180、全仓 check 通过。真实 compactIfNeeded 冒烟：subagent 和 depth=2 均为 6025→3712 tokens，0.4 配置用例为 45025→27112 tokens；完整应用内 subagent 创建与压缩仍需安装后验收。
- 0.6.21 commit `eecabf7` 已生成并安装到 web profile；179/179、check、build、diff check 通过。安装 dist 的真实引擎验收为主会话 0 次、subagent/depth=2 45025→27112 tokens，warnings 0。运行宿主仍是旧服务端，尚未 push。
- 重启后真实 spawn 在生产 400k 阈值触发 start/summary/end，后续 usage 389459+工具结果→212933；nested depth=2 在 408271 压力触发，usage 369560→356293 且 DONE。主会话无 compaction，相关会话无 agent/error。
- fork 真实启动并返回 FORK-OK，但未单独推到 400k 触发；该边界保留为残余证据限制。已 pull --ff-only 并推送 `eecabf7f772f39af88ceb3565e85c672cf65f131` 到 origin/main，子仓 clean。
- 追加迭代：用户只想修改 dsh-toolkit，要求评估主会话 compactNow 自定义 retainTokens 的可行路径，并把 subagent 原生 retainRatio 从默认 0.16 调为 0.13；复用本交付 note，不另开单元。
- preset 已改为 `{auto:false,thresholdRatio:0.4,retainRatio:0.13}`；真实引擎0.13对比0.16确实减少尾部保留，主会话 pre-step 无服务调用，compactNow 仍忽略保留配置。全量179/179和门禁通过，独立审查中。
- 路径评估结论：不改宿主且保持现 PRE/POST/idle compactNow 协议时，无公开可配置retainTokens路径；可选的只有重设计pre-step或大规模fork压缩事务，本交付未采用。
- 独立复核0.13为零有效发现，本地提交 `8bef48be48b519d5cf69c19c4b9980f526ee6470`，未安装或push。用户允许评估 compactIfNeeded 重构，但将行为结果不变设为必要条件；先做兼容性设计与证据核对。
- 用户进一步允许主从共用 retainRatio=0.13；该共享配置限制解除，主会话采用非零保留量是用户明确选择，不等于保留旧固定0的结果。
- 兼容性核查未通过：动态rotateAt不能保证原生pre-step压力压缩发生，POST必须先于压缩开turn，事务owner/turn/stability/flush与队列/锁存/错误恢复都会变化，另有tool-result pruner差异。即使共享0.13也不能声称行为结果不变；未修改轮转代码。
- 用户选择方案1：停止重构论证与实施，保持主会话现有compactNow、rotate.ts与PRE/POST语义。subagent `retainRatio:0.13` 的独立提交保留，无其他主会话产品代码改动。
- `c32929e chore(release): 0.6.22` 已本地提交并安装，tarball与profile 585/585文件一致。安装dist真实引擎0.13保留5条30040（预算26000），主会话pre-step跳过且compactNow保留行为不变。当前宿主需重启才可live加载0.13；未push。
