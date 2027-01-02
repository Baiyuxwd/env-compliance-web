// 多法域环境法规要点库（非中国法域）。
// 说明：以下条目为官方公开资料的结构化摘要，不是逐字条文；法规可能修订，
// 请始终以官方现行有效文本为准。中国法域条包在文件末尾由 LAW_ENTRIES 组装。

import { LAW_ENTRIES, SOURCES, CODE_INFO, DISCLAIMER } from './data.js';
import { CN_LAW_EN } from './laws-cn-en.js';

const e = (id, source, article, law, lawZh, title, titleZh, topic, topicZh, text, textZh) => ({
  id, source, article, law, lawZh, title, titleZh, topic, topicZh, text, textZh,
});

export const EU_MEMBER_STATES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
];

/* ------------------------------ United States ------------------------------ */

const US_ENTRIES = [
  e('us-caa-naaqs', 'caa', 'CAA §109 / Title I', 'Clean Air Act', '美国《清洁空气法》', 'National Ambient Air Quality Standards (NAAQS)', '国家环境空气质量标准（NAAQS）', 'air', '空气', 'EPA sets NAAQS for six criteria pollutants (ozone, particulate matter, carbon monoxide, sulfur dioxide, nitrogen dioxide and lead). States adopt implementation plans (SIPs) and operate monitoring and permitting programs to attain and maintain the standards.', '美国环保署（EPA）为六项常规污染物（臭氧、颗粒物、一氧化碳、二氧化硫、二氧化氮和铅）制定国家环境空气质量标准（NAAQS）。各州通过州实施计划（SIP）落实，并开展监测与许可管理，以达标并维持标准。'),
  e('us-caa-permit', 'caa', 'CAA Title I / Title V', 'Clean Air Act', '美国《清洁空气法》', 'New Source Review and operating permits', '新源审查与运行许可', 'air permit', '空气许可', 'Major stationary sources must obtain preconstruction permits under New Source Review (including Prevention of Significant Deterioration in attainment areas) and Title V operating permits. Permits incorporate emission limits, monitoring, recordkeeping and reporting conditions.', '重大固定源须依据新源审查制度（达标区包括“防止显著恶化”PSD 审查）取得建设前许可，并取得 Title V 运行许可。许可证载明排放限值、监测、记录和报告等条件。'),
  e('us-cwa-npdes', 'cwa', 'CWA §402', 'Clean Water Act', '美国《清洁水法》', 'NPDES discharge permits', 'NPDES 排放许可', 'water discharge', '水污染物排放', 'Point source discharges of pollutants into waters of the United States require a National Pollutant Discharge Elimination System (NPDES) permit, which sets effluent limits, monitoring and reporting requirements and, where applicable, stormwater controls.', '点源向美国水域排放污染物须取得国家污染物排放消除系统（NPDES）许可。许可规定出水限值、监测与报告要求，并视情况规定雨水控制措施。'),
  e('us-cwa-tmdl', 'cwa', 'CWA §303(d)', 'Clean Water Act', '美国《清洁水法》', 'Water quality standards and TMDLs', '水质标准与最大日负荷总量（TMDL）', 'water quality', '水质', 'States establish designated uses and numeric or narrative water quality criteria. For impaired waters that do not meet standards, a Total Maximum Daily Load (TMDL) allocates pollutant loads among sources and informs permit limits and restoration plans.', '各州设定水体指定用途及水质数值或描述性标准。对未达标的受损水体，须制定最大日负荷总量（TMDL），在各类污染源间分配负荷，并作为许可限值和修复计划的依据。'),
  e('us-rcra-hw', 'rcra', 'RCRA Subtitle C', 'Resource Conservation and Recovery Act', '美国《资源保护和回收法》', 'Hazardous waste cradle-to-grave controls', '危险废物全生命周期管理', 'waste', '固废与危废', 'RCRA Subtitle C regulates hazardous waste from generation through transport, treatment, storage and disposal. Generators, transporters and treatment/storage/disposal facilities have identification, manifest, recordkeeping, reporting and permit or interim-status obligations.', 'RCRA 第三分编对危险废物从产生、运输、处理、贮存到处置实施全生命周期管理。产生者、运输者及处理/贮存/处置设施须履行识别、联单、记录保存、报告以及许可或临时状态义务。'),
  e('us-rcra-solid', 'rcra', 'RCRA Subtitle D', 'Resource Conservation and Recovery Act', '美国《资源保护和回收法》', 'Non-hazardous solid waste', '非危险固体废物', 'waste', '固废与危废', 'Subtitle D addresses non-hazardous solid waste management, primarily through state and tribal plans and federal criteria for landfills and other disposal facilities. States may impose additional permitting, siting and operating requirements.', 'RCRA 第四分编规范非危险固体废物管理，主要通过州/部落规划以及针对填埋场等处置设施的联邦准则实施。各州可增设许可、选址和运行要求。'),
  e('us-cercla', 'cercla', 'CERCLA §§103, 107', 'Comprehensive Environmental Response, Compensation, and Liability Act', '美国《综合环境反应、赔偿与责任法》（超级基金法）', 'Release reporting and cleanup liability', '泄漏报告与清理责任', 'emergency / liability', '应急与责任', 'Releases of hazardous substances above reportable quantities must be reported to federal, state and local authorities. CERCLA imposes strict, joint and several liability on current and former owners/operators and other responsible parties for response costs and natural resource damages.', '危险物质泄漏超过报告量时，须向联邦、州及地方主管部门报告。CERCLA 对现任及前任所有者/经营者等责任方就清理费用和自然资源损害承担严格、连带责任。'),
  e('us-nepa', 'nepa', 'NEPA §102', 'National Environmental Policy Act', '美国《国家环境政策法》', 'Environmental review of major federal actions', '重大联邦行动的环境审查', 'eia', '环境影响评价', 'Before committing to a major federal action significantly affecting the environment, agencies prepare an environmental impact statement (EIS) or environmental assessment (EA). NEPA was amended in 2023 to streamline procedures, including statutory time limits and page limits, and requires consideration of environmental justice and climate-related effects.', '联邦机构在实施可能显著影响环境的重大联邦行动前，须编制环境影响报告书（EIS）或环境评估（EA）。2023 年修正案简化了程序，规定了法定时限和篇幅限制，并要求考虑环境正义与气候相关影响。'),
  e('us-epcra', 'epcra', 'EPCRA §§302–304, 313', 'Emergency Planning and Community Right-to-Know Act', '美国《应急规划与社区知情权法》', 'Emergency planning, release notification and TRI', '应急规划、泄漏通知与有毒物质排放清单', 'emergency / disclosure', '应急与信息披露', 'EPCRA requires emergency planning for extremely hazardous substances, immediate notification of certain releases, and annual Toxics Release Inventory (TRI) reporting on toxic chemical releases and waste management by covered facilities.', 'EPCRA 要求针对剧危险物质制定应急规划、对特定泄漏立即通知，并要求纳入范围的企业每年提交有毒物质排放清单（TRI），报告有毒化学品释放和废物管理情况。'),
  e('us-sdwa', 'sdwa', 'SDWA', 'Safe Drinking Water Act', '美国《安全饮用水法》', 'Drinking water standards and monitoring', '饮用水标准与监测', 'drinking water', '饮用水', 'EPA sets National Primary Drinking Water Regulations (maximum contaminant levels or treatment techniques) for public water systems. Systems must monitor, report, notify the public of violations and meet operator certification and source water protection requirements.', 'EPA 为公共供水系统制定国家一级饮用水法规（最大污染物浓度或处理技术）。供水系统须开展监测、报告、向公众通报违规情况，并满足操作人员认证与水源保护要求。'),
  e('us-ira-methane', 'ira', 'IRA 2022 §60113', 'Inflation Reduction Act of 2022', '美国《2022 年通胀削减法案》', 'Methane Emissions Reduction Program', '甲烷减排计划（Waste Emissions Charge）', 'climate / carbon', '气候与碳', 'The Inflation Reduction Act created the Methane Emissions Reduction Program, including a Waste Emissions Charge on petroleum and natural gas facilities that report emissions above statutory thresholds, alongside methane monitoring and mitigation funding. Annual thresholds, exemptions and fee levels are set by statute and may be affected by later EPA rulemaking.', '《2022 年通胀削减法案》设立了甲烷减排计划，对报告排放量超过法定门槛的石油和天然气设施征收“废物排放费”，并提供甲烷监测与减排资金。年度门槛、豁免及费率由法律规定，并可能受后续 EPA 规章调整。'),
];

