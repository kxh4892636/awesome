# Browser Figma D2C 端到端效果测评报告

## 1. 测评对象与前提

- **技能**：`repos/dsh-toolkit/src/nano-flow/skills/browser-figma-d2c/`
- **飞书 PRD**：`https://bytedance.larkoffice.com/docx/HwNWdvANcoIs6yxXrwTccOxVn2g`（《「体验分v10.1」智能客服考核》）
- **Figma 设计稿**：`https://www.figma.com/design/G41o6A2Vcrmj48BIB8R9G2/%E3%80%90%E4%BD%93%E9%AA%8C%E5%88%86%E3%80%9126H2%EF%BC%88V10%E7%89%88%EF%BC%89?node-id=2118-18054`
- **账号权限**：纯 View 权限（页面提示 `You can only view and comment on this file.`），**无 Figma Dev Mode 权限、无 Edit 权限、无 Figma REST API Token**。
- **测评交付范围**：PRD + Figma `终稿`（`2236:279608`）正式分 APP 端核心链路 4 张 375px 画板（体验分首页「当前服务体验 / 新服务体验」+ 二级指标详情页「飞鸽会话不满意率 / 飞鸽会话平响时长」），代码落盘 `.temp/eval-experience-score/`。

## 2. 量化指标

| 维度 | 实测结果 | 证据 |
| --- | --- | --- |
| 页面与画板编目 | 9 个页面全量识别；`终稿` 下 25 个一级节点、13 个完整画板（PC 1440px ×5 + APP 375px ×8）100% 拿到精确 GUID 与坐标 | `frame-catalog.json` |
| 样式与色板提取 | 4/4 核心画板成功提取 Figma 原生 `generatedCSS` + 14~40 条精确 `selectionPaints`（纯色/线性渐变 stops/变量 alias），单画板耗时 ~7.5s | `*.inspect.json` |
| 无损视觉真源导出 | 4/4 核心画板导出无损 2x/3x PNG（279KB~709KB），无 UI 边栏遮挡、无缩放模糊；同步实证无损原生 SVG 矢量导出 | `figma-app-service.png` 等 |
| 批注上下文提取 | 11 条 Figma 评论 100% 采集（耗时 3.2s） | 实测 `comments` 输出 |
| PRD vs Figma 冲突发现 | 识别出 3 处真实差异：分段切换条形态、不满意率画板计算规则占位文案笔误、平响画板底部明细标题笔误 | 按证据优先级正确取舍 |
| 浏览器视觉走查收敛 | 375×812 @2x 真实 Chrome 走查 2 轮收敛（预算 3 轮）：Round 1 发现 1 Critical + 3 Moderate（明细 label 贴紧数值、红标略压 tab 字、子行折行、缺走势小图标），Round 2 修复复查 0 Critical / 0 Moderate | `live-*-r1.png` → `live-*-r2.png` |

## 3. 实测暴露的摩擦点与已落地改进

1. **动态画布 `bsk sync` 瞬态报错**（`cooperation_sync_required`）→ 已在 `figma-browser.mjs` 的 `syncCtx` 增加 5 次退避重试。
2. **Layers 虚拟列表滚动与 caret 展开遮挡** → 已增加先点击选中行、`elementFromPoint` 遮挡自检、`ArrowRight` + DOM caret 兜底展开。
3. **二次 `bsk navigate` / `bsk emulate` / `bsk screenshot --full-page` 参数规则** → 已同步返回 `observation_id` 并在 `references/browser-extraction.md` 与 `references/visual-review.md` 写明差异。
4. **右侧 Export 控件滚出视口 & scale 失焦超时** → 已为所有 Export 控件加 `scrollIntoView`、改完 scale 主动 `blur()` 并加 5 秒自动补点重试，复测 `2236:237316` 2x PNG 12.5s 一次通过。
5. **跨机 `bsk` 无法访问未转发的 `127.0.0.1:<port>`** → 已将「干净壳页 + `bsk emulate` + 注入单文件预览束」沉淀为 `references/visual-review.md` 远程 paired-browser 兜底方案。

## 4. 综合评估与边界

- **优势**：彻底绕开 Dev Mode 付费席位与 Figma REST Token 限制；单会话即可拿到「无损原稿 PNG + 原生 SVG + `generatedCSS` + 全量调色板/渐变 + 图层 GUID 树 + 评论」，视觉还原度与信息密度接近官方 API 路线。
- **当前局限**：
  - 深层节点（depth ≥ 3）需逐层展开左侧虚拟列表点击读取，大型画板全量深扫耗时高于 REST API 一次 GET；最佳实践是「画板级 PNG + `paints` + 关键容器/文本 `inspect-children` + 图标按需 SVG 导出」。
  - 若文件启用 `copyExportRestricted`，无法走 Blob 导出，需按 `references/browser-extraction.md` 降级为画布 `Shift+2` 聚焦截图 + Properties 文本读取。
  - 若被测页面有多处零散图标需逐个导出 SVG，选择右侧下拉项偶发被左侧浮层遮挡时仍需按父级先展开再选节点。
