---
name: "轮转后固定触发kxh-flow技能"
description: "轮转压缩完成后的后置恢复除提示词外，固定触发 /kxh-flow 技能。"
status: completed
---

# 轮转后固定触发kxh-flow技能

## 目标

轮转压缩完成后的后置恢复提示词中，除原有恢复指令外固定触发 `/kxh-flow` 技能，让轮转后的续跑轮次自动带上个人开发流水线。用户确认手势放在提示词开头，不放末尾。

## 实现要点

- `repos/dsh-toolkit/src/nano-flow/rotate.ts` 的 `POST_PROMPT` 开头固定一行 `/kxh-flow`。后置恢复经真实 `sessionController.prompt` 注入，宿主消息 `source.kind` 为 `user`，且手势后紧跟换行，满足技能手势扫描门槛（见 [dsh 019](../../../questions/019-轮转后输入里的skill手势还触发吗.md)）。
- 不改轮转三步流程、暂存排队与防重入逻辑；`/kxh-flow` 随压缩后的恢复轮注入一次，前检查点不触发。
- 单测断言后置恢复文本以独立 `/kxh-flow` 手势开头，可被宿主手势正则命中；提示词标签判断改为包含匹配。
- 同步 README 与 dsh/CONTEXT.md 的轮转说明。

## 交付结果

- 工具仓改动：`src/nano-flow/rotate.ts`（`POST_PROMPT` 开头 `/kxh-flow\n`）、`src/nano-flow/rotate-queue.test.ts`（断言开头手势与标签匹配）、`src/nano-flow/rotate.test-support.ts`（`promptLabel` 改用包含匹配）、`README.md` 轮转流程说明。
- dsh/CONTEXT.md「上下文重置」补充后置恢复开头固定带 `/kxh-flow` 手势与 `source.kind === "user"` 依据。
- 验证：全量测试 14 文件 166 通过；`vp check` 0 错误 0 警告；`pnpm run build` 通过；`nano_flow_check` 通过。

## 残余与未验

- 未重启宿主做真机轮转验收；安装磁盘与宿主进程未更新，本地提交后需另行发布安装并重启才生效。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
