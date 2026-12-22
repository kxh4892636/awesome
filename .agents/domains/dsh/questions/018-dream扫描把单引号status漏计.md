---
name: '018-dream扫描把单引号status漏计'
description: "scan 只剥双引号，单引号 status（合法 YAML）与 completed 比不相等，盘点里记成 note 0/N、spec 状态带引号。"
---

# 018-dream扫描把单引号status漏计

## 现象

dream 的存量 Plan 清单出现类似行：`- <planPath>｜reference｜spec 'completed'｜note 0/17`。该 Plan 的 17 条 note 其实全是 `status: 'completed'`，spec 同样是单引号写法。

## 原因

`dream/scan.mjs` 的 `statusOf` 用 `/^status:\s*"?(.+?)"?\s*$/`，只剥双引号；单引号在 YAML 里同样合法，取出的值带引号（`'completed'`），与字符串 `completed` 比较不相等。于是 note 计数为 0、spec 状态原样带引号打印。

## 影响

scan 是盘点不是校验，所以不报错、只静默少算。dream 若据此判断「note 未完成」，会跳过本该归档的 Plan，或误判工作量；带单引号的旧 Plan（早期模板产物）都会命中。

## 判别

盘点行里 `spec` 带引号、或 note 完成数明显小于实际文件数，就去看该 Plan 的 note 头是不是单引号。

## 处理

已在 `@kxh4892636/dsh-toolkit@0.5.100`（`repos/dsh-toolkit@146fd49`）修复：`dream/scan.mjs` 的 `statusOf` 同时剥离成对单/双引号并补读文件 `try/catch` 兜底。

## 验证

源码 `repos/dsh-toolkit/src/nano-flow/dream/scan.mjs` 与单测 `scan.test.ts`（单/双引号 `status` 用例，`vp test src --run` 40 文件 331 用例全通过）。

> 纠正（2026-12-22，dream 复核，ADR 020 与现行 `dream/scan.ts`、`dream/dream.test.ts`）：1.0.0 起源码重写后旧 `scan.mjs` 与 `scan.test.ts` 已不存在，现行 `statusOf` 在 `repos/dsh-toolkit/src/nano-flow/dream/scan.ts`，仍剥离成对单/双引号并带读取兜底；上文 `.mjs` 路径是修复当时的历史文件。

## 相关

- [012-dream扫描提示跳过的记录](012-dream扫描提示跳过的记录.md) — 同一段盘点输出里的另一类静默差异
