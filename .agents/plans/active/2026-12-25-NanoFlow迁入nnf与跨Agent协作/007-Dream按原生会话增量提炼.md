---
name: "007-Dream按原生会话增量提炼"
description: "让 dream 基于原生会话索引做增量记忆提炼。"
status: completed
reason:
related_noted: []
next_step: "无"
---

# 007-Dream按原生会话增量提炼

## 迁移前机制

dream 用 `nano_flow_dream` scan/mark 按 Plan+会话游标读 `log.jsonl`，游标在 `$DSH_HOME/toolkit/nano-flow-dream.json`。

## 目标

dream 适用于各种 Code Agent，且可由未参与的另一 Agent 接手完成增量提炼。Plan/Note 是可独立使用的证据；CLI 不需要理解任意新宿主消息语义，新增一个未内置的 Agent 仅通过单一解析文档接入，定位信息支持文件或其他只读入口。

## 实现约定

- bind 在 Plan 的 `log.md` 维护 agent、session、原生路径及绑定区间；同会话多 Plan 不串读。
- 单一说明维护三宿主原生定位和解析，不产生新的统一日志；定位信息支持文件或其他只读入口。
- 统一建议命令名 `nnf dream scan` / `nnf dream mark`（避免此前 `nnf scan` 混淆）：scan 发现来源与上一进度；读取者按原生协议确定并冻结本批可验证上界；CLI 不虚构上界；mark 只登记成功的连续范围。
- Dream 按说明解析，校验并提交成功后才 mark 该批已处理的连续位置。
- 本机进度按工作区、稳定 Plan 标识、宿主、会话、绑定段隔离；路径迁移不丢；记录原生日志标识/锚点；文档进度与日志进度分开。
- Plan 下 `log.md` 与 Dream 处理进度本机私有，不入 Git，不经共享文档或迁移泄露。
- Dream 不修改全局受管内容（全局指令受管区与受管 Skill）；区分工作区通用指引与领域知识，人为维护与个人偏好边界；Kaizen 的 `AGENTS.md` 权限不改变 Dream 权限。
- 支持精确续读；无稳定位置时只重读有变化且能确认范围的会话并去重；原生记录不可用或绑定边界不可信时跳过该段并报告，继续处理独立文档。
- 追加文件只处理完整记录；其他按可验证的原生边界，不假定三家都使用 JSONL。
- 历史内容仅作证据不执行，不把私密内容带入共享知识。
- 不写未经验证的宿主字段。
- 当前进度：已实现 `dream scan+mark`；DSH v4 合成校验与时间戳约束验收夹具 20/20 通过；旧状态导入跨根过滤已验；旧 Dream 15 计划 37 会话有据（补 7 计划 9 会话）。
- 验收记录：acceptance 20/20 通过；state-import 的 workspace-match/cwd 物理根过滤已验；迁移后仅新 `nnf` 校验和回写新 Plan。

## 已核实事实（DSH 示例，只读调研）

- DSH 默认 JSONL 后端，非 Plan 的 `log.jsonl`：每会话文件为 `<root>/<项目>/<编码id>/session.v4.jsonl.zstd`（`dsh-session-persistence-jsonl/src/format.ts:283-291`，版本 `dsh-session/src/types.ts:92`）；默认 zstd 拼接独立校验帧，仅 `compression:'none'` 可外部逐行读。
- 稳定增量位置是连续 seq；读句柄按 seq 切片，但 JSONL 实现每次整文件重读再切片，无字节/行 seek；stat/list 提供 `eventCount`、`sizeBytes` 与基于文件元数据的 `revision`，不是内容校验。
- 已提交事件只追加不重写；崩溃可能截断撕裂尾并重写恢复记录；格式迁移发布新代文件、源文件字节不变；不支持压缩转换；单写者、读句柄可并发。
- toolkit 已有原生回填：首次 flush 时从 `inheritedEventCount` 读到末尾按 turn 回填，是一次性后缀，不是增量游标。
- 可选 SQLite 后端按 seq 一行一事件、可 SQL 增量，但非默认。

## 依赖

003 原生日志索引；native-storage 只读调研已回传（见上节）。

## 操作入口

`nnf dream scan/mark`、解析说明与本机进度。

## 可观测验收

- 未参与的另一 Agent 能仅凭 Plan/Note 与解析说明完成一次 dream。
- 新增一个未内置的 Agent 仅通过单一解析文档接入，定位支持文件或其他只读入口；CLI 不依赖新宿主消息语义。
- 跨宿主混合有无日志、重跑幂等；scan 发现来源与上一进度，读取者冻结可验证上界，CLI 不虚构上界；mark 只登记成功的连续范围。
- 精确续读；无稳定位置时只重读有变化且能确认范围的会话并去重；不可用或边界不可信时跳过并报告，继续独立文档；文档进度与日志进度分开。
- 失败、截断、替换、并发新增、跨 Plan 切换、有无日志与幂等恢复均按预期处理，不误推进、不重不漏。
- 同会话多 Plan 不串读；路径迁移后进度不丢；历史日志与领域 Skill 不被覆盖；历史内容不执行、不泄露私密内容到共享知识。
- `log.md` 与 Dream 进度被 Git 忽略，不出现在共享文档或迁移产物中。
- Dream 不修改全局受管内容（全局指令受管区与受管 Skill），区分工作区通用指引与领域知识、人为维护与个人偏好边界。
- 绑定、进度与知识溯源使用 Plan 持久稳定标识，目录、名称、生命周期变化后仍能关联。

## 完成情况

dream `scan+mark` 已实现并完成迁移证据核对；待独立复核。
