---
id: 93ae1cc9-e1bc-4840-963b-43c16ac8cfca
name: '2026-12-10-dsh-toolkit极简重写'
description: '按 KISS 原则破坏性重写 dsh-toolkit：不改变现有功能，削减 50%+ 代码量并实现热路径 10x+ 提速。'
status: completed
---

# dsh-toolkit 极简重写（KISS 新版）

2026-12-14 经用户确认归档，全部交付单元已完成，无后续待办。

## 目标

对 `repos/dsh-toolkit` 做完全破坏性重写（不保留历史兼容逻辑），在保持全部现有功能不变的前提下：
- 生产代码量从 9,416 行（65 文件）削减 50% 以上（目标 ≤ 4,200 行）。
- 关键热路径（plan-log、notes 轮询、nested-skill 缓存与扫描、随包 skills、dream scan、nano_flow_check、轮转前置判定、skill-mask）性能提升 10×+。
- 严格遵循 `code-spec`、`ponytail` 与 `ponytail-review` 规范，通过 `vp check`、`vp test --run --coverage`（≥ 80%）与 `vp pack`。

## 已确认决策

1. 客户端启用 JSX（`.tsx`，编译到 `React.createElement`）并开启 `minify: true`。
2. 内联 9 个小模板（原 61 行）并删除 `dist/nano-flow/scripts/*.mjs` 与 `scripts/wrap-client.mjs`。
3. 全部源码统一纯 TypeScript/TSX，纳入 type-check 与覆盖率度量；保留 `yaml`（仅作复杂 frontmatter 回落）与 `chokidar`（加 `ignored` 剪枝）。

## 交付拆分与结果

- 001–005 全部完成（`repos/dsh-toolkit` 提交 `741febd`）：
  - 生产代码：65 文件 / 9,416 行 → **30 文件 / 4,263 行（-54.7%）**；`dist/client.js`：36.6 KB → **18.15 KB（gzip 6.47 KB）**。
  - 验证：`vp check` 0 错 0 警，`vp test --run --coverage` 117/117 通过（**98.78% Stmts / 94.54% Branch / 97.68% Funcs / 99.50% Lines**），`vp run build` 通过。
  - 性能实测：单 Plan 校验 **270×**、dream 稳态 **11×**、随包 skills **>8,000×**、全量暖态校验 **4.7×**、notes 快照 **6.8×** + ETag 304 + 客户端零空转。
  - 完成 `/ponytail-review` 审查并自动修复全部 19 项问题与回归测试。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
