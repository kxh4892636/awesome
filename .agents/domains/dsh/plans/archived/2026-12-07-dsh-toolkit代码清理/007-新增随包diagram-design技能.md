---
name: 007-新增随包diagram-design技能
description: 引入上游 cathrynlavery/diagram-design 的 skills/diagram-design 为 dsh-toolkit 随包 skill，补齐 SOURCE.md/LICENSE、忽略规则、测试与构建验收。
status: completed
reason:
related_noted:
  - 005-ponytail审查全量验收与提交
next_step:
---

# 007-新增随包diagram-design技能

## 交付结果

- 引入 `cathrynlavery/diagram-design@bba73a8`（2026-12-06）全部 336 个 skill 文件 + 上游 `LICENSE` / `THIRD_PARTY_LICENSES.md` + `SOURCE.md` 至 `repos/dsh-toolkit/src/nano-flow/skills/diagram-design/`。
- 更新 `vite.config.ts` 忽略规则、`README.md` 随包列表与 `runtime.test.ts`（13 个随包 skill 断言及 `pretty-doc` 契约断言），清理 `.temp/diagram-design-upstream`。
- 在 `repos/dsh-toolkit` 提交 commit `3212fc8`（`feat: bundle diagram-design skill`）。

## 验收证据

- `vp check`、`vp test src --run`、`vp run build` 全部通过，`dist/nano-flow/skills/diagram-design/SKILL.md` 正常产出。
