---
name: '011-dream找不到游标路径'
description: 'dream 报找不到游标或重复读到已处理回合时，核对扫描与推进是否指向同一份游标。'
---

# 011-dream找不到游标路径

使用 `nano_flow_dream({ action: "scan" })` 核对当前宿主实际读取的游标。

先看 `scan` 报告开头的「工作区」和「游标」。默认位置为 `$DSH_HOME/toolkit/nano-flow-dream.json`。宿主未设置 `DSH_HOME` 时回落到 `~/.dsh` 下的同一相对路径。

> 纠正（2026-12-24，004-同步工作区并安装合并版、本轮 scan）：`defaultStatePath()` 调用宿主的 `resolveDshHome()`。本轮未传 `statePath` 也返回了正确路径。仅凭 PTC 程序里的环境变量为空，无法判定工具缺少路径。

## 排查

1. 对照运行宿主的用户目录和配置，确认报告指向预期文件。若 `scan` 报错，停止本次维护并报告错误。
2. 若需要指定其他位置，在重新执行时给 `scan` 和 `mark` 传入相同的绝对 `statePath`。校验和提交成功后才能执行 `mark`。
3. 路径一致但进度异常时，核对游标版本、Plan UUID 和会话。迁移保留 UUID。`scan` 还会取本机迁移记录中较大的进度，旧路径只认 v2 会话记录声明的路径。

> 纠正（2026-12-29，`dream/scan.ts` 的 `readState` 与 `includeMigratedTurns`）：游标缺失、JSON 无法解析或版本不符时，扫描从空表开始并合并迁移进度。`mark` 可新建缺失的文件，遇到损坏或不兼容的已有游标会拒绝覆盖。

## 相关

- [dream 游标](../CONTEXT.md) — 核对游标版本、turn 上界和推进条件。
- [008-dream输入扫描改为脚本](../../../plans/reference/2026-11-13-dsh与pi对齐/008-dream输入扫描改为脚本.md) — 追溯旧版路径报错的背景。
- [扫描遗漏](012-dream扫描提示跳过的记录.md) — 进度未推进却漏报时核对扫描提示。
