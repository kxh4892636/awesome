---
name: "002-修正TUN的IPv6与DNS接管"
description: "关闭全局 IPv6 去掉 TUN 的 ::/0 黑洞，清理 fake-ip-filter 通配误配，并验证 DNS 仍走 fake-ip。"
status: completed
reason:
related_noted: ["001-定位TUN模式网页失败根因", "004-复测TUN下网页成功率并留回滚"]
next_step: "无，已生效；残余风险与回滚见 004"
---

# 002-修正TUN的IPv6与DNS接管

## 结论

没有开启 mihomo-party 的 DNS 接管：该开关是「用应用 DNS 覆写订阅 DNS」，不是把系统 DNS 指到 TUN，开启反而会把 `fake-ip-filter: ["*"]` 的误配带进运行配置。改为关闭 IPv6 并清理该误配。

## 改动

1. `mihomo.yaml`：`ipv6: true` → `false`；`dns.fake-ip-filter` 删除 `"*"`。
2. 新增 `override/tun-fix.js`（global JS override）：`config.ipv6 = false`、`config.dns.ipv6 = false`、过滤 `fake-ip-filter` 里的 `"*"`。
3. `override.yaml` 注册 `tun-fix` 条目。

生效方式：停止 Clash Party / mihomo-smart 后 `Start-ScheduledTask -TaskName mihomo-party`（该计划任务以 Highest 运行，否则无 TUN 权限）。

## 验收

- TUN 接口只剩 `198.18.0.1`，`fdfe:dcba:9876::1` 消失。
- `Get-NetRoute ::/0` 只剩 WLAN（metric 256）。
- `work/config.yaml` 顶层 `ipv6: false`。
- `Resolve-DnsName www.google.com` 仍返回 fake-ip（`198.18.0.9`），AAAA 为空。

## 备注

- 运行配置的 `dns` 段来自订阅 profile，`mihomo.yaml` 的 dns 只有在开启 DNS 接管时才生效，所以清理 `"*"` 是防御性修复。
- 订阅 `clashs.monode.xyz` 启动更新返回 400，profile 使用本地缓存；不影响本次验证。

## 下一步

无。复测见 [004-复测TUN下网页成功率并留回滚](004-复测TUN下网页成功率并留回滚.md)。
