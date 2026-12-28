# 联合原型复现与样本解读

同一份隔离改版净减 26 行。一次把 2,048 个已有会话的已处理轮次各推进一轮，耗时中位数达到 162.918 倍加速。只改其中一个时为 1.152 倍。这里的 Dream 游标指每个计划中各会话已处理到的轮次。

## 同一版本的改动

| 文件 | 物理行 | 有效行 | 保留的行为 |
|---|---:|---:|---|
| `src/host/model-timeout.ts` | 224 → 196 | 209 → 183 | 合并超时设置写入。重复命名空间同步时取首个变化的版本号，恢复时取最后版本号 |
| `src/host/store.ts` | 187 → 188 | 181 → 182 | 内部只查一个会话的调度开关，公开快照仍复制 |
| `src/nano-flow/dream/scan.ts` | 579 → 580 | 572 → 573 | 逐项改刚读出的会话表，旧游标每个计划首次合并时复制一次。定义自有属性，保留额外字段与只前进语义 |
| 全插件 34 文件 | 6,282 → 6,256 | 6,057 → 6,033 | 另计自研技能脚本为 6,683 → 6,657 物理行，另计全部随包技能脚本为 29,332 → 29,306 |

## 配对结果

各行从相同状态开始。p50 为中位耗时，p95 取耗时升序第 ⌈0.95 × 样本数⌉ 项。单位为毫秒。七对样本的 p95 就是最大值，不足以估计稳定尾延迟。

| 操作 | 每版次数 | 原版 p50 / p95 | 联合版 p50 / p95 | 中位耗时比 |
|---|---:|---:|---:|---:|
| 特殊键、重复和回退 | 3 | 1.576 / 1.659 | 1.233 / 1.849 | 1.278 |
| 空表新增 1 条 | 31 | 1.029 / 2.164 | 1.052 / 1.425 | 0.978 |
| 空表新增 32 条 | 31 | 1.289 / 2.635 | 1.162 / 2.871 | 1.109 |
| 已有 2,048 条，只改首条 | 31 | 3.465 / 5.119 | 3.008 / 4.823 | 1.152 |
| 已有 2,048 条，全部推进 | 7 | 1265.219 / 1524.386 | 7.766 / 11.832 | 162.918 |

`samples.json` 含每次读数，保留到 0.001 毫秒。`size.json` 含同轮规模与联合版覆盖率。对同一合成计划先扫描一条主会话记录，调用真实 Dream 工具的 mark 操作。已有会话 s0 至 s2047 的 lastTurn 为 i，整批改成 i+1。每版每组预热两次，交替先后顺序。只计调用及写盘，排除样本重置、预扫描、回读和断言。

逐对比较返回文本和完整落盘文本，仅统一 updatedAt 值后再比较。逐项验证时间为 ISO 格式，检查全部会话、标签、额外字段、重复标记和禁止倒退。特殊键写入成功不能保证后续扫描无漏报。

## 在隔离副本复现

1. 使用 Windows、Node 24.21.0、TypeScript 6.0.3、Python 3.12.14 和已有项目依赖。确认工具箱工作树干净且提交为 `198167d361ca2f416f6845819e350d5f81b44518`。将本目录全部文件复制到空的实验目录，保留原目录的结果。以下 PowerShell 从容器根运行，`$lab` 设为该实验目录绝对路径。原实验用本地依赖目录联接，不安装、不使用真实配置。
2. 用独立进程执行下列命令。`baseline.json` 仅保留复算所需基线及 34 个文件的逐项计数。`measure.mjs` 将基线读取路径改为本目录。超时改动用差异文件复原，其余两处由原实验准备脚本改写。

```powershell
if (-not $lab -or -not (Test-Path "$lab/model-timeout.patch")) { throw "Set lab to the experiment copy" }
$ErrorActionPreference = "Stop"
$PSNativeCommandUseErrorActionPreference = $true
$src = (Resolve-Path repos/dsh-toolkit).Path
if ((git -C $src rev-parse HEAD) -ne "198167d361ca2f416f6845819e350d5f81b44518" -or (git -C $src status --porcelain)) { throw "Unexpected checkout" }
$run = (New-Item -ItemType Directory -Path "$lab/run").FullName
$env:PYTHON = (Get-Command python.exe).Source
Get-ChildItem Env: | Where-Object Name -Match "^(DSH_|GIT_|NODE_|NPM_|PNPM_|VITE_|XDG_)" | Remove-Item
foreach ($name in "HOME","USERPROFILE","APPDATA","LOCALAPPDATA","DSH_HOME","DSH_AGENTS_HOME","TMP","TEMP","TMPDIR") {
  Set-Item "Env:$name" (New-Item -ItemType Directory "$run/$name").FullName
}
$env:GIT_CONFIG_NOSYSTEM = "1"
$env:GIT_CONFIG_GLOBAL = "$run/empty.gitconfig"
$env:GIT_CEILING_DIRECTORIES = $run
$env:PYTHONNOUSERSITE = "1"
$env:PYTHONUTF8 = "1"
$env:CI = "true"
$env:npm_config_offline = "true"
$env:DO_NOT_TRACK = "1"
Set-Location (New-Item -ItemType Directory "$run/copy").FullName
git -C $src archive --format=zip -o "$run/src.zip" HEAD src scripts package.json vite.config.ts tsconfig.json tsconfig.base.json cordis.patch.yml README.md
Expand-Archive -LiteralPath "$run/src.zip" -DestinationPath .
New-Item -ItemType Directory node_modules,.temp | Out-Null
Get-ChildItem "$src/node_modules" -Directory | Where-Object Name -NotLike ".*" | ForEach-Object {
  New-Item -ItemType Junction -Path "node_modules/$($_.Name)" -Target $_.FullName | Out-Null
}
Copy-Item src -Destination .temp/original -Recurse
git apply --check "$lab/model-timeout.patch"
git apply "$lab/model-timeout.patch"
node "$lab/prepare.mjs"
$files = 'src/host/model-timeout.ts','src/host/store.ts','src/nano-flow/dream/scan.ts'
node node_modules/vite-plus/bin/vp fmt @files
node node_modules/vite-plus/bin/vp fmt --check @files
node node_modules/typescript/bin/tsc6 --version
node node_modules/typescript/bin/tsc6 -p tsconfig.json --pretty false
node node_modules/vite-plus/bin/vp lint @files
node node_modules/vite-plus/bin/vp test src scripts --run --coverage --coverage.reporter=text --coverage.reporter=json-summary --maxWorkers=3 -t "^(?!.*collectDirtyPaths)"
node "$lab/measure.mjs"
node "$lab/mark.mjs"
```

3. 核对结果。两版各 21 个测试文件，255 通过、3 跳过。过滤的 collectDirtyPaths 测试会触发提交，另两项需要 Windows 文件软链接权限。联合版三个改动文件格式检查、静态检查及项目类型检查通过。运行脚本会在实验副本重新生成两份结果，比较样本分布与等价断言，耗时随机器和负载变化。

本材料保留原始样本与复现所需差异，未打包依赖。上方组合命令由原流程整理，归档后未重新运行整套实验。