/* ---------------------------------- Europe ---------------------------------- */

const EU_ENTRIES = [
  e('eu-climate-law', 'eu-climate', 'Regulation (EU) 2021/1119', 'European Climate Law', '《欧洲气候法》', 'EU climate targets and adaptation', '欧盟气候目标与适应', 'climate', '气候', 'The European Climate Law makes the 55% net greenhouse gas reduction target for 2030 (against 1990) and climate neutrality by 2050 binding. It establishes an EU-wide greenhouse gas budget and requires Member States to adopt adaptation strategies and report progress.', '《欧洲气候法》将 2030 年温室气体净排放较 1990 年减少 55% 的目标，以及 2050 年实现气候中和的目标确立为具有法律约束力的目标。法律还设立了欧盟温室气体预算，要求成员国制定适应战略并报告进展。'),
  e('eu-ets', 'eu-ets', 'Directive 2003/87/EC', 'EU Emissions Trading System (EU ETS) Directive', '欧盟碳排放交易体系指令', 'EU ETS cap-and-trade', '欧盟碳排放交易体系', 'carbon market', '碳市场', 'The EU ETS caps greenhouse gas emissions from electricity and heat generation, energy-intensive industry, aviation and maritime transport, and allows trading of emission allowances. The cap declines over time; free allocation is progressively reduced and is linked to carbon leakage protection such as the CBAM. Operators must surrender sufficient allowances for verified emissions.', '欧盟碳排放交易体系对发电与供热、能源密集型工业、航空和海运的温室气体排放设定总量上限，并允许配额交易。配额总量逐步下降，免费分配逐步减少，并与碳边境调节机制（CBAM）等碳泄漏保护相衔接。受控设施须就经核查的排放清缴足够配额。'),
  e('eu-cbam', 'eu-cbam', 'Regulation (EU) 2023/956', 'Carbon Border Adjustment Mechanism (CBAM) Regulation', '碳边境调节机制条例', 'CBAM definitive regime from 2026', '碳边境调节机制（CBAM）', 'carbon / trade', '碳与贸易', 'CBAM addresses carbon leakage by requiring EU importers of certain carbon-intensive goods (cement, iron and steel, aluminium, fertilisers, electricity and hydrogen) to report embedded emissions and, from 2026, surrender CBAM certificates. The transitional reporting period ran from October 2023 to the end of 2025.', 'CBAM 旨在防止碳泄漏，要求进口特定碳密集型产品（水泥、钢铁、铝、化肥、电力、氢）的欧盟进口商报告隐含排放，并自 2026 年起清缴 CBAM 证书。过渡期报告阶段为 2023 年 10 月至 2025 年底。'),
  e('eu-ied', 'eu-ied', 'Directive 2024/1785', 'Industrial Emissions Directive (recast)', '《工业排放指令》（重铸）', 'Integrated permits and BAT-based limits', '综合许可与最佳可行技术限值', 'industrial emissions', '工业排放', 'The recast Industrial Emissions Directive sets integrated permitting for large industrial installations and certain livestock and mining activities. Permit conditions are based on Best Available Techniques (BAT), emission limit values, environmental management and inspection requirements, with a strengthened pollution prevention and circularity approach.', '重铸的《工业排放指令》对大型工业设施以及特定畜禽养殖和采矿活动实行综合许可。许可条件以最佳可行技术（BAT）、排放限值、环境管理和检查要求为基础，并强化污染预防和循环利用导向。'),
  e('eu-batteries', 'eu-batteries', 'Regulation (EU) 2023/1542', 'Batteries Regulation', '《欧盟电池与废电池法规》', 'Battery sustainability and due diligence', '电池可持续性与尽职调查', 'product / waste', '产品与废弃物', 'The Batteries Regulation covers the full battery life cycle and introduces carbon footprint declarations, recycled content thresholds, performance and durability rules, labelling, extended producer responsibility, due diligence for raw materials and a battery passport. Requirements phase in over several years.', '《欧盟电池与废电池法规》覆盖电池全生命周期，引入碳足迹声明、再生材料比例门槛、性能与耐久性要求、标签、生产者责任延伸、原材料尽职调查以及电池护照等制度，各项要求分阶段施行。'),
  e('eu-espr', 'eu-espr', 'Regulation (EU) 2024/1781', 'Ecodesign for Sustainable Products Regulation (ESPR)', '《可持续产品生态设计法规》', 'Ecodesign and digital product passport', '生态设计与数字产品护照', 'product / circular economy', '产品与循环经济', 'The ESPR establishes a framework for ecodesign requirements across product groups, including durability, repairability, energy efficiency, recycled content and a Digital Product Passport. Product-specific rules are adopted via delegated acts under the ESPR working plan.', 'ESPR 为各类产品建立生态设计要求的框架，涵盖耐久性、可维修性、能效、再生材料含量及数字产品护照。具体产品规则通过授权法案并根据 ESPR 工作计划制定。'),
  e('eu-wfd', 'eu-wfd', 'Directive 2000/60/EC', 'Water Framework Directive', '《水框架指令》', 'River basin management and good status', '流域管理与良好状态', 'water', '水环境', 'The Water Framework Directive requires river basin management plans, programmes of measures and the achievement of good ecological and chemical status for surface waters and good quantitative and chemical status for groundwater, subject to exemptions. It also requires public participation and cost recovery for water services.', '《水框架指令》要求制定流域管理计划和措施方案，实现地表水良好生态与化学状态、地下水良好水量与化学状态（可适用豁免），并要求公众参与和水服务成本回收。'),
  e('eu-aqd', 'eu-aqd', 'Directive (EU) 2024/2881', 'Ambient Air Quality Directive (recast)', '《环境空气质量指令》（重铸）', 'Revised EU ambient air quality standards', '修订后的欧盟环境空气质量标准', 'air', '空气', 'The recast Ambient Air Quality Directive strengthens limit values and target values for key air pollutants, aligns monitoring and modelling, and requires air quality plans where standards are exceeded. Member States must transpose the directive by 11 December 2026; the new limit values apply from 1 January 2030.', '重铸的《环境空气质量指令》收紧了主要空气污染物的限值和目标值，改进了监测与模型评估，并要求在超标地区制定空气质量计划。成员国须在 2026 年 12 月 11 日前完成转化，新限值自 2030 年 1 月 1 日起适用。'),
  e('eu-eia', 'eu-eia', 'Directive 2011/92/EU', 'Environmental Impact Assessment Directive', '《环境影响评价指令》', 'EIA for projects', '项目环境影响评价', 'eia', '环境影响评价', 'Projects listed in the EIA Directive that are likely to have significant effects on the environment must undergo an environmental impact assessment before development consent. The process covers screening, scoping, environmental reports, public consultation and reasoned decision-making.', '列入《环境影响评价指令》附件且可能对环境产生显著影响的项目，须在取得开发许可前进行环境影响评价，包括筛选、范围界定、环境报告、公众咨询及说明理由的决策。'),
];

