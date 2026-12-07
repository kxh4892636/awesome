---
name: 2026-12-07-dsh-toolkit代码清理
description: 清理 repos/dsh-toolkit/src 历次迭代残留，修复调研发现的隐性缺陷，收敛重复实现并达到 code-spec 规范。
status: in_progress
---

# 2026-12-07-dsh-toolkit代码清理

## 目标

对 `repos/dsh-toolkit/src`（及关联打包配置、测试与 README）做一次系统性代码清理：

1. 清除历次迭代遗留的死代码、死样式、死模板、死导出与过时注释；
2. 修复调研中发现的显性 Bug 与跨平台/并发隐患；
3. 收敛跨模块重复实现（契约键表、原子文件 IO、串行队列、路径与格式化辅助）；
4. 对照 `code-spec` 规范修复目录文件数超标（`src/client/`）、文件超 610 行、组件 Props 超 8 个与函数超 89 行问题；
5. 经 `/ponytail-review` 全量审查并修复后通过 `vp check` / `vp test` / `vp run build` 验收并提交。

## 边界与决策

- **不同步 `pi-toolkit`**：用户已明确指示无需维护 `pi-toolkit`（后续将统一删除），因此 `documents/lib/*` 可直接清理与重构。
- **收口公共导出与软链策略**：移除 `package.json` 悬空 `./src/*` 与 `src/index.ts` 早期 `dsh-nested-skill` 遗留导出；`nested-skill` watcher 统一关闭 `followSymlinks` 对齐防环策略。
- **保留红线**：不破坏单入口三分流与 `compaction-bridge.ts`、轮转异步与跳过压缩守卫（ADR 015）、`ELECTRON_RUN_AS_NODE`、`dist/nano-flow/*` 发布布局（ADR 012）、`peerDependencies` / `wrap-client.mjs` / `neverBundle`、`NotesTooltip` 整行锚点与惰性错误边界、`templates/guide.md` 0 字节空文件、`plan-log-service.ts` 目录缺失不重建（ADR 009）。

## 交付拆分

- Note 001：基础契约、入口、`host/` 与 `nested-skill/` 清理（为后续 Note 暴露统一契约常量）
- Note 002：`client/` 死代码清理、Bug 修复与目录/组件重构
- Note 003：`nano-flow` 核心子模块（`assembly/`、`session/`、`planning/`、`skills.ts`）清理与大函数拆分
- Note 004：`documents/` 与 `dream/` 缺陷修复、去重与超限拆分
- Note 005：`ponytail-review` 审查修复、全量验收与提交
- Note 006：工作区彻底清理已废弃的 `pi-toolkit` 与 `pi` 域相关所有内容
- Note 007：将上游 `cathrynlavery/diagram-design` 的 `skills/diagram-design` 添加到 `dsh-toolkit` 随包 skill
- Note 008：提交 `pretty-doc` 改动、升版 `0.5.100` 并按发布工作流打包安装到 `web` profile

## 追踪 Note

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
| [008-提交pretty-doc并打包安装0.5.100到web-profile](008-提交pretty-doc并打包安装0.5.100到web-profile.md) | 按发布工作流提交 pretty-doc 改动与版本升级，执行 pnpm pack 与 dsh plugin --profile web add 安装并核验磁盘制品。 | blocked | 0.5.100 已打包安装到 web profile 且磁盘制品与 tarball hash 一致，待用户重启 dsh web 进程并完成真机验收后关闭。 | 待用户重启 dsh web --no-open 进程并在真机 Web GUI 验证 0.5.100 客户端与技能加载后关闭本 note | 005-ponytail审查全量验收与提交, 007-新增随包diagram-design技能 |
