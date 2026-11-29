# 09｜来源、假设与可检验主张

[返回首页](../README.md) · [研究谱系](03-research-lineage.md) · [机器可读假设](../data/assumptions.json)

**登记日期：2026-11-29。** 本库包含事实引用、后AI既有模型、历史研究框架与本次2040情景设计。四者承担不同证据作用。来源更新后，需要保留旧版本并说明变更影响。

## 1. 四种证据地位

| 类型 | 可以怎样使用 | 不能自动推出什么 |
| --- | --- | --- |
| 公开可核对的事实或文档 | 支持产品、目录、方法和机制的具体陈述 | 未来规模、合作承诺或比赛模型已成立 |
| 已有研究模型与交互作品 | 复用问题、变量、机制、交互和明确条件下的结果 | 将参数预设或演示输出当作现实预测 |
| 历史研究框架 | 说明思想继承与待检验问题 | 声称已取得可运行源码或实证验证 |
| 本次2040假设与设计 | 构造任务、比较路径、提出可测量问题 | 声称该未来必然到来或具有已知概率 |

资产逐项状态见[assets.json](../data/assets.json)。`verified_catalogue`表示公开目录已核对；不代表线上应用、源代码和模型已完成审计。`historical_lead`表示可追踪的研究线索，`new_for_2040`表示本次提出的模块。

## 2. 后AI研究的一手入口