/* ----------------------------------- UK ------------------------------------ */

const UK_ENTRIES = [
  e('uk-environment-act', 'uk-ea', 'Environment Act 2021', 'Environment Act 2021', '英国《2021 年环境法》', 'Environmental principles, targets and BNG', '环境原则、目标与生物多样性净增益', 'framework', '环境框架', 'The Environment Act 2021 provides the post-Brexit environmental governance framework for England and reserved matters, including environmental principles, legally binding targets, the Office for Environmental Protection, biodiversity net gain, extended producer responsibility, deposit return schemes and water reform.', '《2021 年环境法》为英格兰及中央保留事项建立脱欧后的环境治理框架，内容包括环境原则、法定目标、环境署监督机构（OEP）、生物多样性净增益、生产者责任延伸、押金返还制度和水改革。'),
  e('uk-climate-act', 'uk-cca', 'Climate Change Act 2008 (2050 Target Amendment) Order 2019', 'Climate Change Act 2008', '英国《2008 年气候变化法》', 'Net zero and carbon budgets', '净零目标与碳预算', 'climate', '气候', 'The Climate Change Act requires the UK to meet carbon budgets and provides a duty on the Government to achieve net zero greenhouse gas emissions by 2050 (as amended in 2019). The Climate Change Committee advises on budgets and the Government must report on adaptation and progress.', '《气候变化法》要求英国履行碳预算义务，并规定政府须在 2050 年前实现温室气体净零排放（2019 年修正案）。气候变化委员会就碳预算提供建议，政府须报告适应进展。'),
  e('uk-esr', 'uk-ccc', 'Sixth Carbon Budget', 'Carbon Budgets Order 2020 (Sixth Carbon Budget)', '英国《2020 年碳预算令》（第六个碳预算）', 'Sixth carbon budget: 78% reduction by 2035', '第六个碳预算：2035 年减排 78%', 'climate', '气候', 'The sixth carbon budget requires UK greenhouse gas emissions to be reduced by 78% by 2035 compared with 1990 levels (including international aviation and shipping), setting the pathway to net zero by 2050.', '第六个碳预算要求英国温室气体排放到 2035 年较 1990 年水平减少 78%（包括国际航空和航运），为 2050 年净零铺路。'),
  e('uk-permitting', 'uk-epr', 'Environmental Permitting (England and Wales) Regulations 2016', 'Environmental Permitting (England and Wales) Regulations 2016', '英国《2016 年环境许可（英格兰和威尔士）条例》', 'Environmental permits', '环境许可', 'industrial emissions', '工业排放与废物', 'The regulations require an environmental permit for specified regulated facilities and activities (including installations, waste operations and mobile plant) in England and Wales. Permits contain operating conditions based on Best Available Techniques, emission limits, monitoring, recordkeeping and reporting, and are subject to enforcement and variation.', '该条例要求英格兰和威尔士的特定受管制设施和活动（包括工业设施、废物作业和移动设备）取得环境许可。许可载明基于最佳可行技术的运行条件、排放限值、监测、记录和报告要求，并接受执法和变更管理。'),
  e('uk-waste', 'uk-waste', 'Waste (England and Wales) Regulations 2011', 'Waste (England and Wales) Regulations 2011', '英国《2011 年废物（英格兰和威尔士）条例》', 'Waste hierarchy, permits and duty of care', '废物层级、许可与注意义务', 'waste', '固废与危废', 'The Waste Regulations 2011 implement the waste hierarchy and require waste collection and management to be authorized (by permit or registration). Producers, holders, carriers and brokers must apply the duty of care, keep records and ensure proper transfer to authorized facilities.', '《2011 年废物条例》实施废物层级，并要求废物收集与管理取得许可或登记。废物产生者、持有者、承运者和经纪人须履行注意义务、保存记录，并确保转移至经授权设施。'),
  e('uk-water', 'uk-water', 'Water Resources Act 1991', 'Water Resources Act 1991', '英国《1991 年水资源法》', 'Abstraction licensing and water pollution offences', '取水许可与水污染违法', 'water', '水环境', 'The Water Resources Act 1991 regulates abstraction of water from inland and underground sources through licences and contains offences for polluting controlled waters. The Environment Agency enforces consent conditions, monitoring and remediation requirements.', '《1991 年水资源法》通过许可制度规范从内陆和地下水源取水，并规定污染受控水体的违法行为。环境署负责执行许可条件、监测与修复要求。'),
  e('uk-epa', 'uk-epa1990', 'Environmental Protection Act 1990', 'Environmental Protection Act 1990', '英国《1990 年环境保护法》', 'Contaminated land and statutory nuisance', '污染土地与法定妨害', 'land / nuisance', '土壤与妨害', 'The Environmental Protection Act 1990 contains the contaminated land regime (Part IIA), statutory nuisance provisions and waste management controls. Local authorities identify contaminated land, require remediation and can serve abatement notices for statutory nuisances.', '《1990 年环境保护法》包含污染土地制度（第 IIA 部分）、法定妨害条款和废物管理控制。地方主管部门负责识别污染土地、要求修复，并可就法定妨害发出减排/消除通知。'),
  e('uk-ets', 'uk-ets', 'Greenhouse Gas Emissions Trading Scheme Order 2020', 'UK Emissions Trading Scheme Order 2020', '英国《2020 年温室气体排放交易计划令》', 'UK Emissions Trading Scheme', '英国碳排放交易体系', 'carbon market', '碳市场', 'The UK ETS Order establishes a cap-and-trade scheme covering energy-intensive industry, power generation, aviation and maritime transport. Operators must hold and surrender allowances for reportable emissions; the scheme is administered by the UK ETS Authority with a declining cap.', '该命令建立了覆盖能源密集型工业、发电、航空和海运的总量控制与交易体系。运营者须为应报告的排放持有并清缴配额；该体系由英国 ETS 主管机构管理，配额总量逐步下降。'),
];

/* ---------------------------------- Japan ---------------------------------- */

