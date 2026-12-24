---
name: "nano-flow默认调度与模型响应超时重试"
description: "默认开启 Nano Flow 调度模式，并为 dsh-toolkit 增加可配置的模型响应超时中断与重试能力。"
status: completed
---

# nano-flow默认调度与模型响应超时重试

## 目标

1. **Nano Flow 调度模式默认开启**：新会话默认启用调度模式（注入 `orchestration.md`），且不覆盖用户已有配置——已持久化的会话开关状态、旧全局 `schedulingMode` 等既有数据保持原样，不做迁移或重置。
2. **模型响应超时主动中断并重试**：模型请求持续无数据时默认 60 秒主动中断并重试，超时时间可按秒配置。

## 完成情况

- 两个目标均已完成实现、独立审查与测试，两条 note 均 `completed`。
- 001：`createSessionSchedulingStore` 缺省开启、显式关闭持久化为 `false`、已有条目优先。
- 002：新增 `model-timeout` 工具（默认关），通过宿主 `settings` 写入 `streamIdleTimeoutMs`，默认 60 秒按正整数秒配置，复用宿主重试，关闭恢复原值。

## 验收证据

- 全量 `pnpm test`：18 个测试文件、211 项通过。
- `pnpm run check`：89 个文件格式通过、55 个文件无 warning/lint/type error。
- `pnpm run build`：构建成功；`git diff --check` 退出码 0。
- 独立审查修复 5 项（新增 provider 同步、恢复失败处理、超时上限统一、仅 model-timeout 配置入口、双工具弹层互斥测试）。

## 残余边界

- 未做真实模型故障注入（未让真实请求持续无数据 60 秒触发中断与重试）；未发布、未安装到真实 profile。

## 下一步

- 本地 commit `repos/dsh-toolkit` 现有改动（等待用户/lead 执行）；不自动 push、不安装。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
