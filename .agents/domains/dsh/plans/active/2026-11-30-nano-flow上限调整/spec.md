---
name: "nano-flow上限调整"
description: "删除篇幅限制注入，GUIDE 默认上限提到 34 KB，并给单个 active Plan 增加 89 条 note 的数量上限。"
status: in_progress
---

# nano-flow上限调整

## 背景

当前 dsh-toolkit 的提示词由三段拼成：`session/prompts/system.md`、工作区 `GUIDE.md`、以及 `session/limits.ts` 用 `session/prompts/limit.md` 模板追加的「篇幅限制」块（`assembly/plugin.ts`）。上限数字同时存在于两处默认值：`src/contract.ts` 的 `DEFAULT_NANO_FLOW_SETTINGS` 与 `documents/lib/base.mjs` 的 `DEFAULT_LIMITS`；checker 通过 `--limits` 接收面板设置。

现状核对：

- 本机 `$DSH_HOME/toolkit/nano-flow.json` 保存的 `guideMaxBytes` 是 21504（21 KB），不是默认值的新值；只改默认值不会改变已保存设置。
- 目前没有「单个 Plan 的 note 数量」上限。89 现用于 CONTEXT 体积（89 KB）与域文档每类 89 条，和 Plan note 无关。
- 本工作区只克隆了 dsh-toolkit；用户已选定本轮只改 dsh-toolkit，pi-toolkit 不纳入。
- dsh 领域文档中有 0.5.91、check `apply` 等本地源码不存在的表述；这是既有文档漂移，本 Plan 只对齐本次三项，不追平其余漂移。

## 目标

1. 删除整个「篇幅限制」注入：删掉 `limit.md`、模板读取与拼接逻辑；提示词只留 `system.md` 与 `GUIDE.md`。上限只由面板设置与 `nano_flow_check` 生效。
2. GUIDE 默认上限从 21 KB 提到 34 KB，面板、checker 默认与测试同步；本机已保存值在发布验收时更新，确保实际生效。
3. 新增设置 `planMaxNotes`，默认 89，面板可调；单个 `active` Plan 的 note 超过上限时 `nano_flow_check` 报错阻断，要求先对 Plan 保鲜。
4. 用上游 `writing-for-agents` 替换自写的 `to-skill`，原样导入并保留 MIT 许可与来源。
5. 新增 `compress-notes` 技能，把 note 超限后的压缩写成可复用循环；目标远低于上限，避免频繁触发。

## 非目标

- 不改 pi-toolkit；不迁移历史 Plan；不动 reference / archived 的冻结内容。
- 不改 note 单条 13 KB、spec 34 KB、CONTEXT 89 KB 等既有上限。
- 不重写 `GUIDE.md` 正文（dream 维护）。
- 不追平领域文档中与本次无关的 0.5.91 / apply 漂移。

## 关键决策

- **整块删除，而不是只删规则**（用户 2026-11-30 选定）：注入块连同数值一起消失，模型不再在提示词里看到上限清单；超限由 check 的错误信息兜底。
- **note 数量上限只查 active Plan**：reference / archived 内容冻结，不应为了数量上限去改历史。默认 89，超限报 error，不降级为 warning（用户选定）。
- **保鲜定义**：在同一 Plan 内合并同一交付单元的 note、删除已被证据覆盖或结论已上浮的 note、把细节写回 spec 或领域文档，使 note 数 ≤ 上限；不改变已完成 note 的验收事实，不迁生命周期。
- **已保存设置不自动迁移**：代码只改默认值；本机 `nano-flow.json` 在发布验收 note 中显式更新，否则 GUIDE 实际仍是 21 KB。

## 验收

### 1. 篇幅限制注入删除

- `src/nano-flow/session/prompts/` 只剩 `system.md` 与 `user.md`。
- 生产源码中检索 `limit.md`、`readLimitTemplate`、`buildLimitsText`、`buildLimitsValues` 无命中（测试只保留「文件不存在」的断言）。
- 提示词装配测试断言不再出现「篇幅限制」块。
- `pnpm build` 后 `dist/nano-flow/prompts/` 没有 `limit.md`。

### 2. GUIDE 默认 34 KB

- `contract.ts` 与 `base.mjs` 的 GUIDE 默认值都是 `34 * 1024`。
- 34816 字节的 GUIDE 通过，34817 字节报错；面板「恢复默认」显示 34。
- 本机保存值更新为 34816 后，新会话实际按 34 KB 校验。

### 3. Plan note 数量上限 89

