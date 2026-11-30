---
name: "008-替换Agent写作技能"
description: "删除随包 to-skill，导入上游 writing-for-agents，保留许可证与来源并验收发现、打包和引用。"
status: blocked
reason: "技能原文许可、打包和磁盘provider已验证，等待实际调用及用户验收"
related_noted: []
next_step: "保持新tgz和旧包，待新进程实际技能调用与用户验收"
metadata:
  nanoFlow:
    id: "80865ede-11d7-4c3c-95be-d43a44dd5321"
---

# 008-替换Agent写作技能

## 交付

用户2026-11-27补充：删除 to-skill skill，添加 https://github.com/mattpocock/skills/tree/main/skills/productivity/writing-for-agents 。仅替换 dsh-toolkit 随包源码，当前安装不动。

## 验收

核查上游版本/许可证，完整保留必要引用资源；导入成功后才删除确认过绝对路径的旧目录。注册名与调用策略合法，打包资产包含新技能且没有旧入口。跨分支引用只由各自写者更新，不覆盖并发改动。

## 检查点

源码替换已完成，team task-6完成。上游固定commit 6f7f7831a625f040a8e06a0e7954826b87ce775a；MIT Copyright (c) 2026 Matt Pocock。新目录完整保留SKILL.md、SKILL-MECHANICS.md、agents/openai.yaml，附LICENSE与SOURCE.md，逐字哈希由测试校验。旧目录在导入/加载验证和realpath相等断言后删除，未改运行安装。

证据：pnpm exec vp test --run src/nano-flow/skills-import.test.ts，8/8、exit0；该测试lint为0警告0错误。prompt分支按新指南复核后专项测试10/10、exit0。源码provider及临时发布布局确认无旧入口，尚未执行正式全包build/tgz。待集成修正assembly/runtime.test.ts的旧技能名单、documents/templates/workflow.md的旧指针，否定旧入口的测试断言保留。
