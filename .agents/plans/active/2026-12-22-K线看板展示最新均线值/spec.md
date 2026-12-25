---
id: f36f215e-7fb9-4286-a31d-af4627e73b3d
name: "K线看板展示最新均线值"
description: "在 K 线卡片顶部（标题下、画布上）展示当前周期、配置、标的最新一期各均线值，保留底部图例交互并适配窄屏。"
status: completed
---

# K线看板展示最新均线值

## 目标

- 在 `repos/etf` 的 K 线卡片顶部（标题下、画布上）展示当前周期、当前均线配置、当前标的最新一期的各条均线值；例：近十年季线 MA13、MA21。
- 数值取图表同一份均线序列的最新一期，不随悬停、缩放或图例显隐变化；缺数据时明确显示「数据不足」，不把空值显示为数字。
- 随周期、范围、均线配置、标的切换更新；窄屏换行不产生横向溢出。
- 保留画布下方图例交互；核实并回报原看板已有数据字段，不改动其口径。

## 范围与约束

- 仅改 `repos/etf` 的 K 线相关六个文件与本 Plan/自动生成索引；不改后端、接口、计算、估值与无关文件。
- 复用 `use-ma-series` / `chart-data` 的均线计算结果；虚拟均线保留完整序列供最新读数，图上仍用切片序列。
- 2026-12-22 用户验收顶部均线并放行上线；lead 授权在核对远端并 push 成功后部署现有服务器。仅 Git 写入与本地 Plan 记录由 etf-ma 负责，不操作服务器、不夹带其他改动。

## 进度记录

### 2026-12-22 开工与原看板核实

- 已建并绑定本 Plan，note 001 置 `in_progress`。
- 原看板已有数据：标题下显示标的名与代码；工具栏含标的、周期（日/周/月/季/年）、范围（近一年/近三年/近五年/近十年/全部）、均线文本、虚拟均线文本、重置、刷新；摘要四格为最新收盘、涨跌幅、成交额、数据范围（最早至最近缓存日）；K 线卡片右上为缓存状态与条数，画布绘制蜡烛、成交量、MA 实线与虚拟均线虚线，图例可点选隐藏/恢复，悬停 tooltip 显示该根日期、涨跌幅、开高低收、涨跌额、成交量、成交额、当时 MA 与虚拟均线；下方估值区含范围（1/3/5年、全部）与 PE/PB/PS/股息率四格读数（当前值、单位、历史分位、刻度条、整格可点选），以及所选指标分位折线（口径日期、悬停读数）。此前没有常驻的最新一期均线读数，均线值只在悬停时出现。
- 实现：新增 `chart/latest-ma-panel.tsx`；`use-ma-series.ts` 暴露完整 `virtualMaSource`，`virtualMa` 继续按 zoomWindow 切片；`kline-chart.tsx` 从 `maSourceSeries` 与 `virtualMaSource` 的末值生成读数。非有限值显示「数据不足」，非法/空虚拟均线不显示，未配置均线显示「未配置均线」；面板只渲染一份。

### 2026-12-22 初版审查与测试补强

- 独立 etf-review 首轮：无 Must fix；两条 Should fix（测试有效性）已修复：①近十年季线用例补可见仅 5 根（短于 MA13/21）仍等于完整季线末值的 rerender 断言；②`index.test.tsx` 加 `afterEach` 清理 localStorage，断言失败也不残留视图。
- 初版全量测试 24 文件 256 用例通过；build、typecheck、真实预览与窄屏检查通过。

### 2026-12-22 用户要求移至 K 线卡片顶部（最终形态）

