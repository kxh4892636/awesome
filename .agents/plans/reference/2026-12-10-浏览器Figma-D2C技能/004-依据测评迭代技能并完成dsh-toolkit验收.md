---
name: "004-依据测评迭代技能并完成dsh-toolkit验收"
description: "修复实测暴露的 skill 缺陷，验证 dsh-toolkit 动态发现/单测/构建，更新相关领域文档并收敛 nano_flow_check。"
status: completed
reason:
related_noted:
  - "003-PRD与Figma端到端实测与效果测评"
next_step: ""
---

# 004-依据测评迭代技能并完成dsh-toolkit验收

## 交付与验收证据

1. **依据 003 测评反馈完成技能迭代**：
   - `scripts/figma-browser.mjs`：加固 `syncCtx` 5 次退避重试、`waitForFigmaReady` + `ensurePropertiesTab` 几何等待、虚拟列表居中滚动 + `elementFromPoint` 遮挡检测、二次 `navigate` 传 `--observation`、右侧 Export 控件 `scrollIntoView` + `scale` 离焦 + 5s 自动补点重试；回归复测 `2236:237316` 2x PNG 12.5s 一次通过。
   - `references/browser-extraction.md` 与 `references/visual-review.md`：补充 `bsk v0.6` `--context/--observation` 精确边界、大型画板按 `bounds` 归类策略、以及远程 paired-browser 零端口转发预览兜底方案。
2. **dsh-toolkit 验收全绿**：
   - 更新 `repos/dsh-toolkit/README.md` 随包 skill 列表加入 `browser-figma-d2c`。
   - `pnpm check` 0 报错；`pnpm test -- --run` 10 文件 117 用例全通过；`pnpm build` 成功输出并将全部 6 个技能文件复制至 `dist/nano-flow/skills/browser-figma-d2c/`。
