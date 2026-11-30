---
name: "004-Plan身份与关闭裁定"
description: "分离稳定交付身份、进度、关闭结果和派生视图，避免路径猜测及完成等同验收。"
status: blocked
reason: "身份绑定与路径缺陷已最终独立通过并安装，等待用户验收"
related_noted: []
next_step: "保持已安装0.5.91，待当前宿主进程生效与用户验收"
metadata:
  nanoFlow:
    id: "481afe41-0e9f-4c79-9ae6-a160f9542af5"
---

# 004-Plan身份与关闭裁定

## 交付

稳定工作区与交付身份、绑定版本、关闭结果，分别定义事实权威与视图；允许只读研究无 Plan。

## 验收

工具 cwd 漂移不换工作区；返工回原交付；接受现状不被报告为验证通过；受共享规则限制的生命周期变更明确列出。

## 最终独立审查返工：日志排除初始化越界

原memory-review独立全根498/498 exit0，但新增两项真实FS隔离负例均失败exit1，发现log-exclude.ts继承GIT_*、仅检查exclude叶子而跟随.git/info祖先symlink，且append后才检查Plan/probe归属。污染Git环境时其他fixture仓exclude已从209增至234字节后才抛出；symlink祖先用例还错误返回consumable:true。主会话与集成者均已读取实现确认，真实仓未被复现操作。原始脚本保留于[独立边界复现](../../../../../../repos/dsh-toolkit/.temp/memory-final-review-qpphfvgz/boundaries.test.ts)，复现报告不是修复通过。

同交付返工并入本004，task-7原唯一集成者获明确窄修log-exclude.ts及同级测试，其他源码/tests/0.5.91版本/lock冻结。采用清除继承GIT_*语义：合法target/Plan可安全写目标，other exclude字节必须不变；非法/越界Plan及symlink祖先拒绝且零写。Git根、本仓metadata、全路径祖先realpath/非symlink和Plan/probe前置验证均在首次mkdir/append前；保留原pattern、幂等、tracked拒绝与非Git行为，不放宽dirty/staged、不增加ignore或扩大仓外写域。helper零越界写不外推create/bind全事务原子。reviewer暂停该文件执行验证到新冻结，保留旧两负例原始结果；修后全链与新manifest/hash交原task-11独立复验，关闭前不commit/pack/install。

## 最终独立审查返工：身份文档叶子路径

原reviewer在未读/执行活动log-exclude的稳定模块隔离检查中发现第二项Must-fix：planning/identity.ts的同步/异步Plan身份读取直接读spec，notes.ts直接读spec及编号note，plan-log.ts只验证Plan目录。相同UUID的根外spec叶子软链仍被resolvePlanDirectory接受；编号note根外软链仍被buildNotesSnapshot读取并返回。独立两例0pass/2fail、exit1已收齐，合成root/other树已按afterEach清理，无真实轨迹、绑定或仓写。主会话已读取实际实现、独有[身份叶子复现](../../../../../../repos/dsh-toolkit/.temp/memory-final-review-qpphfvgz/identity-leaves.test.ts)及[已收结果摘要](../../../../../../repos/dsh-toolkit/.temp/memory-final-review-qpphfvgz/reported-results.json)确认；摘要明确不是完整原始日志，不重复运行旧job。真实面板notesOf与上下文contributionOf共用上述读取路径，UUID一致不能替代来源校验。

同交付并入本004及007，task-7 revision10扩展原asset-integration唯一写链至planning/identity.ts、notes.ts、plan-log.ts及同级三test，另允许src/index.test.ts补实际notesOf拒绝/零写回归；不改src/index.ts、assembly/plugin.ts及其他冻结生产模块，原log-exclude.ts/test授权有效。读取前复用既有guard验证完整祖先及leaf根内realpath、非symlink、regular file，sync/async身份与面板保持零写；不复制身份协议、猜root、初始化/迁移或放宽损坏/配置冲突拒绝。补同UUID spec及编号note根外/根内软链、非regular leaf、正规正例及固定binding无cwd/无关cwd，断言两边内容、workspace identity、binding字节及可验证元数据无写；不宣称阻断所有并发替换或跨流程事务原子。若需白名单外修改须先报lead。

原reviewer继续暂停上述活动模块及依赖验证，task-11保持in_progress。集成者最新报告log-exclude同级20/20 exit0；static exit0但两warning来自reviewer独有boundaries复现脚本未用resolve/beforeEach，主会话已读导入并仅唤醒原reviewer清理这两个导入，保留用例/断言/旧失败摘要，不恢复模块验证、不改生产静态规则或ignore。identity/notes仅复用assertWritablePathSync新增只读regular leaf guard，同步/异步身份与面板读前共用，plan-log无需生产修改；最新专项已收：4文件86/86（identity12、notes19、plan-log25、index30）exit0，覆盖spec/note根内根外同身份软链、目录leaf及ancestor alias拒绝，正常正例和no/无关cwd保留；两侧bytes/inode/mtime/ctime无写。原reviewer已仅删除独有脚本两个未用导入并通知集成者，未改用例/断言/旧摘要、未执行验证，不作为finding关闭。专项全绿不等于finding关闭。两项修复统一全根src/scripts、static零warning、限定fmt、build、两verify与diff-check，收齐job及新manifest/hash后明确停写交原reviewer独立复验和实际bundle审查；0.5.91/lock不变，旧release修前报告不覆盖，两项未独立关闭且最终review未通过不commit/pack/install。

