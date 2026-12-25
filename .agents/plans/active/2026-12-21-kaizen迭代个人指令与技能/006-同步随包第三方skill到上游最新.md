---
name: "006-同步随包第三方skill到上游最新"
description: "检查并同步 dsh-toolkit 随包第三方 skill 到上游最新提交，过门禁并提交"
status: completed
reason:
related_noted: []
next_step: "完成"
---

# 同步随包第三方 skill 到上游最新

## 检查结果

- 有子路径更新：diagram-design `bba73a8` → `aadb033`（2026-12-22，51 文件变更）；ponytail-review `ebd8654` → `c018488`（2026-12-14，SKILL.md 3 行补充边界值测试要求）。
- 仅 HEAD 推进、子路径无变更跳过：in-your-own-words、reframe、sharpen、ponytail、ponytail-audit、writing-for-agents。
- 已同步：逐字拷贝上游子路径，保留 SOURCE.md，更新其提交号与日期；许可文件未变更。

## 验证

- `diff -r` 与上游目标提交一致（仅 SOURCE.md 及根许可文件除外）。
- `pnpm check`、`pnpm test`（17 文件 200 用例）、`pnpm build` 全绿。
- dsh-toolkit 提交 `ac9f11f chore(skills): sync diagram-design and ponytail-review to upstream`；未 push。
## 发布与安装

- 版本 0.6.28 → 0.6.29，提交 `707254d chore(release): 0.6.29`，已 push 到 `origin/main`。
- tgz：`.temp/release-0.6.29/kxh4892636-dsh-toolkit-0.6.29.tgz`，sha256 `7fb74427…aacc1`。
- 已安装到 web profile，安装版本 0.6.29，dist 与安装副本一致；当前 `dsh web` 进程启动于安装前，需重启后生效。
