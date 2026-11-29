# 03 · 后AI既有研究资产谱系与复用边界

**核验日：2026-11-29｜统一世界年份：2040｜状态：设计与协作库，尚无可运行沙盘。**

这次挑战从后AI已经持续研究的问题出发：大规模轨道算力怎样建立、失效和恢复；“四十亿人的工业化”怎样获得持续生产与生活改善的条件；机器人、能源、材料、收入和制度怎样形成相互依赖的循环。未来情景应让这些研究相遇，并把其假设转成可以讨论、记录和测试的任务。

本文件为研究继承关系和实施缺口建立公开索引。机器可读版本见 [data/assets.json](../data/assets.json)。**这里列出可复用入口与机制，不表示相关源码已经移入本库，也不表示历史模型参数已经重新审定。**

## 1. 核验到了哪一层

本轮读取了后AI Labs 的公开项目目录、说明文件、迁移说明、归档清单、Release 元数据和当前主分支目录树。公开目录共有 **41 个主入口**；本清单选入与2040挑战有关的 **33 个公开目录资产、7 条历史研究框架线索和4项本次新增设计**。

| 标记 | 已确认的内容 | 不能据此声称的内容 |
| --- | --- | --- |
| `verified_catalogue` · 公开目录已核验 | 项目标题、稳定路径、版本说明、目录中的已知限制，以及对应归档入口 | 所有线上交互均正常；源码已完成审计；历史数值可直接用作2040事实 |
| `historical_lead` · 历史研究线索 | 存在可继承的研究问题和机制，能够指出相关公开项目 | 独立同名程序已经公开、下载或完成验证 |
| `new_for_2040` · 本次新增 | 本库新写的统一世界、场景、评测和来源登记设计 | 已实现跨域仿真、线上比赛平台或安全认证 |