- 用户截图红框要求：最新一期均线从图例下方移到 K 线卡片顶部，标题下、画布上，便于与上方最新收盘摘要比较；只保留一份，底部图例交互与计算不变。
- 最小改动：`latest-ma-panel.tsx` 改为 `border-b` 上边框分隔；`kline-chart.tsx` 外层去掉 `relative`，顺序改为 LatestMaPanel（一份）→ 内层 `relative`（仅 canvas + KlineTooltip）→ MaLegend。tooltip 坐标原点仍为画布左上，无写死面板高度；`kline-interactions.ts`、`use-ma-series.ts` 计算/切片逻辑、`MaLegend` 均未改。
- 位置/定位防回归：`kline-chart.test.tsx` 新增用例断言仅一个 panel、DOM 与几何顺序 panel→canvas→legend、多行读数（360px 宽六条 MA）时 tooltip 相对 pointer 的 top/left 偏移仍≈14px；`index.test.tsx` 在真实 MarketDashboard 断言 K 线卡片标题→panel→canvas 的文档顺序与几何。测试内注入 `.relative/.absolute` 并显式给画布尺寸模拟 Tailwind，afterEach 清理。
- 稳定性：测试事件用 `act` 包裹以等待 React 提交；全量连续 3 次独立运行均 24 files / 257 tests 全绿（8.20s、7.25s、7.89s）。
- etf-review 复审（落盘六文件版本）：无 Must fix / Should fix，明确可提交。

### 2026-12-22 最终验证证据

- 提交：`repos/etf` 本地 commit `c0f13bb feat(etf): K 线顶部展示最新一期均线值`，仅六个文件：`chart/latest-ma-panel.tsx`（新，54 行）、`chart/kline-chart.tsx`、`chart/use-ma-series.ts`、`chart/kline-chart.test.tsx`、`chart/use-ma-series.test.tsx`、`index.test.tsx`；提交后工作区干净，分支 main ahead 1，未 push。
- 门禁：`test` 24 文件 257 用例通过（连续 3 次）；`test:coverage` 通过阈值（257 用例）；`test:e2e` 既有 7 组 Playwright 旅程全通过（41s 左右）；client/server/e2e `tsc --noEmit` exit 0；`ETF_BASE=/etf/ pnpm --filter @kxh4892636/etf run build` exit 0（dist 含 index-DYjVzl6n.js）。
- 本地预览：`http://localhost:5199/etf/`，构建带 `ETF_BASE=/etf/`，服务 PORT=5199、BASE_PATH=/etf，同源静态与 API；预览后台 job `pwsh-fcc86a9aed3a45be` 保持运行。数据用真实本地库副本 `.temp/etf-preview/etf.sqlite`，副本首查经真实上游刷新至 2026-12-21（红利低波100 日线 5094 条，2005-12-30 至 2026-12-21），原库 `repos/etf/data/etf.sqlite` 未被改写。
- 真实读数：标的 红利低波100 930955.CSI；季 / 近十年 / 均线 `13 21`；面板显示「最新一期均线 截至 2026-12-21」、MA13 11,403.08、MA21 10,953.68。etf-data 用独立 Python + Decimal 从同源副本复算：85 个自然季度样本，未完结 2026Q4 含 2026-12-21 季收盘 11904.4465，MA13=11403.08436…、MA21=10953.67638…，取两位与预览完全一致。原库未刷新口径（截至 2026-11-30，含未完结季）为 MA13 11385.31、MA21 10942.67；仅已完结至 2026-09-30 为 11324.35、10852.46（etf-data 独立复算，仅作口径区别，不用于预览）。
- 真实浏览器核验（browser-skill，Chrome 159 / extension 0.6.0，独立后台标签 258843236 新建后仅在验证末尾切为活跃；未触碰用户主窗口标签）：重建后新标签初值来自该标签独立存储的默认视图，确认互不覆盖后在验证标签内设为 季/近十年/13 21；证据截图 `.temp/etf-preview/etf-top-quarter-ma13-21.png`（同时覆盖最新收盘等摘要、K 线标题、顶部均线面板与画布）、`.temp/etf-preview/etf-top-hover.png`（悬停 tooltip）、`.temp/etf-preview/etf-top-mobile-390-quarter-ma13-21.png`（窄屏）。
- 顶部位置与 tooltip 实测：桌面滚动后 panel top=250、bottom=309，canvas top=309、left=50、width=1151、height=440；悬停 tooltip 相对 canvas 左上偏移 top=190（画布内 y≈220 时触底上限 190，原逻辑）、left=589（pointer x≈575.5 +14），未盖到顶部读数；悬停旧季（2022-01-04 至 2022-03-31）tooltip 显示 MA13 9,211.13 / MA21 9,184.26，面板仍固定 MA13 11,403.08 / MA21 10,953.68。
- 窄屏实测：browser-skill emulate 390×844 mobile touch（仅验证标签，完后 --off 恢复桌面）：innerWidth=390，htmlScrollWidth=390，bodyScrollWidth=390，无横向溢出；panel top=750、bottom=809、canvas top=809、left=42、right=348、宽306，读数两项同排且均在视口内。旧版曾用独立 headless Chromium 对同源数据核验 390px 六条 MA 换行三行（panel 高111、scrollWidth390）并留 `.temp/etf-preview/verification.json`；移动位置未改 flex-wrap。
- 最终预览状态：验证标签已恢复桌面并保留 季/近十年/13 21（localStorage period=quarter、range=10y、maText=13 21，仅该标签自己的存储）；原始 Agent Window 标签未关闭未改其配置，其页面仍是旧构建，需刷新才显示新位置；用户主窗口自己的预览标签未触碰、其本地配置未被覆盖。