const JP_ENTRIES = [
  e('jp-basic', 'jp-basic', 'Act No. 91 of 1993', 'Basic Environment Act', '日本《环境基本法》', 'Basic principles and Environmental Basic Plan', '基本原则与环境基本计划', 'framework', '环境框架', 'The Basic Environment Act sets out the principles of sustainable development and environmental protection, the responsibilities of the State, local governments, businesses and citizens, and mandates the Environmental Basic Plan and environmental reporting.', '《环境基本法》确立可持续发展与环境保护原则，规定国家、地方公共团体、企业和国民的责任，并要求制定环境基本计划及开展环境报告。'),
  e('jp-climate', 'jp-climate', 'Act No. 117 of 1998', 'Act on Promotion of Global Warming Countermeasures', '日本《全球变暖对策推进法》', 'Climate plans and business reporting', '气候计划与企业报告', 'climate', '气候', 'The Act establishes the framework for national and local government plans to reduce greenhouse gas emissions and requires large emitters to report emissions and prepare reduction plans. It has been amended repeatedly to strengthen decarbonization measures, including the promotion of a decarbonized society.', '该法为国家及地方政府制定温室气体减排计划提供框架，要求大型排放者报告排放并制定减排计划。该法经多次修订以强化脱碳措施，包括推进脱碳社会建设。'),
  e('jp-air', 'jp-air', 'Air Pollution Control Act', 'Air Pollution Control Act', '日本《大气污染防治法》', 'Ambient and emission standards for air pollutants', '大气环境标准与排放标准', 'air', '空气', 'The Act sets ambient environmental standards and emission standards for soot, smoke, volatile organic compounds and other air pollutants, and requires designated factories to notify, monitor and report emissions. Prefectures may set stricter standards.', '该法针对烟尘、挥发性有机物等大气污染物规定环境标准与排放标准，并要求指定工厂进行申报、监测和报告排放。都道府县可制定更严格的标准。'),
  e('jp-water', 'jp-water', 'Water Pollution Control Act', 'Water Pollution Control Act', '日本《水污染防治法》', 'Effluent standards and monitoring', '排放标准与监测', 'water', '水环境', 'The Act establishes national effluent standards for harmful substances and BOD/COD, requires specified facilities to report and monitor discharges, and allows prefectures to impose additional standards. It also covers groundwater pollution and designated water areas.', '该法规定有害物质及 BOD/COD 的国家排放标准，要求特定设施申报并监测排放，并允许都道府县追加更严格标准。法律还涉及地下水污染和指定水域。'),
  e('jp-waste', 'jp-waste', 'Waste Management and Public Cleansing Act', 'Waste Management and Public Cleansing Act', '日本《废弃物处理及清扫法》', 'Waste classification, permits and manifests', '废弃物分类、许可与联单', 'waste', '固废与危废', 'The Act governs municipal and industrial waste, sets treatment standards, and requires permits for industrial waste collectors, transporters and disposers. Generators must properly manage waste, use manifests for specified industrial waste and comply with landfill and incineration requirements.', '该法规范一般废弃物和产业废弃物，规定处理标准，并要求产业废弃物收集、运输和处置企业取得许可。排放企业须妥善管理废弃物，对指定产业废弃物使用联单，并遵守填埋和焚烧要求。'),
  e('jp-eia', 'jp-eia', 'Environmental Impact Assessment Act', 'Environmental Impact Assessment Act', '日本《环境影响评价法》', 'EIA for large projects', '大型项目环境影响评价', 'eia', '环境影响评价', 'The Act requires environmental impact assessment for certain large-scale development projects specified by law (such as roads, dams, power plants and industrial sites). The process includes screening, scoping, environmental impact statements, public hearings and consultation with local governments.', '该法要求法定的大型开发项目（如道路、水坝、电厂和工业场地）开展环境影响评价，程序包括筛选、范围界定、环境影响报告书、公众听证及与地方政府协商。'),
];

/* ---------------------------------- Canada --------------------------------- */

const CA_ENTRIES = [
  e('ca-cepa', 'ca-cepa', 'CEPA 1999', 'Canadian Environmental Protection Act, 1999', '加拿大《1999 年环境保护法》', 'Pollution prevention, toxic substances and emergencies', '污染预防、有毒物质与环境应急', 'framework', '环境框架', 'CEPA 1999 is Canada’s primary federal pollution prevention law. It covers toxic substances assessment and management, release reporting, environmental emergencies, waste and fuels, and was amended by the Strengthening Environmental Protection for a Healthier Canada Act (2023) to modernize its approach, including a right to a healthy environment.', 'CEPA 1999 是加拿大联邦污染预防的主要法律，涵盖有毒物质评估与管理、排放报告、环境应急、废物和燃料等。2023 年《加强环境保护、促进加拿大更健康法》对其修订，推动方法现代化，并纳入享有健康环境的权利。'),
  e('ca-iaa', 'ca-iaa', 'Impact Assessment Act', 'Impact Assessment Act', '加拿大《影响评估法》', 'Federal impact assessments for designated projects', '指定项目联邦影响评估', 'eia', '环境影响评价', 'The Impact Assessment Act establishes a federal impact assessment process for designated projects. It assesses positive and negative environmental, economic, social, cultural and health effects, including impacts on Indigenous peoples and rights, and informs federal decision-making.', '《影响评估法》为指定项目建立联邦影响评估程序，评估环境、经济、社会、文化和健康方面的积极与消极影响（包括对原住民及其权利的影响），并作为联邦决策依据。'),
  e('ca-ggppa', 'ca-ggppa', 'S.C. 2018, c. 12, Part 5', 'Greenhouse Gas Pollution Pricing Act', '加拿大《温室气体污染定价法》', 'Federal carbon pollution pricing', '联邦碳污染定价', 'climate / carbon', '气候与碳', 'The Act establishes a federal carbon pollution pricing system consisting of a fuel charge on fossil fuels and an Output-Based Pricing System (OBPS) for large industrial emitters. Provinces and territories may use their own systems if they meet federal stringency benchmarks.', '该法建立联邦碳污染定价体系，包括对化石燃料的燃料费以及针对大型工业排放者的产出基准定价制度（OBPS）。省和地区可实施符合联邦严格性基准的自有体系。'),
  e('ca-fisheries', 'ca-fisheries', 'Fisheries Act', 'Fisheries Act', '加拿大《渔业法》', 'Fish and fish habitat protection', '鱼类及鱼类栖息地保护', 'water / habitat', '水生态', 'The Fisheries Act prohibits the harmful alteration, disruption or destruction of fish habitat and the deposit of deleterious substances into waters frequented by fish, subject to regulations and authorizations. Projects must avoid, mitigate or offset impacts on fish and fish habitat.', '《渔业法》禁止有害改变、干扰或破坏鱼类栖息地，以及向鱼类水域沉积有害物质（受法规和授权约束）。项目须避免、减缓或补偿对鱼类及栖息地的影响。'),
  e('ca-sara', 'ca-sara', 'S.C. 2002, c. 29', 'Species at Risk Act', '加拿大《濒危物种法》', 'Species listing, recovery and critical habitat', '物种列入、恢复与关键栖息地', 'biodiversity', '生物多样性', 'SARA protects wildlife species at risk, their individuals and their critical habitat. It provides for species assessment and listing, recovery strategies and action plans, protection orders, and prohibits certain harmful activities affecting listed species.', 'SARA 保护濒危野生动物、其个体及关键栖息地，包括物种评估与列入、恢复战略和行动计划、保护令，并禁止影响列入物种的特定有害活动。'),
];

/* --------------------------------- Australia ------------------------------- */

