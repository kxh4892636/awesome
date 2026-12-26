---
name: "nano-flow默认调度与模型响应超时重试"
description: "默认开启 Nano Flow 调度模式，并为 dsh-toolkit 增加可配置的模型响应超时中断与重试能力。"
status: in_progress
---

# nano-flow默认调度与模型响应超时重试

## 目标

1. **Nano Flow 调度模式默认开启**：新会话默认启用调度模式（注入 `orchestration.md`），且不覆盖用户已有配置——已持久化的会话开关状态、旧全局 `schedulingMode` 等既有数据保持原样，不做迁移或重置。
2. **模型响应超时主动中断并重试**：模型请求持续无数据时默认 60 秒主动中断并重试，超时时间可按秒配置。
3. **四档思考强度论述**：Nano Flow 用户提示词明确 `low`、`medium`、`high`、`max` 四档及按任务判断深度选择的语义。

## 完成情况

- 2026-12-26 九仓均已取回更新，七仓已对齐。根仓和 dsh-toolkit 各有三处文件冲突，保留原分支。004 从远端 `2cf64ce4` 独立打包，web 已安装 0.6.30，6 个文件哈希一致。已接入本地 nnf `7e623a6`。原宿主未重启，新版 NOTE 面板待验收。
- 001：`createSessionSchedulingStore` 缺省开启、显式关闭持久化为 `false`、已有条目优先。
- 002：新增 `model-timeout` 工具（默认关），通过宿主 `settings` 写入 `streamIdleTimeoutMs`，默认 60 秒按正整数秒配置，复用宿主重试，关闭恢复原值。
- 003：`user.md` 明确 `low` / `medium` / `high` / `max` 四档选择语义，`max` 为最高档；资产测试断言四档均存在。

- 004 此前同步九仓并安装 `7229646`，随后更新为 `cc71d59`。594/594 个文件与新包一致，三份配置哈希未变。当时 web 直接引用 `.temp/toolkit-cc71d59-2302/kxh4892636-dsh-toolkit-0.6.29.tgz`，须保留该包。

## 002 设置面板分离

- dsh-toolkit 本地提交 `cc71d592a2f47b821379bdb6eabb0adf2b9417ee`。超时面板只处理秒数，Nano Flow 面板处理其余 11 项，两组操作独立，兼容旧配置。
- 独立审查未发现缺陷。`check`、`build` 和 `git diff --check` 通过。测试通过 222 项，因 Windows 符号链接权限跳过 2 项。
- 隔离 Chrome 使用模拟接口与主题。将旧超时值从 60 秒改为 91 秒，再将 Nano Flow 描述字数从 233 改为 222，超时仍为 91 秒。两次保存各发出一次仅含本组字段的 POST。取消和重置未写入，用户配置未变。

## 初版本地安装验收

- 本次门禁：`pnpm test` 18 个测试文件、211 项通过；`pnpm run build` 与 `pnpm run check` 成功。
- 打包产物：`/data00/home/kongxiaohan.xiaoyu/projects/awesome/.temp/release-0.6.29-397ce63/kxh4892636-dsh-toolkit-0.6.29.tgz`，sha256 `2c2c5aa3e1363703f87216db1d0e1c0b978f95300e35d3c2ab12750def98c7da`。
- 安装：已通过 `dsh plugin --profile web add` 安装到 `/data00/home/kongxiaohan.xiaoyu/.dsh/profiles/web/node_modules/@kxh4892636/dsh-toolkit`，版本 0.6.29；安装产物 598/598 文件与包内逐项 hash 一致。
- 安装产物核对：调度默认 `true` 与 `model-timeout`/默认 60 秒均已进入安装产物。
- 未重启宿主、未做真实断流：需重启宿主才会运行新代码；peer check 的 5 个 SDK 缺失为既有现象。

### 四档思考强度补充

- 独立审查无需修复；完整 `pnpm test` 18 个文件、211 项通过，`pnpm run check` 与 `pnpm run build` 通过。
- 源码 commit：`e35ce8960372551eb4667d4ebcba3a42d3758294`；远端 `origin/main` 已从 `397ce63` 推到 `e35ce89`。
- 新包 sha256：`70fdf501d5906960d96fb81434129a75257d2686408667accb92226f1aa18bae`；已安装到 web profile，598/598 文件与包内 hash 一致。
- 已回读安装后的 `user.md`，确认四档文案落盘。宿主未重启，GUI 尚未加载新提示词。

## 初版验收证据

- 全量 `pnpm test`：18 个测试文件、211 项通过。
- `pnpm run check`：89 个文件格式通过、55 个文件无 warning/lint/type error。
- `pnpm run build`：构建成功；`git diff --check` 退出码 0。
- 独立审查修复 5 项（新增 provider 同步、恢复失败处理、超时上限统一、仅 model-timeout 配置入口、双工具弹层互斥测试）。

## 验收边界与下一步

- 安装件中已核实两个面板分别绑定 1 项和 11 项。宿主原进程未重启。独立浏览器返回 `forbidden`，匿名请求返回 HTTP 401，尚未证实实际 GUI 已加载新面板。
- 后续在加载新版本的宿主中复核两个面板的字段、保存、取消和重置。新会话默认调度、四档提示词与真实断流重试仍待运行态验证。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
| [004-同步工作区并安装合并版](004-同步工作区并安装合并版.md) | 同步九仓并核验 web profile 安装内容 | in_progress | — | 待用户验收，重启后核实新版 NOTE 面板，另行处理两仓分叉 | — |
