---
name: '013-随包skill缺description被静默丢弃'
description: 'SKILL.md 的 frontmatter 缺 description 或写成空值，包内 provider 直接跳过该目录，没有任何报错，斜杠菜单和 skill 列表都不会出现它。'
---

# 013-随包skill缺description被静默丢弃

## 排查顺序

1. 在目标 profile 的 `dist/nano-flow/skills/<目录>/SKILL.md` 核对 YAML 头。随包 provider 逐个读取技能目录，跳过文件缺失、不可读或解析失败的条目。`description:` 留空会解析成 `null`，因此注册表里没有该技能。
2. 按 `name` 查注册表。名称只接受小写英文字母或数字组成的段，段间用单个短横线连接。`description` 必须是非空字符串。旧键 `disableModelInvocation`、`modelInvocable`、`userInvocable` 或无法解析的调用开关也会使整条失效。
3. 已注册但某个入口不可用时，核对 `disable-model-invocation` 和 `user-invocable`。前者为 `true` 时禁止模型调用，后者为 `false` 时关闭手动入口。两者省略时均可调用。随包解析器只读 Markdown 头，不读 `agents/openai.yaml`。

> 纠正（2026-12-29，006-七个随包技能允许模型调用、toolkit `src/nested-skill/parse.ts` 与 `src/nano-flow/skills.ts`）：注册名来自 `name`，无需与目录同名。例如 `kxh-learning` 注册为 `learning`。

## 修复后验证

同一模块按技能根目录缓存非空清单和正文。若只漏了一项，修好文件后在原进程重建同路径 provider 仍可能读到旧清单。目录读取失败或整份清单为空时，下次查询会重试。

用新进程加载实际安装件，按注册名核对 `list` 返回的调用策略和 `get` 读取的正文。再从目标宿主核对注册路径。`nano_flow_check` 不检查随包技能。

## 相关

- [DSH 领域词表](../CONTEXT.md) — 随包 skill 目录、手调与自动选择的区分。
- [001-发布dsh-toolkit并真机验收](../workflows/001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) — 装包后按 skill 列表走查才能发现缺项。
