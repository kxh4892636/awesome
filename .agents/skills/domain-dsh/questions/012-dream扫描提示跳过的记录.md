---
name: '012-dream扫描提示跳过的记录'
description: 'scan 只解析 type:turn 的轨迹行，非 turn 记录或历史异构格式会被整行跳过并列在「需要留意」，不代表文件损坏。'
---

# 012-dream扫描提示跳过的记录

## 现象

`nano_flow_dream` 的 scan 输出末尾出现：

```text
## 需要留意（有记录被跳过）
- .agents/domains/<domain>/plans/reference/…：坏行 0、非 turn 记录 30、无效 turn 0
```

看起来像日志损坏。

## 原因

扫描只把 `type: "turn"` 的行当对话（`type: "session"` 是段头，JSON 解析失败记坏行）。若 `log.jsonl` 中混入历史异构格式或其他非 `turn` 记录，会被统计为「非 turn 记录」并跳过。

## 处理

- 若出现在历史冻结 Plan 且坏行为 0，通常是历史轨迹格式差异，非日志损坏。
- 若出现在当前活跃的 `dsh` 域 Plan 上，需要排查：说明轨迹被别的实现写过或格式已变，先看该 `log.jsonl` 首行的 `type` 与键名。

## 验证

- 用 shell（本机 pwsh）调 python3 查看首行：dsh 标准轨迹的 `type` 为 `session` / `turn`。
- 无跳过时该段不出现。

## 相关

- [010-dream扫描提示跳过的记录](../../../plans/reference/2026-11-13-dsh与pi对齐/010-dream扫描提示跳过的记录.md) — 「需要留意」段的实现与口径。
- [011-dream如何读轨迹细节](../../../plans/reference/2026-11-13-dsh与pi对齐/011-dream如何读轨迹细节.md) — 两种格式分别怎么读。
