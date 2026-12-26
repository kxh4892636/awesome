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
3. 路径一致但历史回合重新出现时，核对游标版本、Plan UUID 和会话 ID。游标缺失或版本不匹配会从头扫描。Plan 移动或改名时应保持 `spec.md` 的 `id` 不变。

## 相关

- [dream 游标](../CONTEXT.md) — 核对游标版本、turn 上界和推进条件。
- [008-dream输入扫描改为脚本](../../../plans/reference/2026-11-13-dsh与pi对齐/008-dream输入扫描改为脚本.md) — 追溯旧版路径报错的背景。
