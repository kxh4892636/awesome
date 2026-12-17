---
name: "009-拓展 learning 技能为一问一答学习与复习"
description: "扩展 INTERVIEW.md：学习与复习统一走 Anki 与一问一答，学习卡用户问 Agent 答并渐进掌握全部知识点，复习卡 Agent 问用户答，按回答评分并更新笔记，循环到今日队列完成。"
status: completed
reason:
related_noted: []
next_step: ""
---

# 009-拓展 learning 技能为一问一答学习与复习

## 结果

- `INTERVIEW.md` 改为「学习与复习（Interview）」，列出 7 步闭环：拉取今日队列、区分学习与复习、建立考点账本、一问一答推进、按掌握情况评分回写 Anki、根据回答更新笔记、循环到今日队列完成；
- 学习卡（`new` / `learning`）由用户问、Agent 答：先给知识点地图与建议顺序，每回合答一个用户问题并指出已覆盖与待补考点，用户复述、追问或场景应用才记为 `已掌握`，全部考点 `已掌握` 才评分；
- 复习卡（`review` / `relearning`）由 Agent 问、用户答：先回忆、最多提示一次，按回答质量评分；
- 今日新卡额度取 `nnf anki stats collection` 的 `counts` / `per_deck`，说明 `cards due --include-new` 会返回全部新卡、需按额度截取；
- 评分沿用 1–4 标尺，经用户确认后落库；回答暴露笔记问题时确认后更新；
- `SKILL.md` 路由改为 Anki 学习与复习，`ANKI.md` 指向 INTERVIEW.md 的统一流程。

## 证据

- `repos/dsh-toolkit` 执行 `pnpm exec vp check`：无告警、lint、类型或格式错误；
- `pnpm exec vp test --run`：14 个测试文件、166 个用例全部通过。

## 下一步

- 等待用户验收；如需让本机会话生效，再按发布流程打包安装 dsh-toolkit。