| 来源 | 当前可以支持的内容 | 本次核验边界 |
| --- | --- | --- |
| [Labs固定版本目录](https://github.com/PostAI-Inst/labs/blob/bb60f1662463fc892f39a3f5ff67c6b9738fcd58/projects.json) | 公开项目名称、入口、描述、目录状态与更新时间 | 核对目录，不把目录标记等同本次运行结果 |
| [Labs仓库](https://github.com/PostAI-Inst/labs)与[公开入口](https://postai-inst.github.io/labs/) | 后AI交互研究与游戏项目的归属和访问路径 | 本次未逐页运行；四个核心Pages入口读取未成功，均保留未复测状态 |
| [v0.1.0-labs源归档](https://github.com/PostAI-Inst/labs/releases/tag/v0.1.0-labs) | 完整基线的公开归档位置及元数据 | 已核对归档元数据；未下载大型ZIP、未迁移或审计源码 |

本次选择33个公开目录项目、7条历史框架与4项新增设计建立映射。44项是**本库资产索引条目数**，不是44个已经完成集成的应用。

## 3. 技术与研究机制的外部依据

以下来源支持有限机制或方法，不为整个2040世界提供真实性背书。

| 编号 | 一手来源 | 本库采用的有限结论 | 关联 |
| --- | --- | --- | --- |
| R01 | [NASA CARA：Close Approach Risk Assessment](https://www.nasa.gov/cara/step-2-close-approach-risk-assessment/) | 近遇需要结合状态不确定性和后果评估；近遇不等于碰撞 | S01 |
| R02 | [ESA：Space Environment Report 2026](https://www.esa.int/articles/esa-space-environment-report-2026) | 碎裂与后续碰撞会改变轨道环境；长期风险需要独立建模 | S01、S10 |
| R03 | [ESA：Reentry and Collision Avoidance](https://www.esa.int/articles/reentry-and-collision-avoidance) | 规避方案仍需要检查新的近遇风险，单主体动作不能视为天然改善整体 | S01 |
| R04 | [NOAA：Satellite Drag](https://www.spaceweather.gov/impacts/satellite-drag) | 空间天气可改变高层大气密度与轨道阻力；环境不确定性不只来自攻击 | S01、S07 |
| R05 | [McNerney等：How production networks amplify economic growth](https://pmc.ncbi.nlm.nih.gov/articles/PMC8740592/) | 生产网络结构与技术改进传播可以进入经济分析 | S02、S03、S05 |
| R06 | [Metzger等：Affordable, Rapid Bootstrapping of the Space Industry and Solar System Civilization](https://ascelibrary.com/doi/10.1061/%28ASCE%29AS.1943-5525.0000236) | 工业自举、资源和依赖可以作为空间工业的条件性研究问题 | S03、S10 |
| R07 | [UNIDO Industrial Development Report 2026](https://www.unido.org/idr/idr2026) | 工业发展可以从包容性、可持续性和韧性等维度组织研究 | S02、S06 |
| R08 | [联合国SDG7能源进展入口](https://www.un.org/en/energy/page/sdg7-progress-and-info) | 能源可及性与可负担性需要纳入发展条件 | S02、S06、S09 |

R05不证明AI必然带来某一增长率；R06属于模型和设想，不能证明自主复制的空间工业已经实现。R07、R08不提供“40亿人”这一研究规模的官方统计定义。

## 4. 赛制与评测的方法来源

| 来源 | 借鉴内容 | 采用方式 |
| --- | --- | --- |
| [NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) | 治理、情境识别、测量和管理 | 组织承诺、证据与责任；不宣称取得NIST认证 |
| [Apart Research AI Control Hackathon](https://apartresearch.com/sprints/ai-control-hackathon-2026-03-20-to-2026-03-22) | 方法、结果、局限及既有工作披露 | 将报告与复测纳入提交 |
| [AI Village GRT2](https://grt.aivillage.org/announcement) | 用可复现的评估与报告理解失败 | 对照、多实例与修复回放 |
| [UK Futures Toolkit](https://www.gov.uk/government/publications/futures-toolkit-for-policy-makers-and-analysts/the-futures-toolkit-html) | 多种未来、情景比较与压力测试 | 比较不同制度和资源条件，不强制单一结局 |
| [FHWA演练与复盘术语](https://ops.fhwa.dot.gov/publications/fhwahop12050/app.htm) | 事件注入、观察、复盘与改进责任 | 将叙事事件连接状态变化、负责人和期限 |

本库采用后AI既有“未来生活实验”中的低负担参与、多分支、具体生活处境与研究反思原则。参与记录若用于研究，应另行明确用途与同意；角色扮演结果不自动代表真实群体。

## 5. 产品、社区与日历事实

- [卧安产品中心](https://www.onerobot.com/cn/products/)用于核对机械臂与夹爪产品称谓；公开产品不等于设备借用、软件开放或赛事支持已经成立。
- [中美联泰大都会人寿公司概况](https://cmsorg.metlife.com.cn/about-us/company-info/company-info)用于核对主体和业务范围；本活动提议风险研究合作，不据此承诺特定财产或航天承保。
- [丰图地图服务](https://open-platform.sf-express.com/product/ft-map-services)用于确认公开服务方向；测试账号、额度与数据许可需单独落实。
- [muShenzhen活动页](https://luma.com/the-bbum)所列活动期为2026年11月29日至12月18日；跨年场地和参与人员不能从这段活动期推定。
- [SZDIY工具列表](https://szdiy.org/tools)用于了解公开工具与访问条件；社区设备不自动成为比赛可用资源。

本库没有已签署的合作或已批准的预算清单。联络进展以工作组补充的记录为准。

## 6. 关键假设与核算纪律

### 十万颗轨道算力卫星

这是2040规模假设，允许异构能力和不同轨道群组。卫星数量、额定计算能力、有效计算量、能源功率、在轨质量、服务可用性、可机动比例和授权状态必须分开。业务层失效不会自动赋予飞控权限；轨道安全层失效也不会自动生成碎片。

事件链分别记录：信息可信度、协调、机动能力、近遇、碰撞、碎裂、长期环境变化。前一项提高风险的条件需要写明，不能用剧情直接替代机制。

### 四十亿人的工业化

“40亿”是后AI研究的量级，不是官方群体、单一地区或制造业就业人数。发展状态按地方模块分别描述，不预设2040年已达成目标。

分别测量生产、维修、改进和复制；另列收入、公共服务、学习、产权与地方控制。产能不等于产量，产量不等于收入，收入均值不等于广泛受益；进口减少与关键功能自主也不是同一个指标。

### 旧参数与模型版本

历史讨论曾出现3MW、30吨、5年寿命、每年新增100GW等轨道工程预设。本库只把它们保留为**待核查的历史线索**，未将其启用为2040默认参数。启用前需找到源模型版本，确认功率是IT功率还是整星/设施功率、质量边界、寿命含义和建设能力约束。

不同轨道高度方案、工业化核算稿及资金流模型必须保留独立版本。禁止把一份模型的低成本、另一份模型的高性能与第三份模型的理想利用率直接拼接。

### 单位与分母

- GW是功率，TWh是一定时间内的能量；换算需要利用时长和效率口径。
- 年新增量、累计投产量、仍在役存量、有效产能和已完成任务分别记录。
- 机器人出货、在役、有效部署与劳动当量分别记录；计入监督、维护和支持人时。
- 算力比较需写明任务、精度、硬件和服务条件；设备数量不能直接替代有效服务。
- 成本、价格、现金支出、收入、利润、估值和福利分别建账。
- 压力测试故意提高异常比例，其失败频率不能直接变成现实年损失、保费或承保概率。

## 7. 新主张如何加入

每个新增数字或结论至少包含：主张、来源或明确假设、单位、时间、模型版本、适用对象、不确定性、可以支持的判断及不能支持的判断。没有来源的未来参数可以作为情景变量，但必须允许调整和敏感性比较。

具体参数与场景引用存于[assumptions.json](../data/assumptions.json)。开赛冻结后修改参数，需升级版本并说明受影响的基线、事件与成绩；不得在比赛中静默改变口径。
