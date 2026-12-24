---
name: "001-默认开启 Nano Flow 调度模式"
description: "将 Nano Flow 调度模式默认值改为开启，并验证已有配置不被覆盖。"
status: completed
reason:
related_noted: []
next_step: ''
---

# 001-默认开启 Nano Flow 调度模式

## 交付

- `repos/dsh-toolkit/src/host/store.ts`：`SchedulingModes` 改为 `Map<string, boolean>`；`enabled(sid)` 缺省返回 `true`；`load()` 保留布尔条目（`true`/`false`）；`set()` 直接写入布尔值，显式关闭持久化为 `false`，不再删除条目。
- 已有配置保持优先：已写入 `$DSH_HOME/toolkit/nano-flow-scheduling.json` 的会话条目按原值生效，旧全局 `schedulingMode` 仍不参与。
- `repos/dsh-toolkit/README.md` 同步说明「新会话默认开、显式关闭写 `false`、已有条目优先」。
- 测试覆盖：`src/host/host.test.ts`、`src/index.test.ts`、`src/nano-flow/scheduling-prompt.test.ts`（缺省注入、显式关闭优先、落盘 `{a:true,b:false}`、非法值/坏文件回落默认开启、旧全局值忽略）。

## 验收证据

- 聚焦测试：4 个相关测试文件 39 项通过。
- 全量 `pnpm test`：18 个测试文件、211 项通过（最终收尾复跑）。
- `pnpm run check`：89 个文件格式通过、55 个文件无 warning/lint/type error。
- `pnpm run build`：生成 `dist/client.js`、`dist/index.mjs`、`dist/index.d.mts`，退出码 0。
- `git diff --check`：退出码 0。

## 审查修复项

- 独立审查核查调度模式默认开启部分未发现有效问题：`enabled` 缺省 `true`、显式 `false` 持久化且优先、旧版仅含 `true` 的条目保持生效。

## 残余验收边界

- 未在已运行宿主进程重启后做真实界面验收（未发布、未安装到真实 profile），仅以单测、check 与构建验证。