const AU_ENTRIES = [
  e('au-epbc', 'au-epbc', 'EPBC Act 1999', 'Environment Protection and Biodiversity Conservation Act 1999', '澳大利亚《1999 年环境保护和生物多样性保护法》', 'Matters of national environmental significance', '国家重要环境事项', 'eia', '环境影响评价', 'The EPBC Act requires approval for actions that have, will have, or are likely to have a significant impact on matters of national environmental significance (including world and national heritage, Ramsar wetlands, listed species, migratory species and the Great Barrier Reef). Controlled actions undergo referral, assessment and approval.', 'EPBC 法要求对已产生、将产生或可能对“国家重要环境事项”（包括世界和国家遗产、拉姆萨尔湿地、列入物种、迁徙物种和大堡礁）产生显著影响的行动取得批准。受控行动须经申报、评估和审批。'),
  e('au-nger', 'au-nger', 'NGER Act 2007', 'National Greenhouse and Energy Reporting Act 2007', '澳大利亚《2007 年国家温室气体和能源报告法》', 'Mandatory greenhouse and energy reporting', '强制温室气体与能源报告', 'carbon / reporting', '碳与报告', 'The NGER Act requires controlling corporations that meet annual thresholds to report greenhouse gas emissions, energy production and energy consumption to the Clean Energy Regulator. Reported data underpins the Safeguard Mechanism and national accounts.', 'NGER 法要求达到年度门槛的控股企业向清洁能源监管局报告温室气体排放、能源生产和能源消耗。报告数据是保障机制和国家核算的基础。'),
  e('au-safeguard', 'au-safeguard', 'Safeguard Mechanism (Crediting) Amendment Act 2023', 'Safeguard Mechanism (Crediting) Amendment Act 2023', '澳大利亚《2023 年保障机制（抵免）修正法》', 'Safeguard Mechanism baselines and crediting', '保障机制基准与抵免', 'carbon market', '碳市场', 'The reforms require covered large facilities in the Safeguard Mechanism to keep net emissions at or below their declining baselines. Baselines decline by 4.9% per year to 2030; facilities can use Safeguard Mechanism Credits, Australian Carbon Credit Units or renewable energy certificates in limited circumstances.', '改革要求保障机制覆盖的大型设施将净排放控制在不高于逐年下降的基准内。基准至 2030 年每年下降 4.9%；设施可在有限情形下使用保障机制抵免、澳大利亚碳信用单位或可再生能源证书。'),
  e('au-recycling', 'au-recycling', 'Recycling and Waste Reduction Act 2020', 'Recycling and Waste Reduction Act 2020', '澳大利亚《2020 年回收与废物减量法》', 'Product stewardship and waste export controls', '产品管理责任与废物出口管制', 'waste', '固废与危废', 'The Act establishes product stewardship arrangements for priority products and regulates exports of waste (including plastics, paper, glass, tyres and hazardous waste) through licences and prohibitions. It supports a circular economy and domestic recycling capacity.', '该法为优先产品建立产品管理责任安排，并通过许可和禁令管制废物出口（包括塑料、纸张、玻璃、轮胎和危险废物），促进循环经济和国内回收能力。'),
  e('au-water', 'au-water', 'Water Act 2007', 'Water Act 2007', '澳大利亚《2007 年水法》', 'Murray-Darling Basin water management', '墨累—达令流域水资源管理', 'water', '水环境', 'The Water Act 2007 provides for the Murray-Darling Basin Plan, sustainable diversion limits, environmental watering and water trading rules. It aims to protect and restore the Basin’s water resources and ecosystems while supporting communities and industries.', '《2007 年水法》规定墨累—达令流域计划、可持续引水限值、环境用水和水权交易规则，旨在保护和恢复流域水资源与生态系统，支持社区和产业。'),
  e('au-climate', 'au-climate', 'Climate Change Act 2022', 'Climate Change Act 2022', '澳大利亚《2022 年气候变化法》', 'National emissions reduction targets', '国家减排目标', 'climate', '气候', 'The Climate Change Act 2022 sets national targets to reduce greenhouse gas emissions by 43% below 2005 levels by 2030 and to achieve net zero by 2050. It requires annual Ministerial progress statements and provides for the role of the Climate Change Authority.', '《2022 年气候变化法》规定到 2030 年温室气体排放较 2005 年减少 43%、到 2050 年实现净零的国家目标，要求部长每年作进展陈述，并规定气候变化管理局的职责。'),
];

/* ------------------------------- International ------------------------------ */

const INTL_ENTRIES = [
  e('intl-paris', 'unfccc-paris', 'Paris Agreement (2015)', 'Paris Agreement', '《巴黎协定》', 'Nationally Determined Contributions and stocktake', '国家自主贡献与全球盘点', 'climate', '气候', 'The Paris Agreement commits Parties to hold the increase in the global average temperature well below 2°C above pre-industrial levels and to pursue efforts to limit it to 1.5°C. Each Party prepares and communicates a Nationally Determined Contribution (NDC) and participates in the five-yearly global stocktake and transparency framework.', '《巴黎协定》要求缔约方将全球平均气温升幅控制在工业化前水平以上远低于 2°C，并努力限制在 1.5°C 以内。各缔约方须编制并通报国家自主贡献（NDC），并参加五年期全球盘点和透明度框架。'),
  e('intl-unfccc', 'unfccc', 'UNFCCC (1992)', 'United Nations Framework Convention on Climate Change', '《联合国气候变化框架公约》', 'Framework for climate action and reporting', '气候行动与报告框架', 'climate', '气候', 'The UNFCCC establishes the overall framework for intergovernmental climate action, including principles such as common but differentiated responsibilities, national inventories and reporting, and the Conference of the Parties as the supreme decision-making body.', '《联合国气候变化框架公约》建立政府间气候行动的总体框架，包括共同但有区别的责任等原则、国家清单与报告制度，并以缔约方会议作为最高决策机构。'),
  e('intl-basel', 'basel', 'Basel Convention (1989)', 'Basel Convention on the Control of Transboundary Movements of Hazardous Wastes and Their Disposal', '《控制危险废物越境转移及其处置巴塞尔公约》', 'Transboundary movement of hazardous wastes', '危险废物越境转移', 'waste', '固废与危废', 'The Basel Convention regulates transboundary movements of hazardous wastes and other wastes. It requires prior informed consent (PIC) for exports, prohibits certain movements, and promotes environmentally sound management and minimization of waste generation.', '《巴塞尔公约》规范危险废物及其他废物的越境转移，要求出口事先知情同意（PIC），禁止特定转移，并促进无害环境管理和废物产生减量化。'),
  e('intl-montreal', 'montreal', 'Montreal Protocol (1987) / Kigali Amendment (2016)', 'Montreal Protocol on Substances that Deplete the Ozone Layer', '《关于消耗臭氧层物质的蒙特利尔议定书》', 'Ozone-depleting substances and HFC phase-down', '消耗臭氧层物质与氢氟碳化物削减', 'air / climate', '空气与气候', 'The Montreal Protocol phases out ozone-depleting substances and was amended by the Kigali Amendment to phase down hydrofluorocarbons (HFCs). Parties reporting under the Protocol also track HFC consumption and production.', '《蒙特利尔议定书》逐步淘汰消耗臭氧层物质，并经《基加利修正案》修订以逐步削减氢氟碳化物（HFCs）。缔约方报告还跟踪 HFC 的消费和生产。'),
  e('intl-cbd', 'cbd', 'Convention on Biological Diversity (1992)', 'Convention on Biological Diversity', '《生物多样性公约》', 'Conservation, sustainable use and benefit-sharing', '保护、可持续利用与惠益分享', 'biodiversity', '生物多样性', 'The CBD has three objectives: conservation of biological diversity, sustainable use of its components, and fair and equitable sharing of benefits from genetic resources. The Kunming-Montreal Global Biodiversity Framework (2022) sets 23 targets for 2030, including protecting at least 30% of land and sea areas.', '《生物多样性公约》三大目标是保护生物多样性、可持续利用其组成部分以及公平合理分享遗传资源惠益。《昆明—蒙特利尔全球生物多样性框架》（2022 年）设定 2030 年 23 项行动目标，包括保护至少 30% 的陆地和海洋区域。'),
  e('intl-iso14001', 'iso14001', 'ISO 14001:2015', 'ISO 14001 Environmental Management Systems (voluntary standard)', 'ISO 14001 环境管理体系（自愿性标准）', 'Environmental management system (voluntary)', '环境管理体系（自愿）', 'management', '环境管理', 'ISO 14001 is a voluntary international standard for environmental management systems. It requires organizations to determine environmental aspects and compliance obligations, set objectives, operate controls and evaluate performance. It is not a law, but may be required by contracts or supply-chain programs.', 'ISO 14001 是环境管理体系的自愿性国际标准，要求组织识别环境因素和合规义务、设定目标、实施控制和评价绩效。它不是法律，但可能被合同或供应链项目要求。'),
  e('intl-iso14064', 'iso14064', 'ISO 14064-1:2018', 'ISO 14064-1 Greenhouse Gas Quantification (voluntary standard)', 'ISO 14064-1 温室气体量化和报告（自愿性标准）', 'GHG inventory quantification and reporting (voluntary)', '温室气体清单量化与报告（自愿）', 'carbon', '碳核算', 'ISO 14064-1 provides principles and requirements for quantifying and reporting greenhouse gas emissions and removals at the organization level, including boundary setting, quantification, mitigation and reporting. It is voluntary and not itself a regulatory requirement.', 'ISO 14064-1 为组织层面温室气体排放与清除的量化、报告提供原则和要求，包括边界设定、量化、减排与报告。该标准为自愿性，本身不构成法规要求。'),
];

