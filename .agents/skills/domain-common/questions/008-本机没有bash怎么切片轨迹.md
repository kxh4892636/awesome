---
name: '008-本机没有bash怎么切片轨迹'
description: '在 PowerShell 中用 Python 3 按会话和轮次核对 dream 已扫描的 v2 对话，排查正文为空或串入子代理记录的原因。'
---

# 008-本机没有bash怎么切片轨迹

先读 Plan 和笔记。仅在获准复核且仍缺证据时，按 `dream` 的 `scan` 结果定位目标会话和轮次。无增量时用存量 Plan 复核。

> 纠正（2026-12-29，通用日志格式 v2 重写 002）：主会话与子代理共用文件，轮次只在会话内唯一。旧脚本读顶层 `user`、`assistant` 会得到空正文。v2 对话正文在 `input.text`、`output.text`，按 `sessionId` 和 `turn` 定位。

## PowerShell 示例

从工作区根目录执行。将 `$plan` 换成扫描列出的 Plan 相对路径，填入对应会话和扫描范围内的一轮。PowerShell 用单引号 here-string 把脚本传给 Python 3，结束标记必须顶格。

```powershell
$plan = '.agents/plans/active/<计划目录>'
$session = '<扫描列出的会话>'
$turn = 1
@'
import json, sys
path, session, turn = sys.argv[1:]
turn = int(turn)
with open(path, encoding="utf-8") as records:
    for line in records:
        if not line.strip():
            continue
        r = json.loads(line)
        if not isinstance(r, dict) or r.get("v") != 2 or r.get("type") != "turn":
            continue
        if r.get("sessionId") == session and r.get("turn") == turn:
            print("USER:", r["input"]["text"][:2000])
            print("ASSISTANT:", r["output"]["text"][:4000])
            break
    else:
        sys.exit("未找到指定会话和轮次")
'@ | python -X utf8 - (Join-Path $plan 'log.jsonl') $session $turn
```

示例只打印该轮对话摘要。未命中时复核路径、会话和轮次。解析失败或字段缺失时按扫描报告核对异常，不能将该轮计为已处理。需要对照事件或工具调用时，按随包 `dream` 的轨迹说明查阅。

## 相关

- [002-适配dream游标扫描与技能文档为纯v2](../../../plans/backup/2026-12-11-通用日志格式v2重写/002-适配dream游标扫描与技能文档为纯v2.md) — 核对格式迁移与轮次口径。
- [012-dream扫描提示跳过的记录](../../domain-dsh/questions/012-dream扫描提示跳过的记录.md) — 区分旧格式、坏行、无效轮次与正常的会话和事件记录。
