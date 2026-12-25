---
name: "003-运行中turn触发轮转与恢复续跑"
description: "允许在 turn 执行过程中通过 steer 检查点介入轮转，压缩后由后置提示词恢复并继续执行未完成任务。"
status: blocked
reason: "等待用户重启宿主并完成真机实测验收（0.6.10 已打包安装到 web profile）"
related_noted: ["001-压力阈值自动触发轮转", "002-自动轮转验收与文档收口", "004-轮转后恢复固定触发kxh-flow技能"]
next_step: "重启当前 web 宿主使 0.6.10 生效，在真实模型会话中验证运行中 turn 越线 steer 轮转、恢复续跑与 /kxh-flow 触发"
---

# 003-运行中turn触发轮转与恢复续跑

## 交付

- [rotate.ts](../../../../../../repos/dsh-toolkit/src/nano-flow/rotate.ts)：
  - **turn 执行中经 `steer` 介入**：压力越线时，若 `agent.status === "running"` 且宿主 `inbox.nextTurn` 为空，不再干等整个 turn 结束，直接以 `mode: "steer"` 注入前置检查点提示词（明确告知上下文已达轮转阈值即将执行轮转，要求暂停进行中任务、更新 `spec.md` 与 note 后结束本轮）。
  - **已有队列/空闲回落**：空闲、未暴露 `status` 或宿主 `inbox.nextTurn` 已有预存消息时，沿用 `waitIdle()` → `mode: "queue"` 路径，让预存消息先自然跑完并纳入检查点后再压缩。
  - **竞态与异常防护**：`createWaitForTurnEnd` 判别 `turn/end` 的 `reason.kind`，命中 `aborted`/`error`/`blocked` 即判检查点失败并中止轮转（不压缩、不误发后置恢复），同时经 `purgePendingRequest` 按 `rpcId` 清理 `inbox` 中未消费的残留检查点消息；`steer` 落盘前若原 turn 已结束，检测 `lastTurnEnd` 变化后改等新 turn 的 `turn/end`。
  - **后置恢复续跑与连续二次轮转**：压缩完成后以 `mode: "queue"` 注入后置提示词（明确告知轮转已结束，读取 `spec.md` 与 `notes_index.md`、执行 `nano_flow_check`，并继续执行轮转前未完成的进行中任务）；宿主 `accepted` 后立即收尾并按 FIFO 放行暂存 `queue` 请求。在压缩后、投递后置前记录 `lowered = !isHigh(s)`，避免暂存请求异步放行期间续跑 turn 再次越线被误锁存，必要时直接补触发二次轮转。
- 测试与文档：[rotate.test.ts](../../../../../../repos/dsh-toolkit/src/nano-flow/rotate.test.ts) 与 [rotate-queue.test.ts](../../../../../../repos/dsh-toolkit/src/nano-flow/rotate-queue.test.ts) 扩充至 35 用例（含 `steer` 介入、连续二次轮转、`aborted`/`error`/`blocked` 清理、`inbox.nextTurn` 回落、`steer` 竞态重挂、放行期二次越线、pre/post 拒绝释放与 `steer` detach）；同步更新 [README](../../../../repos/dsh-toolkit/README.md) 与 [dsh CONTEXT](../../../skills/domain-dsh/CONTEXT.md)。
- 工具仓本地提交：`c7ab327`（`feat(nano-flow): 允许 turn 执行中经 steer 触发轮转并恢复续跑`）与 `336c689`（`chore(release): 0.6.5`），未 `push`。
- 打包与本地安装（`web` profile）：
  - `pnpm pack` 产出 `.temp/release-0.6.5/kxh4892636-dsh-toolkit-0.6.5.tgz`（7,135,589 字节，SHA-256 `5b15f9b00d2d26e961d46b6ff5ac677f8b282ae4c32eca89556049793ae222f2`）；`prepack` 无脏改动。
  - 使用当前宿主 CLI（`dsh plugin --profile web add <tgz>`）安装成功，`dsh plugin --profile web list --depth 0` 显示 `@kxh4892636/dsh-toolkit@0.6.5`（保留既有 peer 提示告警）。
  - 包内 590 文件（含 587 个 `dist/` 文件）与磁盘 `~/.dsh/profiles/web/node_modules/@kxh4892636/dsh-toolkit/` 逐文件 SHA-256 0 差异；`dist/index.mjs` SHA-256 `2c7665601c39715dc7a55adbaeef2745978e7abe259f961fa85a46262a967f4c`（含新前后置提示词，ESM 导入导出 `Config,TOOL_IDS,apply,inject,name` 正常），`dist/client.js` SHA-256 `aa338017729c1a21bed24d57cd2e30a70775bd3b058df0982aa30b10396b1ea2`。
  - 旧 `0.6.4` 包（`.temp/release-0.6.4/kxh4892636-dsh-toolkit-0.6.4.tgz`）与 `web` profile 备份（`.temp/backup-web-0.6.4/`）完整保留供回退。

## 验收证据

- 2026-12-15 独立审查子代理 `reviewer` 两轮审查：首轮发现 Must 1–4、Should 5–6、Nit 7–8 全部修复；复审结论「无有效发现；Looks good. Ship」。
- `pnpm exec vp check`：exitCode 0（85 文件格式通过，50 文件 0 警告 0 lint/type 错误）。
- `pnpm exec vp test --run src scripts --coverage`：14 文件 166 通过（`rotate.ts` 行覆盖 99.2%、分支 88.73%）。
- `pnpm exec vp run --no-cache build`：exitCode 0（`dist/client.js`、`dist/index.mjs` 与 `dist/nano-flow` 资产产出成功）。

## 残余与未验

- 未重启当前运行的 web 宿主进程（运行态仍加载旧 `0.6.4` 模块），需重启后生效；尚未在真实模型会话中实机验证运行中 turn 越线轮转与续跑。

## 相关

- [001-压力阈值自动触发轮转](001-压力阈值自动触发轮转.md) — 压力阈值自动触发的基础实现。
- [002-自动轮转验收与文档收口](002-自动轮转验收与文档收口.md) — 首阶段质量门禁、安装与文档收口。