### 上线状态（待用户确认）

- （历史）此前仅完成本地提交与本地预览，未 push、未部署、未对现有服务器做任何操作。

### 2026-12-22 用户验收放行与发布授权

- 用户已验收顶部均线；lead 授权本地 commit/push，push 成功后部署现有服务器 `http://123.57.92.26/etf/`。
- 当前重新置 `in_progress`：核对 repos/etf 状态、c0f13bb 范围与审查门禁；fetch/pull 同步 origin main，复核合入差异并补跑必要门禁；push 到已核实 origin main 后核验远端 SHA，立即通知 etf-release、etf-live 与 lead 交接部署。
- etf-ma 只负责 Git 写入与本 Plan 记录，不操作服务器；待 etf-live 回传上线验证结果后补充证据并收尾。

### 2026-12-22 推送完成与部署交接

- 发布前核对：fetch 后 local main `c0f13bb` 相对 origin/main `c4aa8ed` ahead1/behind0，无远端独有提交；`git pull --ff-only origin main` 返回 Already up to date；无 stash/未暂存改动，diff --check exit0；c0f13bb 仅六个 ETF 文件（429 插入/30 删除）。
- 合入后门禁：`pnpm --filter @kxh4892636/etf run test` 24 files / 257 tests 全过（12.09s，exit0）；`tsc -p tsconfig.json --noEmit` 与 `tsc -p tsconfig.server.json --noEmit` exit0。此提交此前已过 coverage、E2E 7/7、client/server/e2e tsc、ETF_BASE=/etf/ build 与真实浏览器顶部/悬停/窄屏核验；本次远端无新增，未改代码。
- 推送：`git push origin main` exit0，`c4aa8ed..c0f13bb main -> main`；`git ls-remote origin refs/heads/main` 返回 `c0f13bbeed5a8de4a30fe989b6be1a0f95193967`，与本地 HEAD 及更新后的 origin/main 相同；`status` 为 `## main...origin/main`、工作区干净，无强推。
- 交接：已向 etf-release、etf-live、lead 发送远端完整 SHA、本地状态、部署授权与验收口径（线上数据截至日可能不同于本地副本，读数以线上最新交易日重算为准）；etf-ma 不操作服务器。
- 待办：等 etf-live 回传部署与线上实机验证证据后写入本 Plan，note 001 再置 completed。

### 2026-12-22 上线与线上验收完成