/* ---------------------------------- Pack build ------------------------------- */

const pack = (code, name, nameZh, language, asOf, sources, entries, extra = {}) => ({
  code, name, nameZh, language, asOf,
  sources: sources.map(([id, title, titleZh, url]) => ({ id, title, titleZh, url })),
  entries, ...extra,
});

const PACKS = {
  CN: null,
  US: pack('US', 'United States', '美国', 'en', '2026-12', [
    ['caa', 'Clean Air Act (EPA overview)', '美国《清洁空气法》（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-clean-air-act'],
    ['cwa', 'Clean Water Act (EPA overview)', '美国《清洁水法》（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-clean-water-act'],
    ['rcra', 'Resource Conservation and Recovery Act (EPA overview)', '美国《资源保护和回收法》（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-resource-conservation-and-recovery-act'],
    ['cercla', 'CERCLA / Superfund (EPA overview)', '美国超级基金法（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-comprehensive-environmental-response-compensation-and-liability-act'],
    ['nepa', 'National Environmental Policy Act (EPA overview)', '美国《国家环境政策法》（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-national-environmental-policy-act'],
    ['epcra', 'Emergency Planning and Community Right-to-Know Act (EPA overview)', '美国《应急规划与社区知情权法》（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-emergency-planning-and-community-right-know-act'],
    ['sdwa', 'Safe Drinking Water Act (EPA overview)', '美国《安全饮用水法》（EPA 概览）', 'https://www.epa.gov/laws-regulations/summary-safe-drinking-water-act'],
    ['ira', 'Inflation Reduction Act 2022 (Congress.gov)', '美国《2022 年通胀削减法案》（Congress.gov）', 'https://www.congress.gov/bill/117th-congress/house-bill/5376'],
  ], US_ENTRIES, {
    note: 'U.S. federal environmental statutes summarized here are the primary federal laws most relevant to permitting, waste management and climate disclosure. States and tribes may impose stricter requirements; EPA rules and guidance change. Verify current requirements with EPA, state agencies and the Federal Register.',
    noteZh: '本库收录的是与许可、废物管理和气候披露最相关的美国联邦主要环境法律。州和部落可能提出更严格要求，EPA 规章和指南会变化。请向 EPA、州主管部门及《联邦公报》核实现行要求。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Laws and rules change; rely on the current official text, permit conditions and regulator guidance.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。法规与规则可能修订，请以官方现行文本、许可条件和主管部门要求为准。',
    asOfLabel: 'U.S. federal statutes as of 2026-12',
  }),
  EU: pack('EU', 'European Union', '欧盟', 'en', '2026-12', [
    ['eu-climate', 'European Climate Law — Regulation (EU) 2021/1119 (EUR-Lex)', '《欧洲气候法》（EUR-Lex）', 'https://eur-lex.europa.eu/eli/reg/2021/1119/oj/eng'],
    ['eu-ets', 'EU ETS Directive 2003/87/EC (EUR-Lex, consolidated)', '欧盟碳排放交易体系指令（EUR-Lex 合并文本）', 'https://eur-lex.europa.eu/eli/dir/2003/87/oj/eng'],
    ['eu-cbam', 'Carbon Border Adjustment Mechanism — Regulation (EU) 2023/956 (EUR-Lex)', '碳边境调节机制条例（EUR-Lex）', 'https://eur-lex.europa.eu/eli/reg/2023/956/oj/eng'],
    ['eu-ied', 'Industrial Emissions Directive (recast) — Directive (EU) 2024/1785 (EUR-Lex)', '《工业排放指令》（重铸）（EUR-Lex）', 'https://eur-lex.europa.eu/eli/dir/2024/1785/oj/eng'],
    ['eu-batteries', 'Batteries Regulation — Regulation (EU) 2023/1542 (EUR-Lex)', '《欧盟电池与废电池法规》（EUR-Lex）', 'https://eur-lex.europa.eu/eli/reg/2023/1542/oj/eng'],
    ['eu-espr', 'Ecodesign for Sustainable Products Regulation — Regulation (EU) 2024/1781 (EUR-Lex)', '《可持续产品生态设计法规》（EUR-Lex）', 'https://eur-lex.europa.eu/eli/reg/2024/1781/oj/eng'],
    ['eu-wfd', 'Water Framework Directive 2000/60/EC (EUR-Lex)', '《水框架指令》（EUR-Lex）', 'https://eur-lex.europa.eu/eli/dir/2000/60/oj/eng'],
    ['eu-aqd', 'Ambient Air Quality Directive (recast) — Directive (EU) 2024/2881 (EUR-Lex)', '《环境空气质量指令》（重铸）（EUR-Lex）', 'https://eur-lex.europa.eu/eli/dir/2024/2881/oj/eng'],
    ['eu-eia', 'Environmental Impact Assessment Directive 2011/92/EU (EUR-Lex)', '《环境影响评价指令》（EUR-Lex）', 'https://eur-lex.europa.eu/eli/dir/2011/92/oj/eng'],
  ], EU_ENTRIES, {
    note: 'Summaries cover EU-level legislation as of 2026-12. Directives must be transposed into national law; Member States may adopt stricter measures. Implementing and delegated acts, transitional timetables and national transposition measures must be checked on EUR-Lex and with the competent national authority.',
    noteZh: '本库摘要涵盖截至 2026-12 的欧盟层面立法。指令须由成员国转化为国内法，成员国可采取更严格措施。实施条例、授权法案、过渡期安排及各成员国转化措施须在 EUR-Lex 和成员国主管机关核实。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Laws and rules change; rely on the current official text, implementing acts and national transposition measures.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。法规与规则可能修订，请以官方现行文本、实施条例和成员国转化措施为准。',
    asOfLabel: 'EU legislation as of 2026-12',
  }),
  GB: pack('GB', 'United Kingdom', '英国', 'en', '2026-12', [
    ['uk-ea', 'Environment Act 2021 (legislation.gov.uk)', '英国《2021 年环境法》', 'https://www.legislation.gov.uk/ukpga/2021/30/contents'],
    ['uk-cca', 'Climate Change Act 2008 (legislation.gov.uk)', '英国《2008 年气候变化法》', 'https://www.legislation.gov.uk/ukpga/2008/27/contents'],
    ['uk-ccc', 'Carbon Budgets Order 2020 (legislation.gov.uk)', '英国《2020 年碳预算令》', 'https://www.legislation.gov.uk/uksi/2020/1055/contents'],
    ['uk-epr', 'Environmental Permitting (England and Wales) Regulations 2016', '英国《2016 年环境许可（英格兰和威尔士）条例》', 'https://www.legislation.gov.uk/uksi/2016/1154/contents'],
    ['uk-waste', 'Waste (England and Wales) Regulations 2011', '英国《2011 年废物（英格兰和威尔士）条例》', 'https://www.legislation.gov.uk/uksi/2011/988/contents'],
    ['uk-water', 'Water Resources Act 1991', '英国《1991 年水资源法》', 'https://www.legislation.gov.uk/ukpga/1991/57/contents'],
    ['uk-epa1990', 'Environmental Protection Act 1990', '英国《1990 年环境保护法》', 'https://www.legislation.gov.uk/ukpga/1990/43/contents'],
    ['uk-ets', 'Greenhouse Gas Emissions Trading Scheme Order 2020', '英国《2020 年温室气体排放交易计划令》', 'https://www.legislation.gov.uk/uksi/2020/1265/contents'],
  ], UK_ENTRIES, {
    note: 'This pack focuses on UK-wide legislation and the environmental law of England and Wales as of 2026-12. Scotland and Northern Ireland have distinct environmental law; devolved and local requirements may differ. Check the current consolidated text on legislation.gov.uk and guidance from the relevant regulator.',
    noteZh: '本法域包侧重截至 2026-12 的英国全域立法以及英格兰和威尔士环境法。苏格兰和北爱尔兰环境法不同，权力下放及地方要求可能有差异。请在 legislation.gov.uk 核对最新合并文本并参阅主管机关指南。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Laws and rules change; rely on the current official text and regulator guidance.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。法规与规则可能修订，请以官方现行文本和主管部门要求为准。',
    asOfLabel: 'UK legislation as of 2026-12',
  }),
  JP: pack('JP', 'Japan', '日本', 'ja', '2026-12', [
    ['jp-basic', 'Basic Environment Act (Ministry of the Environment, Japan)', '日本《环境基本法》（环境省）', 'https://www.env.go.jp/en/laws/policy/basic/index.html'],
    ['jp-climate', 'Act on Promotion of Global Warming Countermeasures (MOE Japan)', '日本《全球变暖对策推进法》（环境省）', 'https://www.env.go.jp/en/laws/policy/climate/index.html'],
    ['jp-air', 'Air Pollution Control Act (MOE Japan)', '日本《大气污染防治法》（环境省）', 'https://www.env.go.jp/en/laws/air/air/index.html'],
    ['jp-water', 'Water Pollution Control Act (MOE Japan)', '日本《水污染防治法》（环境省）', 'https://www.env.go.jp/en/laws/water/wlaw/index.html'],
    ['jp-waste', 'Waste Management and Public Cleansing Act (MOE Japan)', '日本《废弃物处理及清扫法》（环境省）', 'https://www.env.go.jp/en/laws/recycle/01.pdf'],
    ['jp-eia', 'Environmental Impact Assessment Act (MOE Japan)', '日本《环境影响评价法》（环境省）', 'https://www.env.go.jp/en/laws/policy/assess/index.html'],
  ], JP_ENTRIES, {
    note: 'Japanese environmental law combines national statutes, Cabinet Orders, Ministerial Ordinances and prefectural/municipal ordinances. This pack summarizes the main national statutes as of 2026-12. Some requirements are set by ordinance or regional plans; check the current text and guidance from the Ministry of the Environment and local authorities.',
    noteZh: '日本环境法由国会立法、政令、省令以及都道府县/市町村条例共同构成。本库摘要截至 2026-12 的主要国家法律；部分要求由条例或区域计划规定，请核对现行文本以及环境省和地方主管部门指南。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Laws and rules change; rely on the current official text and regulator guidance.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。法规与规则可能修订，请以官方现行文本和主管部门要求为准。',
    asOfLabel: 'Japanese national statutes as of 2026-12',
  }),
  CA: pack('CA', 'Canada', '加拿大', 'en', '2026-12', [
    ['ca-cepa', 'Canadian Environmental Protection Act, 1999 (Justice Laws)', '加拿大《1999 年环境保护法》', 'https://laws-lois.justice.gc.ca/eng/acts/c-15.31/'],
    ['ca-iaa', 'Impact Assessment Act (Justice Laws)', '加拿大《影响评估法》', 'https://laws-lois.justice.gc.ca/eng/acts/i-2.75/'],
    ['ca-ggppa', 'Greenhouse Gas Pollution Pricing Act (Justice Laws)', '加拿大《温室气体污染定价法》', 'https://laws-lois.justice.gc.ca/eng/acts/g-11.55/'],
    ['ca-fisheries', 'Fisheries Act (Justice Laws)', '加拿大《渔业法》', 'https://laws-lois.justice.gc.ca/eng/acts/f-14/'],
    ['ca-sara', 'Species at Risk Act (Justice Laws)', '加拿大《濒危物种法》', 'https://laws-lois.justice.gc.ca/eng/acts/s-15.3/'],
  ], CA_ENTRIES, {
    note: 'Canada’s environmental regulation is shared among federal, provincial and territorial governments. This pack summarizes key federal statutes as of 2026-12; provincial/territorial permits and municipal requirements may apply. Check the current consolidated text on Justice Laws and guidance from the relevant authority.',
    noteZh: '加拿大环境监管由联邦、省和地区政府共同负责。本库摘要截至 2026-12 的联邦主要法律；省/地区许可和市级要求亦可能适用。请在 Justice Laws 核对最新合并文本并参阅主管机关指南。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Laws and rules change; rely on the current official text and regulator guidance.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。法规与规则可能修订，请以官方现行文本和主管部门要求为准。',
    asOfLabel: 'Canadian federal statutes as of 2026-12',
  }),
  AU: pack('AU', 'Australia', '澳大利亚', 'en', '2026-12', [
    ['au-epbc', 'Environment Protection and Biodiversity Conservation Act 1999 (Federal Register of Legislation)', '澳大利亚《1999 年环境保护和生物多样性保护法》', 'https://www.legislation.gov.au/C2004A00485/latest/text'],
    ['au-nger', 'National Greenhouse and Energy Reporting Act 2007', '澳大利亚《2007 年国家温室气体和能源报告法》', 'https://www.legislation.gov.au/C2007A00175/latest/text'],
    ['au-safeguard', 'Safeguard Mechanism (Crediting) Amendment Act 2023', '澳大利亚《2023 年保障机制（抵免）修正法》', 'https://www.legislation.gov.au/C2023A00017/latest/text'],
    ['au-recycling', 'Recycling and Waste Reduction Act 2020', '澳大利亚《2020 年回收与废物减量法》', 'https://www.legislation.gov.au/C2020A00119/latest/text'],
    ['au-water', 'Water Act 2007', '澳大利亚《2007 年水法》', 'https://www.legislation.gov.au/C2007A00137/latest/text'],
    ['au-climate', 'Climate Change Act 2022', '澳大利亚《2022 年气候变化法》', 'https://www.legislation.gov.au/C2022A00037/latest/text'],
  ], AU_ENTRIES, {
    note: 'This pack summarizes key Commonwealth statutes as of 2026-12. State and territory environmental laws, planning approvals and local requirements may also apply. Check the current compilation on the Federal Register of Legislation and guidance from the Clean Energy Regulator and other regulators.',
    noteZh: '本库摘要截至 2026-12 的联邦主要法律。州和领地环境法、规划许可及地方要求亦可能适用。请在联邦立法登记处核对最新汇编文本，并参阅清洁能源监管局等机构指南。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Laws and rules change; rely on the current official text and regulator guidance.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。法规与规则可能修订，请以官方现行文本和主管部门要求为准。',
    asOfLabel: 'Australian Commonwealth statutes as of 2026-12',
  }),
  INT: pack('INT', 'International (fallback)', '国际公约（兜底）', 'en', '2026-12', [
    ['unfccc-paris', 'Paris Agreement (UNFCCC)', '《巴黎协定》（UNFCCC）', 'https://unfccc.int/process-and-meetings/the-paris-agreement'],
    ['unfccc', 'United Nations Framework Convention on Climate Change', '《联合国气候变化框架公约》', 'https://unfccc.int/'],
    ['basel', 'Basel Convention (UNEP)', '《巴塞尔公约》（UNEP）', 'https://www.basel.int/'],
    ['montreal', 'Montreal Protocol (UNEP Ozone Secretariat)', '《蒙特利尔议定书》（UNEP 臭氧秘书处）', 'https://ozone.unep.org/'],
    ['cbd', 'Convention on Biological Diversity', '《生物多样性公约》', 'https://www.cbd.int/'],
    ['iso14001', 'ISO 14001:2015 Environmental management systems', 'ISO 14001:2015 环境管理体系', 'https://www.iso.org/iso-14001-environmental-management.html'],
    ['iso14064', 'ISO 14064-1:2018 Greenhouse gases', 'ISO 14064-1:2018 温室气体', 'https://www.iso.org/standard/66453.html'],
  ], INTL_ENTRIES, {
    note: 'International treaties and voluntary standards are the fallback where no country/region pack is selected. Treaties bind States rather than directly regulating companies; they are implemented through national law. ISO standards are voluntary unless incorporated by contract or regulation. Always check your local jurisdiction.',
    noteZh: '当未匹配到国家/地区法域包时，使用国际公约和自愿性标准作为兜底。公约主要约束国家而非直接规制企业，须经国内法实施。ISO 标准为自愿性，除非被合同或法规引用。请务必核实所在法域要求。',
    disclaimer: 'This tool provides compliance support information, not legal advice. Treaties and standards are implemented differently across countries; rely on official texts and local law.',
    disclaimerZh: '本工具输出为合规辅助信息，不构成法律意见。公约和标准在各国的实施方式不同，请以官方文本和当地法律为准。',
    asOfLabel: 'International instruments as of 2026-12',
  }),
};

