---
name: "001-浏览器解析Figma可行性探查与输入核查"
description: "实测 bsk 在无 Dev 权限的 Figma 网页端可提取的节点、样式、图层、截图与 SVG 能力，并读取测评用飞书 PRD 明确页面与状态范围。"
status: completed
reason:
related_noted:
  - "002-设计并编写浏览器Figma-D2C技能"
next_step: ""
---

# 001-浏览器解析Figma可行性探查与输入核查

## 结论

在无 Dev Mode / 无 Edit 权限（页面提示 `You can only view and comment on this file.`）的 Figma 网页端，经 `bsk` 实测验证**完全不需要 Dev 权限或 Figma REST API Token**，已打通五条浏览器直采通道：

1. **页面与图层树索引**：`window.store.getState().mirror.appModel.pagesList` 返回全文件页面清单；左侧 Layers 虚拟列表的 `[role="row"]` React Fiber `memoizedProps` 暴露精确 `guid` / `layerName` / `level` / `expandedState`，点击 `[data-testid="layers-panel-expand-caret"]` 可逐层展开。
2. **精确样式与 CSS**：选中任意节点后，`window.store.getState().mirror.selectionProperties.generatedCSS` 返回 Figma 原生 CSS 声明数组；同对象含 `width/height/x/y/selectionBounds/cornerRadius/stack*/font*/textContent`，`mirror.selectionPaints` 返回全量纯色/渐变 stops/变量 alias 及 `uniqueNodeIds`，右侧 `Properties` 面板 DOM 作为文本兜底。
3. **无损高清原稿 PNG 与原生矢量 SVG 导出**：实测 `_fullscreen_.isCopyExportRestricted() === false`，右侧 Export 面板完整开放 `PNG / JPEG / SVG / PDF` 与 `1x / 2x / 3x`。因远程 Linux 与宿主机 Chrome 跨机，`bsk download` 报 `os error 2`；改用页面内拦截 `URL.createObjectURL` + `HTMLAnchorElement.prototype.click` 捕获 WASM 导出 Blob 并按 24KB base64 分片回传，已成功无损落盘 1125×5151（@3x, 464KB）画板 PNG 及完整 SVG。
4. **批注上下文**：右侧 `Comments` tab 完整可读设计师/PM 评论。
5. **bsk v0.6.0 关键约束**：`bsk sync --json` 返回字段为 `ctx`；受控交互与 `evaluate --unverified` 需传 `--context <ctx>`，但 `bsk screenshot` 禁止传 `--context`；JS 表达式写入临时文件再 `$(cat ...)` 避免 shell 转义错误。

## 输入核查证据

- 飞书 PRD 已拉取并格式化至 [artifacts/prd.md](artifacts/prd.md)（原文 [artifacts/prd-raw.txt](artifacts/prd-raw.txt)）：《「体验分v10.1」智能客服考核》，核心 UI 改动涵盖：
  - **体验分首页**（预告期/正式上线 × 正式分/成长分）：服务体验 tab 新增「指标即将更新/指标更新」tag、新增「服务体验（xx分，12月24日生效）」对比 tab（滑到服务模块自动切新版 3 秒后切回）与头部提示条（含「查看详情」跳转）。
  - **体验分指标详情页**（正式分/成长分）：预告期老指标详情页新增顶部提示条跳转新公式详情页；飞鸽平响/不满意率表单新增 `csid=0`「智能客服」行；飞鸽不满意率新增「不满意会话明细」列表（会话ID、客服ID、客服昵称、筛选、查看详情）；平台求助率改名并新增「升级求助平台时间」；指标公式与注释文案更新。
- 目标 Figma（`node-id=2118-18054` 为页面 `✅ 1123 V10.1 智能客服考核`，其核心交付区 `终稿` GUID 为 `2236:279608`）下已枚举出 29 个一级子画板/标注（含 `首页`、`APP-服务体验`、`APP-新服务体验`、`飞鸽会话平响时长`、`飞鸽会话不满意率` 等），已导出示例高清原稿 [artifacts/artboard-2236-237316.png](artifacts/artboard-2236-237316.png)。
