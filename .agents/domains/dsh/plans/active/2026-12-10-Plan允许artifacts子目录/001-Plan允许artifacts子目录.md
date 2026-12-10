---
name: "001-Plan允许artifacts子目录"
description: "校验放行 artifacts 子目录、提示词与 README 声明约定，并补齐单测与构建验证。"
status: completed
reason:
related_noted: []
next_step:
---

# 001-Plan允许artifacts子目录

## 交付内容

- `repos/dsh-toolkit/src/nano-flow/documents/lib/scan-plan.mjs`：`scanPlanNotes` 遇到名为 `artifacts` 的子目录直接跳过（不校验其内容、不计入 note 数量、不写入索引），其余嵌套目录仍报 `layout` 错误（`Plan 内只允许 artifacts 子目录`）。
- `repos/dsh-toolkit/src/nano-flow/session/prompts/system.md`：在 Plan 目录布局规则中写明允许可选 `artifacts/` 子目录，当前 Plan 独有的引用产物全部保存在此，`nano_flow_check` 不校验其内容。
- `repos/dsh-toolkit/README.md`：同步目录布局树。
- `repos/dsh-toolkit/src/nano-flow/documents/check-domain.test.ts`：新增测试覆盖 `artifacts/`（含无 frontmatter 的 `.md` 与嵌套子目录）校验放行、不进入 `notes_index.md`，以及非 `artifacts` 子目录仍被拒绝。
- `repos/dsh-toolkit/src/nano-flow/assembly/prompt-rules.test.ts`：新增断言校验 `system.md` 中的 `artifacts/` 约定。

## 验证与证据

- `pnpm test`：40 个测试文件 / 331 条用例全部通过。
- `pnpm check`：格式化、lint、类型检查 0 警告 0 错误。
- `pnpm build`：构建成功，确认 `dist/nano-flow/scripts/lib/scan-plan.mjs` 与 `dist/nano-flow/prompts/system.md` 已同步更新。
- `/ponytail-review`：核查关联调用方（`check-domain.mjs`、`notes.ts`、`create.ts`、`plan.ts`、`pacing.mjs`、`dream/scan.mjs`、`copy-nano-flow-assets.mjs`），无缺陷、无多余改动。
- 提交：`repos/dsh-toolkit` commit `322f056`（`feat(nano-flow): 允许 Plan 目录包含 artifacts 子目录`）。
- 未做项：未打包发版安装到宿主 profile；如需当前宿主生效，按发布工作流发版并重启宿主。