/* ----------------------------------- China ---------------------------------- */

const CN_ENTRIES = LAW_ENTRIES.map((entry) => {
  const en = CN_LAW_EN[entry.id] || {};
  return {
    id: entry.id,
    source: entry.source === 'carbonRegulation' ? 'carbon' : 'code',
    article: entry.article,
    law: en.law || 'Ecological Environment Code of the People\'s Republic of China',
    lawZh: entry.law,
    title: en.title || entry.title,
    titleZh: entry.title,
    topic: en.topic || entry.topic,
    topicZh: entry.topic,
    text: en.text || entry.text,
    textZh: entry.text,
  };
});

PACKS.CN = pack('CN', 'Mainland China', '中国大陆', 'zh-CN', '2026-12', [
  ['code', SOURCES.code.label, '中华人民共和国生态环境法典', SOURCES.code.url],
  ['carbon', SOURCES.carbonRegulation.label, '碳排放权交易管理暂行条例（2026年修订）', SOURCES.carbonRegulation.url],
], CN_ENTRIES, {
  note: 'The built-in key-point library contains structured summaries of the Ecological Environment Code (effective 2026-08-15) and the Interim Regulations on the Administration of Carbon Emissions Trading (2026 revision). It is an aid, not an official text; always verify against the official instruments and implementing rules.',
  noteZh: '要点库为结构化摘要，具体法律适用请以官方公布的法典、行政法规和配套规章原文为准。',
  disclaimer: 'This tool provides compliance support information, not legal advice. Laws and standards may be revised; rely on the current official text, EIA approvals, pollutant discharge permits and competent authority requirements.',
  disclaimerZh: DISCLAIMER,
  asOfLabel: '中国现行有效法律法规要点（截至 2026-12）',
  effective: CODE_INFO,
});

