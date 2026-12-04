---
name: '006-两包随包skill是否同源'
description: 'pi-toolkit 与 dsh-toolkit 各带一份 skill 树：共享 skill 两包同改，只允许宿主调用语法等差异；没有脚本兜底，dsh 侧另有独占技能。'
---

# 006-两包随包skill是否同源

## 问题

两个 CLI 包都把自己的 skill 随包分发：`repos/pi-toolkit/src/nano-flow/skills/` 与 `repos/dsh-toolkit/src/nano-flow/skills/`。改一个 skill 时不确定改一处还是两处，也不知道两边「一致」到什么程度。

## 答案

**同源但各带一份副本，允许的差异只有宿主的 skill 调用语法；独占技能只放需要它的包。**

dsh 侧当前目录（清单以目录为准，provider `nano-flow-assets` 动态发现 `<root>/<name>/SKILL.md`）：

`code-spec`、`learning`、`ponytail`、`ponytail-audit`、`ponytail-review`、`show-me`、`writing-for-agents`、`compress-notes`、`hallmark`、`code-implement`、`pretty-doc`、`dream`

其中 `show-me`、`dream`、`pretty-doc`、`hallmark`、`code-implement` 是本轮只在 dsh 侧见到的目录（pi 侧未核对）。原样导入的第三方技能把来源与差异写在各自目录的 `SOURCE.md`：`ponytail` / `ponytail-audit` / `ponytail-review` 同步到上游 ponytail 提交 `ebd8654`（正文逐字，只去掉宿主不识别的 `argument-hint` 与 `license`，audit 另保留 `disable-model-invocation` 手动调用开关），`show-me` 导入 humanlayer/skills 提交 `4d69d20`（逐字未改）。

pi 侧本轮只核对了远端 main（`885690d`，2026-11-24，浅克隆在 `.temp/pi-toolkit`）：目录是 `code-spec`、`learning`、`ponytail-audit`、`ponytail-review`、`to-skill`，没有 `ponytail`、`show-me` 等 dsh 独占技能。它的 `ponytail-audit` / `ponytail-review` 仍是旧正文，本次只改了 dsh 侧，两个包这两个文件暂时不一致；下次动 pi 包时要一起同步。

调用写法两包不同：pi 用 `/skill:<name>`（[pi 017](../../pi/plans/reference/2026-11-09-pi-toolkit插件/017-注入ponytail两个skill.md) 记录过这处改写）。dsh 侧现有正文混用两种写法——`code-implement` 写 `/code-spec`、`/ponytail-review`，本次逐字导入的 ponytail 三件套写上游的 `/ponytail lite|full|ultra` 与 `/ponytail-audit`。本轮没有统一，改 dsh 技能正文时沿用 `/name`。

两份副本是必需的，两个包都要能单独发布、单独注入：pi 把 `skills` 根整个交给 `resources_discover`；dsh 用 `createAssetSkillProvider`（provider 名 `nano-flow-assets`，rank 200）动态发现。共享一个包会让任一包多一个运行时依赖。

**没有兜底**：仓库里没有脚本或测试比对这两棵树（[004](004-两包校验规则是否同源.md) 的 `check-domain.mjs` 有，skill 没有），只改一包不会被门禁拦下。

## 验证

```powershell
$pi='repos/pi-toolkit/src/nano-flow/skills'; $dsh='repos/dsh-toolkit/src/nano-flow/skills'
git diff --no-index --stat -- $pi $dsh   # pi 子仓克隆后才有输出；差异应只剩调用语法与 dsh 独占技能
```

## 相关

- [004-两包校验规则是否同源](004-两包校验规则是否同源.md) — 同一类「两包各带一份」约定，那边有 diff 门禁，这边没有。
- [001-发布dsh-toolkit并真机验收](../../dsh/workflows/001-发布dsh-toolkit并真机验收/001-发布dsh-toolkit并真机验收.md) — 发布前核对随包 skill 清单的走查清单。