- `NanoFlowSettings`、默认值、面板字段、设置白名单都包含 `planMaxNotes`，默认 89，面板单位为「条」。
- active Plan 有 89 条 note 通过；90 条报 error，错误信息包含当前数量、上限和「保鲜」。
- reference / archived 的 Plan 有 90 条 note 不报该错误。
- 面板保存新值后，checker 使用新值而不是写死 89。

### 4. 技能替换与 compress-notes

- `skills/` 下没有 `to-skill`，有 `writing-for-agents` 的 `SKILL.md`、`SKILL-MECHANICS.md`、`agents/openai.yaml`、`SOURCE.md` 与 `LICENSE`。
- `writing-for-agents`、`compress-notes` 都在 provider 清单中，且模型可调用。
- `compress-notes` 覆盖盘点、合并、删除、重编号、复核五步；check 的超限错误直接点名该技能。
- 活跃源码与文档不再引用 `to-skill`（历史 Plan 除外）。

### 5. 文档与发布

- dsh `CONTEXT.md`、ADR 004、ADR 012、README 的上限说明与代码一致；新增一条 note 数量上限的 ADR。
- 全量测试、类型检查、lint、build、pack 通过；按 workflow 001 安装并验收；安装/重启前取得用户授权。
- 新会话提示词不再包含「篇幅限制」块，面板出现「Plan note 数（条）」。

## 交付顺序

1. [001-删除篇幅限制注入](001-删除篇幅限制注入.md)：先删掉独立注入，减少后续改动面。
2. [002-GUIDE默认上限提到34KB](002-GUIDE默认上限提到34KB.md)：改默认值与边界测试。
3. [003-Plan-note数量上限89](003-Plan-note数量上限89.md)：加设置、面板与 checker 规则。
4. [004-同步dsh文档与README](004-同步dsh文档与README.md)：代码定稿后对齐文档，新增 ADR。
5. [005-发布并真机验收](005-发布并真机验收.md)：升版本、打包、安装、更新本机设置并验三项行为。
6. [006-替换to-skill为writing-for-agents](006-替换to-skill为writing-for-agents.md)：先导入上游技能，替掉旧技能。
7. [007-新增compress-notes技能](007-新增compress-notes技能.md)：再写压缩技能，并把 check 文案指过去。
8. [008-发布0.5.92并安装](008-发布0.5.92并安装.md)：发布 0.5.92，核技能清单与安装。

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
| [001-删除篇幅限制注入](001-删除篇幅限制注入.md) | 删除 limit.md、limits.ts 与模板读取，提示词只留 system.md 与 GUIDE；测试与 README 同步。 | blocked | 实现、测试、提交已完成，等待用户验收 | 用户验收后置 completed | — |
| [002-GUIDE默认上限提到34KB](002-GUIDE默认上限提到34KB.md) | 把 GUIDE 默认上限从 21 KB 提到 34 KB，同步面板、checker 默认与边界测试。 | blocked | 实现、测试、提交已完成，等待用户验收 | 用户验收后置 completed | — |
| [003-Plan-note数量上限89](003-Plan-note数量上限89.md) | 新增 planMaxNotes=89，面板可调，active Plan 的 note 超限时 check 报错并要求先保鲜。 | blocked | 实现、测试、提交已完成，等待用户验收 | 用户验收后置 completed | — |
| [004-同步dsh文档与README](004-同步dsh文档与README.md) | 同步 CONTEXT、ADR 004/012 与 README 的上限说明，新增 note 数量上限决策记录。 | blocked | 文档已同步，等待用户验收 | 用户验收后置 completed | — |
| [005-发布并真机验收](005-发布并真机验收.md) | 升版本、全量测试、打包安装到当前 profile，核提示词、面板与本机 nano-flow.json 生效。 | blocked | 0.5.91 已安装，等待宿主重启与用户验收 | 重启宿主后核提示词、面板与 check | — |
| [006-替换to-skill为writing-for-agents](006-替换to-skill为writing-for-agents.md) | 删除 to-skill，原样导入 Matt Pocock 的 writing-for-agents，附 SOURCE/LICENSE 并更新技能清单。 | blocked | 实现、测试、提交已完成，等待用户验收 | 用户验收后置 completed | — |
| [007-新增compress-notes技能](007-新增compress-notes技能.md) | 按 writing-for-agents 撰写 compress-notes，check 超限时指向它，压缩目标远低于 89。 | blocked | 第 4 步重排流程已实现并安装 0.5.93，等待用户验收 | 用户验收后置 completed | — |
| [008-发布0.5.92并安装](008-发布0.5.92并安装.md) | 升版本、全量测试、打包安装到 web profile，核技能清单与 check 文案。 | blocked | 0.5.92 已安装，等待宿主重启与用户验收 | 重启宿主后核技能清单与 check 文案 | — |