/* ------------------------------ Jurisdiction metadata ----------------------- */

export const JURISDICTIONS = [
  { code: 'CN', name: 'Mainland China', nameZh: '中国大陆', language: 'zh-CN', flag: 'CN' },
  { code: 'US', name: 'United States', nameZh: '美国', language: 'en', flag: 'US' },
  { code: 'EU', name: 'European Union', nameZh: '欧盟', language: 'en', flag: 'EU' },
  { code: 'GB', name: 'United Kingdom', nameZh: '英国', language: 'en', flag: 'GB' },
  { code: 'JP', name: 'Japan', nameZh: '日本', language: 'ja', flag: 'JP' },
  { code: 'CA', name: 'Canada', nameZh: '加拿大', language: 'en', flag: 'CA' },
  { code: 'AU', name: 'Australia', nameZh: '澳大利亚', language: 'en', flag: 'AU' },
  { code: 'INT', name: 'International', nameZh: '国际', language: 'en', flag: 'UN' },
].map((j) => ({
  ...j,
  name: j.code === 'CN' ? '中国大陆' : j.name,
}));

export const JURISDICTION_CODES = JURISDICTIONS.map((j) => j.code);
export const DEFAULT_JURISDICTION = 'CN';

/** Map an ISO 3166-1 alpha-2 region code from the browser to a law pack. */
export function jurisdictionFromRegion(region) {
  const r = String(region || '').trim().toUpperCase();
  if (!r) return null;
  if (r === 'CN') return 'CN';
  if (r === 'US') return 'US';
  if (r === 'GB') return 'GB';
  if (r === 'JP') return 'JP';
  if (r === 'CA') return 'CA';
  if (r === 'AU') return 'AU';
  if (EU_MEMBER_STATES.includes(r)) return 'EU';
  return 'INT';
}

/** Normalize user input to a supported jurisdiction code; invalid values return null. */
export function normalizeJurisdiction(value) {
  if (value === undefined || value === null || value === '') return null;
  const v = String(value).trim().toUpperCase();
  if (v === 'GB' || v === 'UK' || v === 'UNITED KINGDOM') return 'GB';
  if (v === 'EU' || v === 'EUROPEAN UNION') return 'EU';
  if (v === 'CN' || v === 'CHINA' || v === 'PRC') return 'CN';
  if (v === 'INT' || v === 'INTERNATIONAL' || v === 'GLOBAL') return 'INT';
  if (['US', 'USA', 'UNITED STATES', 'UNITED STATES OF AMERICA'].includes(v)) return 'US';
  if (['JP', 'JAPAN'].includes(v)) return 'JP';
  if (['CA', 'CANADA'].includes(v)) return 'CA';
  if (['AU', 'AUS', 'AUSTRALIA'].includes(v)) return 'AU';
  return null;
}

export const LAW_PACKS = PACKS;

export function getPackSources(pack) {
  return pack.sources.map((s) => ({ name: pack.language === 'zh-CN' ? s.label : s.title, info: undefined, url: s.url }));
}
