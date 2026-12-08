# Questions

<!-- 由 nano_flow_check 生成，请勿手改 -->

| Name | Description |
| --- | --- |
| [001-desktop-dump-config报错](001-desktop-dump-config报错.md) | 在 desktop profile 上执行 --dump-config 等 boot 类命令时报独占托管错误。 |
| [002-PATH上的dsh不能装desktop插件](002-PATH上的dsh不能装desktop插件.md) | PATH 上的 dsh 与 desktop 宿主版本不一致，装 desktop 插件会写错 profile。 |
| [003-desktop-profile报缺少peer](003-desktop-profile报缺少peer.md) | desktop profile 执行 pnpm peers check 时报缺少 @deepseek-ai/* peer。 |
| [004-插件被判定incompatible](004-插件被判定incompatible.md) | dsh plugin add 输出插件与当前 DSH 版本不兼容时如何对齐声明。 |
| [005-DSH出站流量走本机代理](005-DSH出站流量走本机代理.md) | 系统代理已开启但 DSH 的 LLM / web 搜索 / web fetch / MCP 仍直连。 |
| [006-宿主不能原地删除或截断会话](006-宿主不能原地删除或截断会话.md) | 会话日志不可删除或截断，但「表面」可以变短：surfaceOp.replace 把一段节点换成一条，轮转就靠它遮蔽历史。 |
| [007-恢复Plan为什么只读](007-恢复Plan为什么只读.md) | 恢复已有 Plan 时模型直接开工，未经确认就改文件或跑构建。 |
| [008-预设出现但提示词或工具缺失](008-预设出现但提示词或工具缺失.md) | Nano Flow 预设可选，但会话里没有提示词、nano_flow_* 工具或随包 skill。 |
| [009-第三方插件自定义会话事件导致历史加载失败](009-第三方插件自定义会话事件导致历史加载失败.md) | 插件用 session.append 写自定义事件后，宿主重启冷读会话日志会拒绝整条历史。 |
| [010-宿主悬浮提示的锚点与宽度](010-宿主悬浮提示的锚点与宽度.md) | 宿主 Tooltip 事件绑在子元素上、气泡只能整块深色或用 HoverCard preview；悬浮提示不触发或内容留白时的定位规则。 |
| [011-dream找不到游标路径](011-dream找不到游标路径.md) | 在 PTC 会话里调 nano_flow_dream 报找不到游标路径：默认走 $DSH_HOME，工具进程没有该变量时改传 statePath。 |
| [012-dream扫描提示跳过的记录](012-dream扫描提示跳过的记录.md) | scan 只解析 type:turn 的轨迹行，非 turn 记录或历史异构格式会被整行跳过并列在「需要留意」，不代表文件损坏。 |
| [013-随包skill缺description被静默丢弃](013-随包skill缺description被静默丢弃.md) | SKILL.md 的 frontmatter 缺 description 或写成空值，包内 provider 直接跳过该目录，没有任何报错，斜杠菜单和 skill 列表都不会出现它。 |
| [014-轮转为何绑定到已归档Plan](014-轮转为何绑定到已归档Plan.md) | 轮转继承的绑定只按目录存在判断可用，Plan 迁 reference 后残留目录会让新会话恢复已归档 Plan；旧版自动绑定与 mkdir 重建是源头。 |
| [015-Windows上单测假红的两处平台假设](015-Windows上单测假红的两处平台假设.md) | dsh-toolkit 在 Windows 上跑 test 假红：layering 用 URL.pathname 取源码目录得到 /C:/…，plan-log 用 POSIX 字面量做预期路径、与 join 结果不等；两处都改成平台无关写法。 |
| [016-回合外墓碑会让会话日志加载失败](016-回合外墓碑会让会话日志加载失败.md) | 在 turn/end 之后追加空内容 system/message 墓碑，写入时能过、冷读时 v4 关系校验判整条历史损坏；修复要把它挪回所属回合最后一个 step 内并重排 seq。 |
| [017-定时投递的dream取不到技能](017-定时投递的dream取不到技能.md) | 定时任务投递的消息 source.kind 是 schedule，技能手势只认 user、skill 工具又拒 disable-model-invocation，于是定时轮 dream 取不到技能、维护不跑。 |
| [018-dream扫描把单引号status漏计](018-dream扫描把单引号status漏计.md) | scan 只剥双引号，单引号 status（合法 YAML）与 completed 比不相等，盘点里记成 note 0/N、spec 状态带引号。 |
| [019-轮转后输入里的skill手势还触发吗](019-轮转后输入里的skill手势还触发吗.md) | 轮转把触发那条输入并进种子，用户手势仍命中并注入 skill；会丢的是更早轮次注入的技能正文，以及 /name 后面跟全角标点时的手势。 |
| [020-飞书画板忽略svg类样式](020-飞书画板忽略svg类样式.md) | 飞书画板只读 presentation attributes，<style>/class 不生效；diagram-design 的类样式 SVG 会变黑块、文字消失，写图时就要落成元素属性。 |
| [021-飞书表格列宽写死会撑出正文](021-飞书表格列宽写死会撑出正文.md) | 内容重的表即使 colgroup 列宽合计 1000 仍会撑出正文宽度、末列被裁；去掉 colgroup 交飞书自适应可收敛，窄表保留 colgroup 正常。 |
