---
name: '001-发布dsh-toolkit并真机验收'
description: '将已审dsh-toolkit改动提交、打包并安装到当前实际profile，分别验证源码、包、磁盘与宿主进程生效。'
---

# 发布 dsh-toolkit 并真机验收

修改插件后需要本机生效时，按一个交付循环执行；只要求commit的任务不自动安装或重启。

## 1. 确认边界与版本

确认当前宿主真实CLI、进程与profile，不能凭操作系统或历史默认猜desktop/web。桌面CLI与PATH上的npx CLI发现根不同；当前运行profile以实际进程为准。保存原安装版本、file tgz路径/字节/hash及profile package、lock、配置备份，旧包在交付完成前不删除。

完成条件：目标唯一、修改和安装获明确授权、旧包可恢复；未获重启授权不终止当前会话或启动替代GUI。

## 2. 审查、验证与提交

在子仓执行，容器status不反映子仓。先读真实脚本配置、最终diff和新增文件，核对身份、写域、调用者及故障回归；所有Must-fix关闭后才提交。

- 全根回归：`pnpm exec vp test src scripts`，不能只跑默认src漏掉scripts新增测试。
- 类型与lint使用现有type-aware/type-check配置。审查临时脚本不提交时，可明确完整正式source范围 `pnpm exec vp lint --type-aware --type-check src scripts vite.config.ts`；保留全root诊断及scope差异，不修改规则或ignore遮蔽失败。既有vendor压缩资源未被工具选择时单列原hash与分发验收，不虚称所有文件均lint。
- 格式只处理本次明确变更与新增，第三方原文/pin/许可不动。全部命令与退出码、实际源码/产物hash及未验边界落工作note。
- 审查后按精确改动清单stage并核staged内容/身份，不git add -A夹带tmp、日志、产物或他人改动；正常commit不绕hooks。版本沿仓库现有patch惯例更新，manifest变化也须验收。

完成条件：测试及正式source静态/格式通过、独立审查覆盖最终版本、提交只有获准源码改动。

## 3. 打包并验证真实制品

在dsh-toolkit执行 `pnpm pack`；prepack必须重新跑build，不能只靠prepublishOnly或旧dist。库编译的vp pack不等于已经制作tgz。

核包内manifest name/version/main/exports/dsh声明、README/cordis配置、完整dist集合及每项字节/hash、技能provider和所有相对import/reference路径。程序化验收只能用独立自建Git fixture、合成证据和隔离HOME/XDG/DSH_HOME及Git变量/空template/hooks；验证目标根、元数据和index都在fixture，不让临时工作区探到真实父仓。fixture内commit只用于验证正式bundle与真实checker，不能运行真实dream技能或读取/消费真实轨迹。记录原始命令/exit并清理自有fixture；程序化通过不等于实际模型/GUI已验。

完成条件：包内版本与已审提交一致，prepack没有改变已审源码/lock，实际产物与验收hash一致；tarball路径保留供profile file依赖使用。

## 4. 官方CLI安装并核磁盘

使用已确认当前宿主的CLI，示例：

```sh
dsh plugin --profile web add <absolute-packed-tgz>
```

desktop需使用桌面程序实际CLI，不盲装两个profile。先确保旧file依赖的tgz仍存在；直接add可成功更新时不先remove。确需remove/add须先核当前CLI能力、备份和回退步骤，失败如实诊断并通过已知旧包官方路径恢复，不手改node_modules。

安装后核官方plugin list、磁盘manifest/version、全部dist bytes/hash、配置与provider/技能目录；peer诊断与宿主实际SDK加载路径分开核对，不盲增profile依赖或隐瞒warning。保存旧包与备份，不能把CLI exit0当所有加载检查都成功。

完成条件：安装目标准确、磁盘制品和已验包一致、安装/诊断结果及回退状态完整记录。

## 5. 核进程生效与验收

bundle与提示词作用域可能在宿主启动/预设挂载时缓存。磁盘版本、动态skill可读、已有进程已加载模块是不同证据；不因刷新页面或新文件出现就宣称全链生效。需要重启时明确报告待重启，获授权后再执行；无dev watcher时不承诺client自动更新，也不启动替代服务器冒充当前GUI更新。

Nano Flow重点：create/check/bind/dream 四工具仍以PTC呈现；check 一次调用即修复并重建索引（没有 apply 开关）；技能目录有 writing-for-agents/compress-notes，没有 to-skill/AP/AD；dream 用 scan/mark 的 v2 游标（`$DSH_HOME/toolkit/nano-flow-dream.json`）；绑定表是 `nano-flow-plan-bindings.json`，轨迹是 Plan 目录下的 `log.jsonl`。验证使用隔离fixture，不能为验收自动迁移历史Plan或消费真实轨迹。

按改动范围核对运行态。

- 随包技能更新后，核实新进程监听原端口、使用目标 profile。在已登录会话只读请求 `POST /api/skills/list`，核对唯一注册名、入口路径与技能文件哈希。`code-spec`、`compress-notes`、`dream`、`kxh-flow`、`kaizen`、`learning`、`pretty-doc` 应为 `modelInvocable=true`，仅手动调用的 `in-your-own-words`、`ponytail-audit`、`reframe`、`sharpen`、`show-me` 应为 `modelInvocable=false`。两组均须 `userInvocable=true`。注册通过后另记是否实测模型生成（002-试写验收与本地安装）。
- 子代理压缩阈值在预设注册时读取。若设置文件晚于进程启动，面板、GET 与磁盘三方一致仍无法证明该进程采用了新值。记录保存和重启顺序，区分设置回读、注册参数和实际触发（004-面板配置子代理压缩阈值）。

完成条件：各层证据分开、未验模型/GUI/skill及重启需求不隐瞒；用户验收后才关闭note，不自动迁reference。

## 相关

- [002-PATH上的dsh不能装desktop插件](../../questions/002-PATH上的dsh不能装desktop插件.md) — CLI发现根决定可操作profile。
- [004-插件被判定incompatible](../../questions/004-插件被判定incompatible.md) — 安装前核宿主与包的版本声明。
- [001-desktop-dump-config报错](../../questions/001-desktop-dump-config报错.md) — 占用状态不明时不贸然重启。
- [011-预设挂PTC执行器](../../adr/011-预设挂PTC执行器.md) — 工具形态依赖宿主运行时，不靠提示词保证。
- [015-Windows上单测假红的两处平台假设](../../questions/015-Windows上单测假红的两处平台假设.md) — 路径断言应使用平台API。
