---
name: "008-优化 learning 技能知识笔记编写规范"
description: "按评审补强 NOTE.md 的选材判据、模板示例、内容检查与术语索引自包含例外，并验证 dsh-toolkit 门禁。"
status: completed
reason:
related_noted: []
next_step: ""
---

# 008-优化 learning 技能知识笔记编写规范

## 结果

- 修订 `repos/dsh-toolkit/src/nano-flow/skills/kxh-learning/NOTE.md`：
  - 覆盖账本改为「排除是默认动作」，材料外检索限定为补齐判断边界；
  - 新增「取舍判据」（缺失测试、影响测试、代答测试）与「问题定义」选材项；
  - 模板改为包含分代原因、算法取舍表、失败信号与验证方法；
  - 明确术语索引的自包含例外，收尾先做内容验收再跑形态校验；
- `scripts/note-metrics.py` 说明同步为只测形态、不替代内容验收。

## 证据

- `repos/dsh-toolkit` 执行 `pnpm exec vp check`：无告警、lint、类型或格式错误；
- `pnpm exec vp test --run`：14 个测试文件、166 个用例全部通过；
- `git -C repos/dsh-toolkit diff --stat`：仅改动 NOTE.md 与 note-metrics.py 两个文件。

## 下一步

- 等待用户验收；如需让本机会话生效，再按发布流程打包安装 dsh-toolkit。
