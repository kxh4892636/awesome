# Notes Index

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description | Related Note |
| --- | --- | --- |
| [001-定位TUN模式网页失败根因](001-定位TUN模式网页失败根因.md) | 用 core 日志、DNS 查询与 TUN 压力测试区分：节点线路超时、DNS 污染泄漏、IPv6 黑洞、双代理并存与规则误伤。 | — |
| [002-修正TUN的IPv6与DNS接管](002-修正TUN的IPv6与DNS接管.md) | 关闭全局 IPv6 去掉 TUN 的 ::/0 黑洞，清理 fake-ip-filter 通配误配，并验证 DNS 仍走 fake-ip。 | 001-定位TUN模式网页失败根因, 004-复测TUN下网页成功率并留回滚 |
| [003-修正规则误伤与客户端代理设置](003-修正规则误伤与客户端代理设置.md) | 把 Chrome 遥测 gvt2/gvt3 从 AdBlock 黑名单中解除，并记录代理环境变量与 TUN 并存的结论。 | 001-定位TUN模式网页失败根因, 002-修正TUN的IPv6与DNS接管 |
| [004-复测TUN下网页成功率并留回滚](004-复测TUN下网页成功率并留回滚.md) | 重启核心后在 TUN 下跑多站点压力测试，记录失败率与日志证据，并保留可一键回滚的配置备份。 | 002-修正TUN的IPv6与DNS接管, 003-修正规则误伤与客户端代理设置 |
| [005-验证Mips栈的TUN表现](005-验证Mips栈的TUN表现.md) | 切换到 mips 栈后确认配置生效，并复测 TUN 下的网页成功率、下载吞吐与 QUIC 表现。 | 002-修正TUN的IPv6与DNS接管, 004-复测TUN下网页成功率并留回滚 |
