---
id: d3177cab-ce64-4905-b55d-9074720e7c03
name: "Plan允许artifacts子目录"
description: "允许 Plan 目录下保存 artifacts 子目录存放当前 Plan 独有的引用产物，同步校验、提示词、文档与测试。"
status: completed
---

# Plan允许artifacts子目录

2026-12-14 在后续版本 0.6.1 验收通过，按用户要求归档。当前会话已注入 artifacts/ 规则。嵌套 999-probe.md 校验通过，追踪表和索引均未收录。并列 layout-probe 触发预期 layout 错误，清理后复检通过。

## 目标

为 `dsh-toolkit` 的 Nano Flow 增加 Plan 产物目录约定：

- Plan 文件夹中允许可选的 `artifacts/` 子文件夹，当前 Plan 独有的引用产物全部保存在该文件夹内。
- `nano_flow_check` 放行 `artifacts/`（不校验其内部文件与嵌套目录，不计入 note，不写入索引），对其余未允许的嵌套目录仍报 `layout` 错误。
- 固定提示词 `system.md` 与 `README.md` 写明该布局约定。

## 范围与边界

- **改动范围**：`repos/dsh-toolkit` 下 `src/nano-flow/documents/lib/scan-plan.mjs`、`src/nano-flow/session/prompts/system.md`、`README.md` 及对应单测（`check-domain.test.ts`、`prompt-rules.test.ts`）。
- **不做**：`nano_flow_create` 不预建空 `artifacts/` 目录（按需创建，避免空目录或 `.gitkeep` 噪音）；不修改 `planning/notes.ts`、`planning/create.ts`、`planning/plan.ts`、`dream/scan.mjs`（均已天然忽略子目录）；本次不发版打包安装到 profile（按 `/code-implement` 收尾到 commit）。

## 验收

1. `nano_flow_check` 对含 `artifacts/`（任意文件与嵌套子目录）的 Plan 校验通过，且内部文件不进入 `notes_index.md` 与 `spec.md` 追踪表。
2. Plan 内出现非 `artifacts` 的嵌套目录时仍报 `layout` 错误。
3. `vp test src`、`vp check`、`pnpm build` 全绿，通过 `/ponytail-review` 审查并提交。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
