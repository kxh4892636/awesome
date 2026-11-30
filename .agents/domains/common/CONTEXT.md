---
name: 'Common'
description: '由多个业务域共同贡献的基础业务域，承载跨业务域共享的基础约定。'
relations: []
---

# Common

Common 是由多个业务域共同贡献的基础业务域，承载跨业务域共享的基础约定。

## Language

**共享基础能力**：
由多个业务域共同贡献、且服务于多个业务域的基础约定；只服务于单一业务域的内容仍归该业务域所有。
_Avoid_：公共工具、杂项

**同源实现**：
同一份规则在两个包里各带一份副本（pi-toolkit 与 dsh-toolkit 的 nano-flow 校验脚本即此例）：规则逻辑必须逐字一致，改规则时两包同改；允许的差异只有入口壳、模块注释，以及按宿主而定的默认上限（见 [004](questions/004-两包校验规则是否同源.md)）。
0.5.91 DSH重构实证：共享 documents/lib 与既有HEAD零差异，新增DSH执行/IO壳和参数副作用边界不代表已经修改pi宿主。共享规则后续修改仍须两包同改，禁止因一包未检出而静默改单份。
_Avoid_：重复代码、共享包

### 受管 skill（由 Nano Flow 贡献）

**受管 skill**：
由 CLI 包分发，并由其 `self skill` 命令安装、检测、更新或卸载的完整 skill 树；版本跟随分发它的 CLI。
_Avoid_：插件、独立 skill 包

**skill 安装状态**：
受管 skill 相对当前 CLI 包的状态：`not_installed`、`current`、`outdated` 或 `modified`。
_Avoid_：同步状态、健康状态

### CLI 执行模态（由 Nano Flow 贡献）

**真实执行**：
未启用 `--dry-run` 时的默认执行模式，允许命令产生其定义的持久化副作用。
_Avoid_：apply mode、normal mode

**预演**：
由全局 `--dry-run` 选项启用的执行模式；写命令只返回原本将执行的操作，不产生持久化副作用。
_Avoid_：模拟执行、试跑、只读模式

### 工作区形态（由拆分多仓贡献）

**容器仓**：
只做工作区与多仓管理的 git 仓（远端 `kxh4892636/awesome`，本地目录仍叫 `kxh-kit`）：根上只有 `.agents/`、`scripts/`、`workspace.yaml`、说明文件与运行目录，不放任何代码依赖。
_Avoid_：monorepo、主仓、根包

**子仓**：
工作区清单列出的独立 Git 仓，按需检出在 repos/<名>，各自有锁文件与工具链、版本独立演进。清单数量不是本机已检出量：改代码前核实际目录与.git，不能因容器仓status干净推定子仓干净。
_Avoid_：submodule、子包、workspace 包

**目录历史**：
用 `git subtree split --prefix=<目录>` 从容器仓抽出的、只含该目录提交的重写历史；提交号全新，旧分支不能沿用。
_Avoid_：迁移历史、filter-repo 历史

**pnpm 设置文件**：
子仓内的 `pnpm-workspace.yaml`，只当 `overrides` / `allowBuilds` / `peerDependencyRules` / `minimumReleaseAgeExclude` 的载体：`packages` 键可以不写，写了 `packages: []` 也不表示仓里有工作区成员。它与容器仓的「工作区清单」不是同一件事。
_Avoid_：monorepo 残留、根工作区、workspace 配置

**工作区清单**：
根 `workspace.yaml`，逐个登记子仓的 `name` / `url` / `branch` / `path`；新机器克隆与新增子仓都以它为唯一索引。
_Avoid_：pnpm workspace、仓库列表、submodule 清单

## 相关

- [NanoFlow破坏性重构](../dsh/plans/active/2026-11-27-NanoFlow破坏性重构/spec.md) — DSH执行适配不单改共享lib，源码/安装边界分别核对。
