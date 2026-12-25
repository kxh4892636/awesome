---
name: "002-设计并编写浏览器Figma-D2C技能"
description: "遵循 writing-for-agents，融合 codin-d2c-cli 与 codin-d2c-long-horizon 方法论，在 repos/dsh-toolkit/src/nano-flow/skills/ 创建浏览器直采 Figma 的 D2C skill。"
status: completed
reason:
related_noted:
  - "001-浏览器解析Figma可行性探查与输入核查"
  - "003-PRD与Figma端到端实测与效果测评"
next_step: ""
---

# 002-设计并编写浏览器Figma-D2C技能

## 交付

已在 `repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/` 落盘完整技能包：

- [SKILL.md](../../../../../../repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/SKILL.md)：主入口（意图选路、5 步主流程与完成标准、渐进披露指针、只读安全与浏览器生命周期护栏）。
- [scripts/figma-browser.mjs](../../../../../../repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/scripts/figma-browser.mjs)：零外部依赖 Node ESM CLI，提供 `open / tree / inspect / inspect-children / export / comments / close` 七个命令。
- [references/browser-extraction.md](../../../../../../repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/references/browser-extraction.md)：View 模式取数原理、虚拟滚动展开、Blob 分片导出与受限降级。
- [references/visual-fidelity.md](../../../../../../repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/references/visual-fidelity.md)：写码前置门、元素清点、5 级来源优先级与资产铁律。
- [references/prd-prototype.md](../../../../../../repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/references/prd-prototype.md)：PRD 证据优先级、8 轴状态矩阵、Mock 规范与替换点。
- [references/visual-review.md](../../../../../../repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/references/visual-review.md)：本地运行 + `bsk` 视口对齐对照、一票否决底线与 3 轮精修上限。

## 实测验证（含首轮修补）

在目标 Figma 上真机跑通 `open → tree → inspect (13 个画板) → comments → close`，途中捕获并即时修复 3 项真实边界：
1. `syncCtx` 增加 5 次退避重试，消除动态画布 `cooperation_sync_required` 瞬态报错；
2. `waitForFigmaReady` 增加 `Properties` tab 可见几何校验、`ensurePropertiesTab` 增加重试；
3. `collectTree` 展开前先点击选中行激活 caret、并放宽虚拟滚动容器判定，成功枚举 `终稿` 下全部 25 个子节点与 13 个完整画板（含精确坐标与尺寸，见 `artifacts/eval/frame-catalog.json`）。
