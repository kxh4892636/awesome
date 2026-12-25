---
id: 2983981e-381d-47fb-a4c4-e70edbcde3ff
name: "2026-12-01-部署etf到服务器"
description: "把 etf 前后端与 SQLite 部署到 ali，通过 http://123.57.92.26/etf/ 访问：应用自托管 /etf 子路径，systemd + nginx 反代，数据库 checkpoint 后上传。"
status: completed
---

# 部署 etf 到服务器

## 目标

在 `ali`（123.57.92.26）上以 `http://123.57.92.26/etf/` 访问 etf：前端、API、SQLite 都在服务器上运行，数据来自本机现成库。

## 已确认事实

- 服务器：Debian 13，Node v20.19.2（etf engines ≥22.12，需实测产物兼容性），root 免密，nginx 唯一 `default_server` 站点，仅 80/443 开放。
- music 的部署形态：`/srv/music-app` + systemd + nginx 原样反代，应用自己 mount 子路径；无域名、无 TLS。
- etf 现状：Vite 无 base、路由无 basepath、生产 API 写死 `localhost:8080`、后端不托管静态、`.env` 白名单拒绝新键；SQLite 为 WAL（5.7 MB + 4.9 MB wal），migrations 随包启动执行。
- 已选方案 B：后端托管静态，整站挂在 `/etf`，nginx 一条反代；数据库 checkpoint 后上传。

## 范围

1. 代码改造：`ETF_BASE` 构建基路径、路由 basepath、生产 API 同源前缀；后端 `BASE_PATH`/`CLIENT_DIR`、静态与 SPA 回落；`.env` 白名单。
2. 服务器：`/srv/etf-app` 目录与运行依赖、`.env`、`etf.service`、nginx `location /etf/`（并入现有站点，改前备份）。
3. 数据库：本机 `wal_checkpoint(TRUNCATE)` 后 scp，服务停时替换，保留回滚副本。
4. 验收：本地与线上双端验证，浏览器走查，失败可回滚。

## 非范围

- 不引入域名与 HTTPS（沿用 music 的 HTTP 裸 IP）。
- 不改行情/估值业务逻辑；不迁移数据库到其他引擎。
- 不动 music 的文件与数据。

## 风险

- 服务器 Node 20 与 etf 要求的 22.12 不一致：先实测产物能否运行，不行再装 Node 22，不静默降级。
- nginx 唯一 default_server：改错会影响 music；改前备份，`nginx -t` 通过才 reload。
- WAL 热拷贝会得到旧快照或损坏：必须 checkpoint 并在服务停止时替换。
- 生产变更有回滚点：`dist.bak-*`、旧 nginx 配置、数据库副本。

## 验收

- `/etf/` 200、`/etf` 301、`/etf/assets/*` 200、`/etf/api/securities` 返回 5 个证券、深链回落 index.html、`/etf/api/nope` 仍是 JSON 404。
- 重启 `etf.service` 后仍可用；music 站点不受影响。
- 本机 `pnpm test`、`pnpm run test:e2e` 通过。

## 进度

- 2026-12-01：Plan 建立；用户确认方案 B、ali:80 的 /etf 路径、上传本地数据库。
- 2026-12-01：001 完成——`ETF_BASE=/etf/ pnpm build`，`BASE_PATH=/etf` 下本机 18080 跑通（`/etf/` 200、`/etf` 301→`/etf/`、`/etf/assets/*` 200、深链 200、`/etf/api/securities` 5 个证券、`/etf/api/nope` JSON 404），默认 base 行为不变；unit 228 / e2e 7 / 两套 tsc / coverage 全绿。

- 2026-12-01：安全整改完成（note 004）：etf 251 例测试、music 70 例；静态目录校验、刷新节流、CORS、symbol、闭市误判、媒体边界全部修复。
- 2026-12-01：本机数据同步到 2026-11-30 并 checkpoint；`ETF_BASE=/etf/` 构建；服务器 Node 22、专用用户、systemd、nginx 与数据库全部就位。
- 2026-12-01：`http://123.57.92.26/etf/` 上线验收通过：页面/K线/估值、API 5 证券、`.env` 与数据库文件 404、gzip、music 不受影响。

- 2026-12-01：收尾完成：限流改为 5r/s burst=20 + 429；music 目录权限收紧并去掉整目录写权限；新增 etf 每日 03:30 备份 timer（保留 7 天）。

## 追踪 Note

<!-- 由 nnf check 生成，请勿手改 -->

| Name | Description | Status | Reason | Next Step | Related Note |
| --- | --- | --- | --- | --- | --- |
