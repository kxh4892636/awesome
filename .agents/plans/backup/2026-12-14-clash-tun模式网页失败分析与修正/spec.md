---
id: 909ccb08-56a6-4d08-a35f-2b3f166354c8
name: "clash-tun模式网页失败分析与修正"
description: "诊断 Clash Party（mihomo-party）TUN 模式下网页间歇性网络失败，定位配置缺陷并修正、复测。"
status: completed
---

# clash-tun模式网页失败分析与修正

2026-12-14 经用户确认归档，全部交付单元已完成，无后续待办。

## 背景

本机 Clash Party（mihomo-party，核心 mihomo-smart）开启 TUN 后网页间歇性「网络失败」。要求分析根因、修正配置并复测，Plan 归档在 common 域。

## 结论

TUN 转发本身没坏：修正前 TUN 路径 30 次请求 29 成功，失败率约 3%，与 core 日志的拨号失败率一致。可修正的放大器有两个：

1. **IPv6 黑洞**：`::/0` 全部指向 TUN（metric 0），但 TUN 的 v6 出口不通（连通性测试 false），WLAN 另有公网 v6。v6 优先的连接会卡到超时。已关闭全局 IPv6。
2. **规则误伤**：订阅的 ACL4SSR 规则把 `gvt2.com/gvt3.com` 判给 AdBlock 并 REJECT，Chrome 遥测每秒重试；已改为走节点选择。

剩余不可消除项：节点线路抖动（到中转入口 `i/o timeout`，约 3%），以及 WLAN DHCP DNS `192.168.1.1` 可返回污染地址（实测默认解析优先走 TUN DNS，风险次要）。

修正后 TUN 路径 20 次请求 20 成功，TUN 接口只剩 IPv4，AAAA 查询为空。随后切到 `mips` 栈复测 19/20（唯一失败是 microsoft 直连超时，与栈无关），下载与 QUIC 正常。

## 分工

- [001-定位TUN模式网页失败根因](001-定位TUN模式网页失败根因.md)：证据与根因排序。
- [002-修正TUN的IPv6与DNS接管](002-修正TUN的IPv6与DNS接管.md)：IPv6 关闭与 fake-ip-filter 清理。
- [003-修正规则误伤与客户端代理设置](003-修正规则误伤与客户端代理设置.md)：gvt2/gvt3 白名单与代理路径结论。
- [004-复测TUN下网页成功率并留回滚](004-复测TUN下网页成功率并留回滚.md)：复测、备份与回滚。
- [005-验证Mips栈的TUN表现](005-验证Mips栈的TUN表现.md)：mips 生效确认与复测。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