核验采用的 Labs 主分支提交为 [`bb60f1662463fc892f39a3f5ff67c6b9738fcd58`](https://github.com/PostAI-Inst/labs/commit/bb60f1662463fc892f39a3f5ff67c6b9738fcd58)，目录整理日期为2026-11-24。这个日期不是每项研究数据的观测日期。

尝试读取轨道观察台、工业化、自举和文明图谱四个核心 Pages 入口时，检索工具返回不可访问。因此下方链接的**目录身份与路径已核验，线上运行未复测**；本轮也未下载或展开大型源码 ZIP。不能将读取失败当成项目不存在或已经下线，也不能将目录中的 `ready` 自动改写为本次运行验证通过。

## 2. 十二个场景怎样继承既有研究

统一世界及完整赛题见 [世界设定](01-world-2040.md)、[场景图谱](02-scenario-atlas.md) 和 [场景数据](../data/scenarios.json)。这里说明研究来源与还要建立的东西。

| 场景 | 最直接的既有入口 | 可继承的核心机制 | 本次需要补齐的能力 |
| --- | --- | --- | --- |
| S01 · 轨道算力 | [全球轨道与地面光度实验室](https://postai-inst.github.io/labs/projects/orbital-observatory/index.html)；[算力未来：从人均需求到轨道工程](https://postai-inst.github.io/labs/projects/compute-future/index.html) | 从建设能力到在轨容量，再到地面服务与公众体验 | 服务依赖、算力降级、有限自治、恢复状态和事件回放 |
| S02 · 四十亿人的工业化 | [40亿人工业化交互研究系统](https://postai-inst.github.io/labs/projects/industrial/index.html)；[本地执行可靠性实验室](https://postai-inst.github.io/labs/projects/execution-reliability/index.html) | 能源、外汇、维修、再生产与家庭生活的联系 | 地区差异、服务底线、供应商退出后持续运行能力 |
| S03 · 自主工业 | [工业自举与摩尔规律实验室](https://postai-inst.github.io/labs/projects/bootstrap/index.html)；[模块化制造沙盘](https://postai-inst.github.io/labs/projects/factory/index.html) | 四部门约束、建设时滞、维护、订单与公用工程 | 物料与备件账本、质量失效、授权和恢复协议 |
| S04 · 机器人劳动云 | [模块化制造沙盘](https://postai-inst.github.io/labs/projects/factory/index.html)；[本地执行可靠性实验室](https://postai-inst.github.io/labs/projects/execution-reliability/index.html) | 可靠执行、任务组织和维修依赖 | 劳动云自身仍需新建：任务、机器人、操作者、工时、责任及接管记录 |
| S05 · 养算力与收入 | [钱没有消失，繁荣去了哪里？](https://postai-inst.github.io/labs/projects/income-compute/index.html)；[资本迁移：平台到算力资金流图谱](https://postai-inst.github.io/labs/projects/capital-flows/index.html)；[中美K型分化研究工作台](https://postai-inst.github.io/labs/projects/us-china/index.html) | 资金集中、资产所有权、收入循环与公共分享 | 三循环的可观测变量、分配规则和不同人群后果 |
| S06 · 能源与材料 | [工业自举与摩尔规律实验室](https://postai-inst.github.io/labs/projects/bootstrap/index.html)；[算力未来：从人均需求到轨道工程](https://postai-inst.github.io/labs/projects/compute-future/index.html)；[汽车增材制造：工艺与材料图谱](https://postai-inst.github.io/labs/projects/auto-am-materials/index.html) | 功率、电量、设备与材料约束 | 统一物量、回收、短缺和替代的账本，避免重复计量 |
| S07 · 现实分叉／空间信息可信 | [全球轨道与地面光度实验室](https://postai-inst.github.io/labs/projects/orbital-observatory/index.html)；[后AI文明探索图谱](https://postai-inst.github.io/labs/projects/civilization/index.html) | 空间状态的表达、共同依赖与信息不确定性，仅作方法参考 | 新建来源追踪、时间有效性、冲突识别、核验调度与行动分级；原视觉模型不提供地图真值或通用真相判定能力 |
| S08 · 代理经济 | [资本迁移：平台到算力资金流图谱](https://postai-inst.github.io/labs/projects/capital-flows/index.html)；[PRAXIST：可演化研究系统](https://postai-inst.github.io/labs/projects/research-praxist/index.html) | 资金流、委托关系、证据与研究步骤 | 代理身份、预算、授权、交易撤销、责任和关联故障的新模型 |
| S09 · 公共算力 | [算力未来：从人均需求到轨道工程](https://postai-inst.github.io/labs/projects/compute-future/index.html)；[繁荣流向谁：社会生态位与经济闭环](https://postai-inst.github.io/labs/projects/social-ecology/index.html)；[异质而共生：后AI社会设计实验室](https://postai-inst.github.io/labs/projects/human-ecology/index.html) | 服务预算、生活改善、异质需求与制度选择 | 配给、替代服务、申诉、自我塑造和退出的具体机制 |
| S10 · 地月工业 | [从火箭到空间算力](https://postai-inst.github.io/labs/projects/rocket/index.html)；[后AI文明探索图谱](https://postai-inst.github.io/labs/projects/civilization/index.html)；[工业自举与摩尔规律实验室](https://postai-inst.github.io/labs/projects/bootstrap/index.html) | 运输—制造—能源—维修的工业闭环 | 地月运输时滞、关键进口、存量和冗余，不直接放大地面工厂模型 |
| S11 · 认知与身份 | [后AI生活须知：本人仍在此处](https://postai-inst.github.io/labs/projects/boardgame-lab/games/postai-rules/index.html)；[谁教会机器知道轻重：思想剧场](https://postai-inst.github.io/labs/projects/dialogue-theatre/index.html)；[异质而共生：后AI社会设计实验室](https://postai-inst.github.io/labs/projects/human-ecology/index.html) | 身份、证据、制度冲突及人的判断 | 代理权限、真实同意、身份恢复、异议与申诉的可测试流程 |
| S12 · 合成生物与生态公共品 | [后AI文明探索图谱](https://postai-inst.github.io/labs/projects/civilization/index.html)；[轨道光度与反事实实验](https://postai-inst.github.io/labs/projects/orbital-photometry/index.html)；[文明边界：后AI未来学工作台](https://postai-inst.github.io/labs/projects/futures-studio/index.html) | 长期责任、公共外部性、反事实与不确定性；光度项目仅供方法参考 | 合成细胞属于历史研究框架，尚无已核验独立仿真资产；本次仅做数字治理模拟，须新建证据、许可、监测与责任账户 |

**连接方式：**轨道算力提供一部分智能服务；服务的中断影响工业与劳动组织；工业恢复受电力、材料、维修和知识约束；恢复顺序又改变人的收入、公共服务与选择空间；地月工业与生态公共品治理把相同问题延伸到更长周期。这个连接是2040世界的组织假设，不是对未来必然进程的预测。

表中的对应关系及资产清单的 `scenario_ids` 包含主题与方法的交叉关联，不表示已有同名实现、模型能够直接互换，或所有关联资产都会进入首届。S07的空间信息核验与S01的可信指令恢复分别设计；S12借鉴长期影响与反事实方法，不从轨道光度模型推导生物或生态结果。

## 3. 轨道算力：已有资产最完整的主线

这一组资产覆盖物理账本、轨道视觉、地面体验和传播叙事，可以减少重复制作。它们目前承担不同功能，不能因为主题相近就合并为一个已经验证过的“大星座仿真器”。

| 公开项目 | 可以直接作为参考的部分 | 适配时的边界 |
| --- | --- | --- |
| [全球轨道与地面光度实验室](https://postai-inst.github.io/labs/projects/orbital-observatory/index.html) | 轨道、建设年代、工业扩产、地面夜空与太阳系尺度的联动表达 | 目录注明 WebGL2 与浮点颜色缓冲需求；画面中的对象数量不自动对应逐体动力学精度 |
| [算力未来：从人均需求到轨道工程](https://postai-inst.github.io/labs/projects/compute-future/index.html) | 从人均服务需求到芯片能效、成本和工程规模的账本结构 | 需重新核对每个变量单位、口径、来源与敏感性 |
| [从火箭到空间算力](https://postai-inst.github.io/labs/projects/rocket/index.html) | 运力、推进剂、复用成本、热控与扩产条件的分解 | 原资料快照截至2026-11-17；内部系统与未来放大构型含示意部分 |
| [轨道光度与反事实实验](https://postai-inst.github.io/labs/projects/orbital-photometry/index.html) | 密度、面亮度、单星亮度及单因素反事实 | 光度变化与碰撞概率是不同模型，不能相互替代 |
| [晨昏线：轨道算力天空实验室](https://postai-inst.github.io/labs/projects/orbital-sky-lab/index.html) | 可见窗口、地影、天空与工业规模之间的关系 | 需保留几何近似和适用范围，不作事故概率认证 |
| [晨昏线上的星群](https://postai-inst.github.io/labs/projects/orbital-dawn-film/index.html) | 工业建设如何进入普通人的夜空体验 | 作为开场或公共解释素材；原叙事没有提供赛内控制接口 |
| [天上的机房：造一圈星](https://postai-inst.github.io/labs/projects/orbital-datacenter-film/index.html) | 从单星到星座的层次化故事及观测台入口 | 需要另外实现失效、降级、恢复和证据记录 |
| [轨道算力天空视觉图集](https://postai-inst.github.io/labs/projects/orbital-visual-atlas/index.html) | 全球影响的视觉表达与场景组织 | 视觉素材是研究表达，须保留原署名和许可 |

### 不能从已有轨道视觉推导出的结论

- “受到攻击”“业务服务中断”“失去可信指令”“避碰失效”“近距离接近”“发生碰撞”与“产生长期碎片连锁”是不同事件。每条转移都要有条件、时间尺度和证据。
- 原设想中的大型星座只能作为条件情景。不得把旧示例卫星数量、单星功率、年度新增规模或寿命自动变成2040基线。
- 年新增容量、在轨存量、可用容量、IT功率、设施功率和电量应分别记账。图形的宏大程度不能替代这些账本。
- 本次可以先做有限节点、有限依赖的服务恢复实验。若以后要声称能分析真实碰撞或碎片演化，应另建对应物理模型与验证流程。

## 4. 四十亿人的工业化与工业自举

### 4.1 保留原研究问题

[40亿人工业化交互研究系统](https://postai-inst.github.io/labs/projects/industrial/index.html)把能源、外汇、维修、工业再生产与家庭生活放进同一研究系统。这里的“四十亿”是研究范围的聚合叙事，不是官方“未工业化人口”分类，也不表示四十亿人都将成为工厂劳动者。

最值得继承的是三个相互独立的检查：

1. 人们是否能获得可负担的工业品和服务。
2. 当地是否有持续收入、消费和公共服务的经济循环。
3. 当地是否能够制造、维护、改进、复制，并在供应商退出后继续运行。

这三个问题不能用“AI成本下降”一个参数回答。2040挑战应让参与者在维修、人类支持、当地学习、关键进口、组织和产权之间做具体选择。

### 4.2 不混合核算版本

以下路径来自真实公开目录：

| 版本入口 | 本次处理 |
| --- | --- |
| [工业化主系统](https://postai-inst.github.io/labs/projects/industrial/index.html) | 作为结构与交互参考，不自动采纳数值 |
| [版本说明](https://postai-inst.github.io/labs/projects/industrial/versions.html) | 实施前先阅读口径差异 |
| [另一核算稿](https://postai-inst.github.io/labs/projects/industrial/archive/alternate-accounting-v1.html) | 保留独立口径，不与主系统拼成一组参数 |
| [附属未来工业化页面](https://postai-inst.github.io/labs/projects/industrial/postai-industrial-futures.html) | 作为同主题补充，未在本轮执行或复测 |

### 4.3 从自举模型到比赛机制

[工业自举与摩尔规律实验室](https://postai-inst.github.io/labs/projects/bootstrap/index.html)已有能源、材料、设备、建设四部门及维护、外部供应、投产时滞的结构。目录明确：默认数据是示例假设，部门相对产能约束值不是GDP或收入预测，可选数据接口也不等于已部署后端。

[本地执行可靠性实验室](https://postai-inst.github.io/labs/projects/execution-reliability/index.html)可帮助拆解本地执行故障的不同作用路径；[模块化制造沙盘](https://postai-inst.github.io/labs/projects/factory/index.html)则提供加工、装配、测试、公用工程及瓶颈的布局。后者的三维布局与月度产能尚未联合优化，不能拿画面当作工程设计。

适配时优先增加：

- 关键进口中断后的库存消耗、替代供应与恢复时间。
- 维修手册、备件、工具、技能与校准是否可获得。
- 表面产量与合格产量、有效服务和人的生活改善的区别。
- 供应商、平台或云端退出后，还能独立运行哪些功能。
- 设备与服务的拥有者、维护者、受益者是否是同一群人。

[汽车增材制造：工艺与材料图谱](https://postai-inst.github.io/labs/projects/auto-am-materials/index.html)可提供材料—工艺—零件的分类方法。材料性能、生产合格性和区域可获得性仍需逐条检查，不能由案例目录推断。

## 5. 养算力、收入与公共算力

这一组研究使“安全”能够进入资金和生活的循环。可继承的机制是：收入需求、资本能力、知识创新三个循环可能以不同速度改变；算力投资扩大，并不自动保证广泛的购买力、学习能力或对生产系统的控制。

| 公开项目 | 在2040世界中的用途 |
| --- | --- |
| [资本迁移：平台到算力资金流图谱](https://postai-inst.github.io/labs/projects/capital-flows/index.html) | 解释平台现金流、资本开支与集中算力投资的流向 |
| [钱没有消失，繁荣去了哪里？](https://postai-inst.github.io/labs/projects/income-compute/index.html) | 比较费用、经营利润、收入分配和算力投入如何改变行业循环 |
| [钱的下一站：十年产业与收入循环](https://postai-inst.github.io/labs/projects/ten-year-economy/index.html) | 展示产业、收入和积累随时间变化；需重设2040起点和时间步长 |
| [钱的下一站：叙事与研究工作台](https://postai-inst.github.io/labs/projects/economic-narrative/index.html) | 把叙事、产业研究和解释时间轴组织在一起 |
| [AI乘数效应：交互图片画廊](https://postai-inst.github.io/labs/projects/ai-multiplier-gallery/index.html) | 为公共讨论提供解释图、来源与阅读结构，不作为经济引擎 |
| [中美K型分化研究工作台](https://postai-inst.github.io/labs/projects/us-china/index.html) | 比较技术扩散、劳动转型、资产所有权、公共分享和生活成本 |

比赛可以承继“三循环”的问题结构：**谁获得持续需求、谁积累可控制的生产资本、谁保有学习和创新能力。**还需新增可观测变量、明确分配规则，并说明不同价值选择如何影响排名。

历史乘数、消费倾向和成本下降比例不应直接进入公共宣传。会计关系、经验数据、行为假设、政策选择与模型输出应分开标注。中美比较工作台也不是GDP或实际可支配收入预测；部分外部数据适配仍属预留流程。

## 6. 适人性、身份与未来生活实验

[繁荣流向谁：社会生态位与经济闭环](https://postai-inst.github.io/labs/projects/social-ecology/index.html)与[异质而共生：后AI社会设计实验室](https://postai-inst.github.io/labs/projects/human-ecology/index.html)能够为人的异质处境、生活成本和制度选择提供分析语言；[谁教会机器知道轻重：思想剧场](https://postai-inst.github.io/labs/projects/dialogue-theatre/index.html)可把价值冲突转成可讨论的情境。它们都不等于已经验证的“适人性总分”。

公共算力与 **Self-Authorship（自我塑造）**可以成为这次挑战的重要继承方向：人是否有足够资源理解系统、选择不同生活道路、提出异议、拒绝优化目标，并在拒绝后仍可获得基本服务。这里是在提出制度问题，不是在宣称已有统一测量尺度。

| 生活实验资产 | 可以继承什么 | 需要保留的区别 |
| --- | --- | --- |
| [后AI游戏实验室](https://postai-inst.github.io/labs/projects/boardgame-lab/index.html) | 游戏入口、主持资料和体验组织 | 它是目录，不是单一规则引擎 |
| [十万个未来：未来已有人居住](https://postai-inst.github.io/labs/projects/boardgame-lab/games/fut100k/index.html) | 六幕合作建设、99张卡牌、生活后果与故事回声 | 原版本是2–4人桌游；改成赛事需重新映射规则和角色 |
| [后AI生活须知：本人仍在此处](https://postai-inst.github.io/labs/projects/boardgame-lab/games/postai-rules/index.html) | 调查、证据、身份与制度冲突 | 故事情节不能当作现实事实，沉浸体验与评测协议需分开 |
| [明天照常营业：早期原型 v0.1](https://postai-inst.github.io/labs/projects/tomorrow-open/index.html) | 4人、3轮、27卡的早期社区结构 | 目录标注尚未真人试玩，不能与99卡六幕版混用规则或宣称已验证 |

“未来生活实验”方法可以在两到三周过程中多次出现：每轮只改变有限条件，让同一角色经历技术改进、服务中断、规则调整、损失与恢复。记录的是取舍与判断更新，不应将少数参赛者的选择称作代表性民意。

对于S04，[FLUX LAB：磁感知六自由度解算](https://postai-inst.github.io/labs/projects/magnetic-glove/index.html)可用于讨论传感、位姿解算与不确定性，但它不是机器人劳动云，也不是经过验证的安全遥操作系统。劳动云的任务调度、责任、接管、有效工时和维修机制仍需本次新建。

## 7. 太空工业、文明与研究方法

[后AI文明探索图谱](https://postai-inst.github.io/labs/projects/civilization/index.html)连接虚构空间工厂、太阳系尺度、AI风险、控制窗口、机器意义和文明共存。目录已注明轨道采用教学近似，事件窗口与工厂模型包含显式假设；因此可继承问题结构和视觉组织，不能直接声称其输出是真实地月工业预测。

对地月工业，应分别检验质量自给、关键零件自给、能源自给、维护能力与经济可持续性。当地生产大量低价值材料，并不自动意味着能独立制造关键控制器、精密部件或维持可靠服务。

研究与公开解释还可以借用：

- [文明边界：后AI未来学工作台](https://postai-inst.github.io/labs/projects/futures-studio/index.html)：把阅读、证据和文明实验组织成参与者的入门路径。
- [集智未来学：第一批 37 页讲义](https://postai-inst.github.io/labs/projects/futures-reader/index.html)：作为历史讲义入口，材料日期与适用性需要重新检查。
- [PRAXIST：可演化研究系统](https://postai-inst.github.io/labs/projects/research-praxist/index.html)：记录改进提案、研究分支与证据边界。
- [PRAXIST · IceCube研究轨迹](https://postai-inst.github.io/labs/projects/praxist/index.html)：借鉴可追溯研究谱系的呈现方式；原记录可视化不等于新实验复现。
- [后AI系列信息图交互手册](https://postai-inst.github.io/labs/projects/infographic-guide/index.html)：组织研究问题、机制、证据与结论，帮助公开展示分清“现实资料”“2040设定”和“赛内观察”。

### 空间信息与生态场景中的继承边界

S07“现实分叉”以相互冲突的空间记录为题目。已有空间视觉资产可帮助解释位置、状态与依赖；来源真实性、内容时效、现场核验与行动依据仍需另外实现。签名有效、多个来源意见一致或图层更精细，都不能直接当作内容对应现实的证明。

S12“合成生物与生态公共品”承继合成细胞、资源闭环与长期责任的研究问题。当前没有已核验的独立合成细胞或生态仿真资产，本次只设计使用合成数据的数字治理模拟：比较证据审查、许可、监测预算、暂停、申诉和责任移交。既有技术讨论不证明2040情境能够实现；不开展湿实验，也不把撤销数字许可等同于环境后果立即逆转。

## 8. 七条仍须追索的研究线索

以下条目只继承概念与问题。没有确认到可直接部署的独立公开交付，不提供猜测下载链接，也不发布原始私人讨论材料。

| 历史线索 | 本次保留的机制 | 当前缺口 |
| --- | --- | --- |
| 机器人劳动云与有效劳动部署 | 产量、出货、存量、有效部署、可靠工时与等效劳动分开 | 没有已核验的独立劳动云应用；需新建任务和责任状态 |
| 四十亿人的物理资本与本地闭环 | 工业品、购买力、本地生产维护能力分别检查 | 既有表格与模型包尚未取得并审计；不能引用旧估值作为新预算 |
| 全球机器人、端侧智能与能源材料账本 | 把需求转成能源、材料、芯片和维护要求 | 缺少已核验公开可执行账本；储量、产能、回收与价格须分开 |
| 指数化太空工业与地月自举 | 运输、装配、能源、制造、维修和扩张闭环 | 尚无已核验独立地月工业仿真器 |
| 适人性 | 自主、尊严、可理解、退出、申诉、替代服务与实际生活改善 | 需声明价值选择及代表性限制，不能冒称已有验证量表 |
| 未来生活实验 | 分支生活切片、低负担选择、连续后果与判断更新 | 同名独立公开程序未核验；记录方式与研究用途需另行设计 |
| 轨道临界点 | 业务算力、跨星协调、本地飞行安全的分层失效与恢复 | 既有情景构想不是已交付沙盘，本次年份统一为2040 |

## 9. 本次新增与既有研究的分界

这次实际新增的是四层**设计**：

| 新增层 | 文件 | 与旧资产的关系 |
| --- | --- | --- |
| 2040统一世界 | [世界设定](01-world-2040.md) | 统一年份、实体和依赖，不静默改写原模型 |
| 十二场景与跨域事件 | [场景图谱](02-scenario-atlas.md)、[场景数据](../data/scenarios.json)、[事件数据](../data/events.json) | 把分散研究转成同一世界中的任务和后果 |
| 共同评测与未来沙盘接口 | [评测设计](06-evaluation.md)、[架构设计](08-sandbox-architecture.md) | 定义基线、提交、回放和恢复；接口尚待实现与验证 |
| 来源与假设分层 | [来源与假设登记](09-source-and-assumption-register.md)、本文件及[资产清单](../data/assets.json) | 给每次继承和新设定保留证据身份 |

公开传播可以说“基于后AI既有研究构建2040挑战框架”。当前不能说“已经整合完成全球工业—十万星座—机器人劳动云的联合仿真”，也不能说“已有数据证明某条2040世界线最可能发生”。

## 10. 如果下一阶段开始搬迁源码

### 10.1 现有源码保存方式

Labs 主分支不是全部项目文件。完整初始集合位于：

- [Release：v0.1.0-labs](https://github.com/PostAI-Inst/labs/releases/tag/v0.1.0-labs)
- [源码附件：postai-labs-source-20261124.zip](https://github.com/PostAI-Inst/labs/releases/download/v0.1.0-labs/postai-labs-source-20261124.zip)
- [归档清单 source-archive.json](https://github.com/PostAI-Inst/labs/blob/bb60f1662463fc892f39a3f5ff67c6b9738fcd58/source-archive.json)

元数据显示附件为 **282,140,610字节**，SHA-256 为：

```text
2f50ad2791eff62fd0b02235e26f752126114ce909c9566eeb732f9385366b5d
```

本轮只核对了清单和Release元数据的一致性，没有计算实际下载文件的哈希。未来需要先验证下载文件，再展开基线、覆盖选定主分支版本，并处理归档清单里的排除路径；不能只下载主分支后就判断项目源码缺失。

### 10.2 建议的复用顺序

1. **当前阶段：引用与机制继承。** 保持原入口，完成统一术语、赛题和来源登记。本仓库不承担旧项目托管。
2. **第一轮可运行原型：选择两条主链。** 先选轨道服务恢复与本地工业持续运行，挑出最小账本和状态机；先验证数值与状态转移，再接视觉。
3. **随后建立公共接口。** 给事件、权限、服务量、库存、任务、恢复与证据统一格式，允许多种实现；不强求把所有历史页面重写成一个前端。
4. **再加入跨域联动。** 证明一个服务降级确实改变工业任务、收入或人的选择，并能在相同输入下回放。

每次实际引入代码或素材，应记录原始文件路径、源提交或归档哈希、修改内容、依赖、许可证和验证结果。原仓库没有统一授予全部材料新的重用许可；保留第三方署名及各自许可。不得把来源说明换成一个覆盖所有内容的新许可证。

### 10.3 数值进入赛题前的最低要求

| 项目 | 需要记录 |
| --- | --- |
| 证据身份 | 实测、公开计划、历史假设、本次2040设定、模型输出或赛内观察 |
| 数量口径 | 存量与流量；容量与实际服务；产量与有效部署；收入与资本 |
| 单位和周期 | 功率与电量、价格基期、更新时间、建设及恢复时滞 |
| 不确定性 | 可接受范围、敏感变量、缺失数据与不可比较部分 |
| 版本 | 原入口、原版本、本次改动、复现步骤 |
| 对人的含义 | 谁承担成本、谁获得服务、谁能退出或申诉、什么后果没有被指标捕捉 |

历史定量估算在完成这些步骤以前，只能作为待核查线索。2040主文继承机制，不直接继承旧数值。

## 11. 可核验的公开来源

- [后AI Labs 首页](https://postai-inst.github.io/labs/)与[仓库](https://github.com/PostAI-Inst/labs)。
- [固定提交的项目目录](https://github.com/PostAI-Inst/labs/blob/bb60f1662463fc892f39a3f5ff67c6b9738fcd58/projects.json)：本文件中的原项目标题、路径、版本说明和目录状态。
- [固定提交的 README](https://github.com/PostAI-Inst/labs/blob/bb60f1662463fc892f39a3f5ff67c6b9738fcd58/README.md)：完整源码布局、构建方式、数据与许可边界。
- [迁移说明](https://github.com/PostAI-Inst/labs/blob/bb60f1662463fc892f39a3f5ff67c6b9738fcd58/MIGRATION.md)：工业化双核算稿、轨道多入口和不同桌游版本的区分。
- [归档清单](https://github.com/PostAI-Inst/labs/blob/bb60f1662463fc892f39a3f5ff67c6b9738fcd58/source-archive.json)与[Release](https://github.com/PostAI-Inst/labs/releases/tag/v0.1.0-labs)：完整初始源包及完整性元数据。
- [原桌游仓库](https://github.com/PostAI-Inst/boardgame-lab)：保留原项目归属；本轮没有另行审计该仓库的最新状态。

本文件不收录私人对话链接、账户信息、内部来源标识或未公开合同。后续核验和新增资产应更新机器清单的日期、状态与边界，而不是将“曾讨论过”自动改成“已经完成”。