- **发布**：etf-release 在独立回读远端 SHA=c0f13bb=本地 HEAD、工作区干净后，以 `ETF_BASE=/etf/ pnpm build`（exit0，仅 antd/rolldown 基线警告）产出 `index-DYjVzl6n.js`/`index-CQVqmfXt.css`/`rolldown-runtime-CbXtAM7H.js`/`home-BNBNVWlB.js`；部署包 SHA256 `8d7184364ab93037e9f5d88b37f86888b0a5ab4ccdb14eea8e145f783abf5423`。备份 `/root/backup/etf-release-c0f13bb-20261222-2330`（含旧 dist、在线 DB 备份 integrity ok），旧 dist 另留 `dist.prev-c0f13bb-20261222-2330`；仅原子换入 dist，manifests/migrations/.env/nginx/systemd 未改，Node v22.23.5/pnpm 11.22.0（PATH=/opt/node22/bin，无需 PNPM_HOME）。服务 23:25:11 CST 起新进程 etf active running（MainPID 459889，NRestarts=0，MemoryCurrent≈31.4MB），music、etf-backup.timer active，仅回环监听；主库 inode 未替换，WAL 正常 checkpoint，发布前后逐表全行 SHA256 一致（daily_bars 18429、security_valuation 21316、securities 5、trading_calendar 11204、__drizzle_migrations 3），integrity ok。
- **公开面自查与 etf-observe 独立核对 PASS**：/etf/ 200、/etf 301→/etf/、/etf/favicon.svg 200 image/svg+xml、/etf/home 200、/etf/api/securities 200（5 证券顺序与 latestCachedTradeDate=2026-12-21）、/etf/.env 404、/etf/data/etf.sqlite 404、/music/ 200；公开 index 引用新 index-DYjVzl6n.js，脚本/样式/home/favicon 公网 SHA256 与本地及服务器逐字节一致，home JS 含最新一期均线/数据不足/未配置均线/截至标记。不存在的静态路径按既有 SPA fallback 回 200 index.html（无真实 JSON/SQLite/旧 JS），为发布前基线、不改代码。
- **线上数据 PASS**：daily-bars 930955.CSI 200，5094 根 2005-12-30..2026-12-21，meta.cacheStatus=cache、refreshed=false（无 meta.cached），末根收盘 11904.4465；etf-observe 独立从公开 API 按自然季末收盘、未完结 2026Q4（10-08..12-21，53 日）共 85 季复算 MA13=11403.08436153846→11,403.08、MA21=10953.67638095238→10,953.68，与预览/线上 UI 一致；近十年不截断完整序列末值。估值四指标各 2325 点最新 2026-12-21（PE 9.7732、PB 0.863、PS 0.9627、DIV 0.048118）。上游匿名 qfq 已有 12-22 收盘 11947.8340，但 API 契约 completed=上海昨日，线上截到 12-21 属预期。
- **etf-live 浏览器实机验收 PASS**：独立 Agent 窗口首次读旧缓存 index-Cd-I8TFN.js，硬刷新后加载新 index-DYjVzl6n.js/index-CQ…css/rolldown-runtime/home；保留偏好 day/1y/13 21 时面板截至 2026-12-21、MA13 11,935.99、MA21 11,854.12，摘要最新收盘 11,904.4465、-0.39%、368.52亿、2005-12-30 至 2026-12-21。点击 红利低波100→季→近十年 并保持 MA13/21：唯一顶部面板显示截至 2026-12-21、MA13 11,403.08、MA21 10,953.68；摘要不变，cache·5094条，无12-22。布局实测标题 bottom 473.07 < 面板 top513..bottom572 == canvas top572..bottom1012 < 图例 top1012..bottom1061，均在 K 线卡内且 panel/canvas 各1。悬停历史季 2022-01-04 至 2022-03-31：tooltip MA13 9,211.13/MA21 9,184.26，顶部仍 11,403.08/10,953.68；点图例 MA13 蓝像素 4502→0、橙 4652→4669、面板不动，恢复蓝4046/橙4172、面板仍不动。390×844：innerWidth=390、documentElement/body scrollWidth=390、scrollX=0、越界元素0，唯一面板读数不变无横滚；清 emulation 并真实点击恢复偏好，localStorage 原文与部署前逐字符相同，session/daemon 已清理。
- **证据与提示**：etf-live 截图在 `C:/Users/kxh/kxh-awesome/projects/kxh-kit/.temp/etf-live/`（target-quarter-10y-ma13-21.png、target-fullpage.png、hover-history.png、legend-ma13-hidden.png、mobile-390-fullpage.png、restored-original-view.png、after-deploy-initial.png、before-deploy.png）。旧标签/缓存可能继续显示旧 UI，需硬刷新或 cache bypass；390px 下原图表轴标签偏拥挤但无横向溢出，为既有基线不阻断验收。
- **收尾**：note 001 与 Plan 置 completed；本地 repos/etf main 与 origin/main 均为 c0f13bb 且工作区干净；线上地址 http://123.57.92.26/etf/ 已验收通过。
## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
