---
name: 004-documents与dream缺陷修复和超限拆分
description: 修复 dream/scan 与 documents/lib 缺陷，清理死模板与未引用导出，去重格式化逻辑并拆分超 610 行文件与大函数。
status: completed
reason:
related_noted: []
next_step:
---

# 004-documents与dream缺陷修复和超限拆分

## 交付结果

- **`dream/`**：`scan.mjs` 修复单引号 `status` 漏计（question 018）+ `readFileSync` 容错 + 统一 `replaceAll("\\", "/")` 路径归一化 + `writeState` 失败清理 `.tmp` + 导出 `formatMarkResult` 消除 `tool.ts` 重复 + 收缩死导出 `readState`；`scan.d.mts` 补 `skipped` 与 `formatMarkResult`；补齐边界测试。
- **`documents/lib/`**：`checks.mjs` 修复 `checkRelatedSection` 锚点顺序与 `applyFieldFixes` 写失败回退并拆分 `readDocument`；`fix.mjs` 修复 `propagateRenames` 写失败保护；`render.mjs` 拆出 `collectRelations`；收缩 13 处零引用导出；新增 `lib/scan-plan.mjs` 承接 Plan 扫描职责。
- **`documents/` 入口、模板与测试**：删除 3 个死模板（`adr.md`、`question.md`、`workflow.md`）；`check-domain.mjs` 删死重导出与死赋值、补 CLI `realpathSync`、压至 424 行（最长函数 74 行）；`check-runner.ts` / `check.ts` 复用 `CheckIssue` / `CheckResult` 与 `formatText`；`check-domain.test.ts` 拆分为 `check-domain.test.ts`（370 行）、`check-domain-fix.test.ts`（155 行）、`lib/pacing.test.ts`（201 行）与 `test-support.ts`。

## 验收证据

- 目录文件数与函数/文件行数全达标（`documents/` 8、`documents/lib/` 9、`documents/templates/` 9、`dream/` 5，均 ≤ 610 行 / ≤ 89 行）；
- `vp check src/nano-flow/documents src/nano-flow/dream` 0 warning / 0 error；
- `vp test --run src/nano-flow/documents src/nano-flow/dream src/nano-flow/assembly/runtime.test.ts src/layering.test.ts src/packaging.test.ts` 9 文件 71 用例全通过。

## 衔接 Note 005

- `scripts/copy-nano-flow-assets.mjs` 拷贝 `documents/lib` 时需补 `!file.endsWith(".test.ts")` 过滤，避免新增 `lib/pacing.test.ts` 进入 `dist/nano-flow/scripts/lib`。
