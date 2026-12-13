---
name: '002-文档校验与dream纯TS提速重写'
description: '将 documents 与 dream 合并为纯 TS 同进程执行，实现快速 frontmatter 解析、缓存、真 plan 过滤与增量 log 扫描。'
status: completed
reason: ''
next_step: '重写 nano-flow/documents/{rules,validate,render,check}.ts 与 dream/{scan,tool}.ts，删除 .mjs/.d.mts/check-runner。'
related_noted:
  - '001-底座与宿主层重写'
  - '003-预设装配轮转与轨迹日志重写'
---

# 002-文档校验与dream纯TS提速重写

## 交付内容

- `src/nano-flow/documents/{rules,validate,render,check}.ts`：纯 TS 同进程校验，支持 `artifacts` 子目录等最新规则、快速 frontmatter 解析、进程级 `(mtimeMs, size)` 文档缓存、真 `plan` 过滤短路、懒加载 `git` pacing 检查、修复 `propagateRenames` 仅改 frontmatter。
- `src/nano-flow/dream/{scan,tool}.ts`：游标 `logHint` 增量字节读 `log.jsonl`、512 B 读头提 `status`、去重 `statSync`、复用 `resolveDshHome`。
- 删除所有 `.mjs` / `.d.mts` 与 `check-runner.ts`。

## 验收标准

- 校验规则、自动修复项、生成物格式与 dream 扫描/游标语义 100% 保持。
- 全量校验与 dream 扫描性能实测显著达标。
