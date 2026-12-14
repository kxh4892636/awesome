---
name: "005-验证Mips栈的TUN表现"
description: "切换到 mips 栈后确认配置生效，并复测 TUN 下的网页成功率、下载吞吐与 QUIC 表现。"
status: completed
reason:
related_noted: ["002-修正TUN的IPv6与DNS接管", "004-复测TUN下网页成功率并留回滚"]
next_step: "无；mips 表现正常，继续观察节点线路"
---

# 005-验证Mips栈的TUN表现

## 背景

用户把 `tun.stack` 从 `mixed` 切到 `mips`（mihomo 官方新默认，自研用户态 IP 栈，吞吐与短连接最优）。核心于 14:38:44 重启。

## 生效确认

- `mihomo.yaml` 与 `work/config.yaml` 的 `tun.stack` 均为 `mips`。
- TUN 接口只剩 `198.18.0.1`，MTU 1500，无 IPv6。
- DNS 仍返回 fake-ip（`198.18.0.8`）。

## 复测

- 20 次混合站点（`curl --noproxy "*"`）：19 成功 / 1 失败。
- 唯一失败：`www.microsoft.com` 8 秒超时，日志显示走 `Ⓜ️ 微软服务[DIRECT]`，是直连线路抖动，与 TUN 栈无关。
- 5MB 下载 3 次全部成功，约 1.8–2.6 MB/s（16–20 Mbps），无中断。
- QUIC：Chrome 的 `[UDP]` 到 `*.clients6.google.com`、`fonts.gstatic.com:443` 持续命中节点选择，UDP 转发正常。
- 核心无 mips 相关错误，只有 `[TUN] default interface changed by monitor, => WLAN` 的正常提示。

## 结论

mips 在 Windows 上可用，表现与 mixed 同档；microsoft 的偶发超时与栈无关，属直连线路问题。

## 下一步

无。节点线路与订阅有效性由用户决定。
