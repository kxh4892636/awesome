---
name: "004-轮转后恢复固定触发kxh-flow技能"
description: "在轮转后恢复提示中固定触发 /kxh-flow 技能，并补齐单测与文档。"
status: completed
reason:
related_noted: []
next_step: "无；发布安装并重启宿主后可真机验证"
---

# 004-轮转后恢复固定触发kxh-flow技能

## 交付

- 后置恢复提示开头固定一行 `/kxh-flow` 手势，使宿主在恢复轮注入 kxh-flow 技能正文。
- 单测覆盖手势 token 位于开头且前后空白合法。
- README、dsh/CONTEXT.md 同步。

## 验收证据

- 全量测试 14 文件 166 通过；`vp check` 0 错误 0 警告；`pnpm run build` 通过。
- 依据：宿主技能手势只扫 `source.kind === "user"` 消息，正则 `(^|\s)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=\s|$)`；`sessionController.prompt` 对非空内容一律构造 `kind: "user"`，恢复提示以 `/kxh-flow\n` 开头可命中。