## 新冻结独立复验

两项窄修及验收夹具修正的[最终报告](../../../../../../.temp/dsh-integration-freeze-gS1cLV/boundary-closed-freeze-report.md)已保存，七阶段报告536/536、145static零warning、92fmt/build/两verify/diff均exit0。原集成者两次异常退出、无closing，恢复确认失败且原因尚不明；不重复重启或改源码。主会话已只读逐项核对358source/233dist/5excluded字节hash全匹配、验收前source snapshot一致、bundleHash=6cae3769ba9219b0838c0ddedc5ed62115fa77451d922a54b659d31a516d174f，7stage/92fmt解析通过；Git完整候选102正式变更+5审查证据、HEAD匹配、staged为空，无新增遗漏。最初产物核对多拼dist前缀的读取错误已按manifest仓相对路径修正，未改文件，不是产物缺失。

原task-11/memory-review已恢复新冻结独立复验；其逐字节核对358source/233dist/5修前excluded、cordis、102变更HEAD beforeHash及受保护配置均报告通过。修后独有[专项日志](../../../../../../repos/dsh-toolkit/.temp/memory-boundary-post-1whGTqVr/post-specialist-corrected.log)已由主会话读取：6文件149/149（原5文件108+独有41）通过，reviewer报告exit0。矩阵包含污染Git合法target安全成功/other不变、非法Plan/nested/.git文件双仓零写、内外祖先/leaf软链、同步异步身份及nonregular含FIFO、source与实际bundle notesOf、bundle contribution共用guard及正常fixed-root。首轮144/149、5失败均已定位独有fixture前提或输出字段错误，raw初轮日志保留；修正只在独有fixture，未改生产或降低安全断言。原reviewer最终[检查点](../../../../../../repos/dsh-toolkit/.temp/memory-boundary-post-1whGTqVr/review-checkpoint.json)与closing已收：本004两项分别独立关闭，实际bundle6/6、独立全根536/536、两verify exit0，358source/233dist及manifest前后hash一致，5个新job/cleanup均收齐。整体仍暂不通过，新增producer raw软链越界写并入[006](006-证据消费与记忆提交.md)/[007](007-集成审查与插件验收.md)，不是本两项复验失败；本004及版本/lock维持冻结，等待新全链和最终独立审查与用户验收，不标整体完成、不commit/pack/install。

## 协议检查点

metadata.nanoFlow.id UUID；workspace身份文件为 .agents/nano-flow/workspace.json {v:1,id:UUID}，仅显式create/bind且mutation授权允许才初始化。读取、scan、面板绝不自动写；已有损坏/漂移拒绝，不当空重建。绑定v2保存workspaceId/workspaceRoot固定realpath、planId/planPath、boundAt；默认表为 $DSH_HOME/toolkit/nano-flow-plan-bindings.v2.json，旧表不读取/迁移。显式create/bind初始化时，还为Git本地info/exclude追加 **/plans/**/log.v2.jsonl；根.gitignore不改，read/scan不写，已跟踪raw日志不自动untrack。历史无身份不自动迁移。主会话仅给本次新Plan及8条新note补身份，不改其他历史文档。生命周期目录保持唯一权威，不新增迁移工具。

原runtime分支26/26及21文件lint/typeCheck、diff通过，task-4完成仅为分支证据。最终集成发现src/index.ts notesOf在读绑定前要求config.workspace/header.cwd可用；有效v2绑定但header cwd缺失时提前null，与固定root的面板契约冲突，主会话已读取实现确认。同交付返工并入本004，由task-7唯一集成写者修复，不重启并发task-4。面板读取有效绑定root不依赖header cwd，仍须拒绝显式配置冲突、损坏绑定、工作区/Plan身份与路径漂移；无绑定不猜根，读取不初始化或写入。集成者最新报告notesOf实修仅去掉resolveWorkspace import/前置依赖，live session检查及严格binding/工作区与Plan身份realpath/config冲突逻辑保留。入口由16增24项：无cwd/无关cwd两正例、无绑定零写一例、config/workspaceId/planId/symlink/badtable五反例；入口24/24、联合identity/plan-log55/55、140文件static零警告exit0，仍为实施证据。最终全套及正式产物须重跑，冻结后独立复核，未关闭前不以此前475全绿或专项通过宣称完成。

