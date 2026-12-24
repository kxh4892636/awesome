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
- 本次门禁 `pnpm test`：18 个测试文件、211 项通过；`pnpm run build`、`pnpm run check` 成功。
- `pnpm run check`：89 个文件格式通过、55 个文件无 warning/lint/type error。
- `git diff --check`：退出码 0。

## 本地安装核对

- 安装包：`/data00/home/kongxiaohan.xiaoyu/projects/awesome/.temp/release-0.6.29-397ce63/kxh4892636-dsh-toolkit-0.6.29.tgz`，sha256 `2c2c5aa3e1363703f87216db1d0e1c0b978f95300e35d3c2ab12750def98c7da`。
- 已通过 `dsh plugin --profile web add` 安装到 `/data00/home/kongxiaohan.xiaoyu/.dsh/profiles/web/node_modules/@kxh4892636/dsh-toolkit`，版本 0.6.29；安装产物 598/598 文件与包内逐项 hash 一致。
- 安装产物中调度默认 `true` 已核对进入。
- 未重启宿主，需重启后才运行新代码；未做真实界面运行态验收。

## 审查修复项

- 独立审查核查调度模式默认开启部分未发现有效问题：`enabled` 缺省 `true`、显式 `false` 持久化且优先、旧版仅含 `true` 的条目保持生效。

## 残余验收边界

- 未重启宿主、未做真实界面运行态验收；GUI 尚未验证生效。
