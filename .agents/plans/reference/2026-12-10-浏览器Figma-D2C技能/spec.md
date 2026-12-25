---
id: 8ec1d2a6-e226-43d7-badc-12e4332a58c2
name: "浏览器Figma-D2C技能"
description: "参考 codin-d2c-cli 与 codin-d2c-long-horizon，创建基于浏览器直接解析 Figma（无需 Dev 权限）的 D2C skill 存入 nano-flow skills，并用指定 PRD 与 Figma 做端到端测评。"
status: completed
---

# 浏览器Figma-D2C技能

## 目标

解决 Figma Dev Mode / REST API 权限受限场景下的 D2C 痛点：创建一套直接通过用户已登录浏览器（`browser-skill` / `bsk`）操作和解析 Figma 设计稿及各节点的 D2C skill，沉淀到 `repos/dsh-toolkit/src/nano-flow/skills/`，并结合真实飞书 PRD 与对应 Figma 画板完成端到端效果测评。

## 参考来源

- 写作规范：`writing-for-agents`（含 `SKILL-MECHANICS.md`）——信息层级、渐进披露、触发指针、正向指令、无废话。
- 单页生成与视觉契约：`codin-d2c-cli`（`references/visual-fidelity.md` 等）——前置门、元素清点、来源优先级、资产铁律、视觉对照与修复循环。
- 长程与 PRD 融合：`codin-d2c-long-horizon`（`extraction/`、`refine/`）——PRD 页面/状态梳理、Figma 节点映射、原型交付边界、运行态视觉走查精修。

## 测评对象

- 飞书 PRD：`https://bytedance.larkoffice.com/docx/HwNWdvANcoIs6yxXrwTccOxVn2g`
- Figma 设计稿：`https://www.figma.com/design/G41o6A2Vcrmj48BIB8R9G2/%E3%80%90%E4%BD%93%E9%AA%8C%E5%88%86%E3%80%9126H2%EF%BC%88V10%E7%89%88%EF%BC%89?node-id=2118-18054&p=f&t=pRk0sbLlAGch6QWd-0`

## 交付与验收

1. 实测验证无 Dev 权限的 Figma 网页端在浏览器中可稳定提取的结构、样式、文本、图标/图片与预览截图机制。
2. 在 `repos/dsh-toolkit/src/nano-flow/skills/` 落地新 skill（含 `SKILL.md`、必要的 `references/` 与辅助脚本）。
3. 对测评 PRD + Figma 完成端到端运行与对比测评，产物留存于 Plan `artifacts/` 或 `.temp/`，产出客观测评报告（还原度、覆盖率、耗时、卡点）。
4. 按测评反馈修补 skill，确保 `dsh-toolkit` 单测与构建通过、`nano_flow_check` 0 报错 0 自动修复。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
