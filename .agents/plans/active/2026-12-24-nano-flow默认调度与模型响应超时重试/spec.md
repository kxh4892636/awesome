---
id: feb4e581-a4ae-407d-b138-ddbf04c1884e
name: "nano-flow默认调度与模型响应超时重试"
description: "默认开启 Nano Flow 调度模式，并为 dsh-toolkit 增加可配置的模型响应超时中断与重试能力。"
status: completed
---

# nano-flow默认调度与模型响应超时重试

## 目标

1. **Nano Flow 调度模式默认开启**：新会话默认启用调度模式（注入 `orchestration.md`），且不覆盖用户已有配置——已持久化的会话开关状态、旧全局 `schedulingMode` 等既有数据保持原样，不做迁移或重置。
2. **模型响应超时主动中断并重试**：模型请求持续无数据时默认 60 秒主动中断并重试，超时时间可按秒配置。
3. **四档思考强度论述**：Nano Flow 用户提示词明确 `low`、`medium`、`high`、`max` 四档及按任务判断深度选择的语义。

## 完成情况

- 三个目标均已完成实现、独立审查、测试与本地安装核对；三条 note 均 `completed`。
- 001：`createSessionSchedulingStore` 缺省开启、显式关闭持久化为 `false`、已有条目优先。
- 002：新增 `model-timeout` 工具（默认关），通过宿主 `settings` 写入 `streamIdleTimeoutMs`，默认 60 秒按正整数秒配置，复用宿主重试，关闭恢复原值。
- 003：`user.md` 明确 `low` / `medium` / `high` / `max` 四档选择语义，`max` 为最高档；资产测试断言四档均存在。

## 本地安装验收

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

## 验收证据

- 全量 `pnpm test`：18 个测试文件、211 项通过。
- `pnpm run check`：89 个文件格式通过、55 个文件无 warning/lint/type error。
- `pnpm run build`：构建成功；`git diff --check` 退出码 0。
- 独立审查修复 5 项（新增 provider 同步、恢复失败处理、超时上限统一、仅 model-timeout 配置入口、双工具弹层互斥测试）。

## 残余边界

- 未重启宿主，未做真实断流/真实模型故障注入；GUI 尚未验证前两项生效，也尚未加载四档新提示词。

## 下一步

- 九仓均已合入 origin/main，根仓 ea0a4a68、toolkit 7229646。web 安装合并版 0.6.29，594 个文件与包一致。待宿主重启后验收运行态。

- 用户重启宿主后可做运行态验收（新会话调度默认开启、模型响应超时工具与秒数配置）。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
