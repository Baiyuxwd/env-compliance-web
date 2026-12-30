/* 由 env-web/build.mjs 自动生成，请勿直接修改。源模块：env-compliance-cn / env-pipeline-cn */
(function (global) {
'use strict';
const __data = (function () {

// 环境合规中国（env-compliance-cn）内置数据。
// 说明：条文为要点摘录，不是官方正式文本；标准限值仅覆盖常用部分指标。
// 数据基准：2026-12（生态环境法典 2026-08-15 施行；碳排放权交易管理暂行条例 2026 年修订）。

const DATA_AS_OF = '2026-12';

const SOURCES = {
  code: {
    label: '中华人民共和国生态环境法典（生态环境部）',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/fl/202603/t20260313_1146496.shtml',
  },
  carbonRegulation: {
    label: '碳排放权交易管理暂行条例（2026年修订，生态环境部）',
    url: 'https://www.mee.gov.cn/zcwj/gwywj/202610/t20261010_1175967.shtml',
  },
  gridFactor2023: {
    label: '2023年电力二氧化碳排放因子（生态环境部、国家统计局）',
    url: 'https://www.mee.gov.cn/xxgk2018/xxgk/xxgk01/202512/W020251231726284332528.pdf',
  },
  standards: {
    label: '生态环境部 - 法规与标准',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/',
  },
  noiseStandard: {
    label: 'GB 12348-2008 工业企业厂界环境噪声排放标准（生态环境部）',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/wlhj/hjzspfbz/200809/t20080918_128936.shtml',
  },
  air2026: {
    label: 'GB 3095-2026 环境空气质量标准（生态环境部，2026-03-01实施）',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/dqhjzlbz/202602/t20260225_1144419.shtml',
  },
  aqi2026: {
    label: 'HJ 633-2026 环境空气质量指数（AQI）技术规定（生态环境部，2026-03-01实施）',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/t20260225_1144441.shtml',
  },
  indoor2022: {
    label: 'GB/T 18883-2022 室内空气质量标准（国家标准全文公开系统）',
    url: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=6188E23AE55E8F557043401FC2EDC436',
  },
  groundwater2017: {
    label: 'GB/T 14848-2017 地下水质量标准（国家标准全文公开系统）',
    url: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=F745E3023BD5B10B9FB5314E0FFB5523',
  },
  hazardousWaste2025: {
    label: '国家危险废物名录（2025年版）（生态环境部等五部门令第36号）',
    url: 'https://www.mee.gov.cn/gzk/gz/202411/t20241129_1097688.shtml',
  },
};

const CODE_INFO = {
  title: '中华人民共和国生态环境法典',
  adopted: '2026-03-12（十四届全国人大四次会议通过）',
  effective: '2026-08-15',
};

const EIA_CATALOGS = {
  old: {
    name: '《建设项目环境影响评价分类管理名录（2021年版）》',
    order: '生态环境部令第16号',
    effectiveFrom: '2021-01-01',
    effectiveTo: '2026-12-31',
  },
  next: {
    name: '《建设项目环境影响评价分类管理名录（2027年版）》',
    order: '生态环境部令第41号',
    published: '2026-09-03',
    effectiveFrom: '2027-01-01',
  },
};

// ---------------------------------------------------------------------------
// 电网平均 CO2 排放因子（kgCO2/kWh），用于范围2电力间接排放核算
// ---------------------------------------------------------------------------
const GRID_FACTORS = {
  national: { name: '全国', value: 0.5306 },
  regions: {
    '华北': 0.6361,
    '东北': 0.5122,
    '华东': 0.5500,
    '华中': 0.5271,
    '西北': 0.5543,
    '南方': 0.4042,
  },
  unit: 'kgCO2/kWh',
  year: 2023,
  source: SOURCES.gridFactor2023,
  note: '2023年全国电力平均二氧化碳排放因子为0.5306 kgCO2/kWh；区域电网因子按区域适用，不是省级因子。2024年全国电力碳足迹因子0.5777 kgCO2e/kWh属于碳足迹口径，不能替代本组电网平均排放因子用于组织温室气体核算。',
};

// ---------------------------------------------------------------------------
// GB 3095-2026 环境空气质量标准（表1基本项目；六项污染物）
// 阶段：过渡阶段=实施之日起至2030-12-31；全面实施=2031-01-01起。
// 单位：CO 为 mg/m3，其余为 µg/m3。
// ---------------------------------------------------------------------------
const AIR_META = {
  standard: 'GB 3095-2026《环境空气质量标准》',
  phaseNote: '过渡阶段为2026年版标准实施之日起至2030年12月31日；自2031年1月1日起全国范围内实施表1规定的最终浓度限值。',
  note: '本表为GB 3095-2026表1基本项目六项污染物的一级、二级浓度限值。2026版不再列TSP。实际达标评价还须遵守HJ 663、数据有效性及点位代表性等规定；本工具仅对照单次监测值。地方标准更严的从其规定。',
  source: SOURCES.air2026,
};

const AIR_PRIMARY = {
  '一级': {
    'SO2': { '年均': 20, '24小时': 50, '1小时': 150 },
    'NO2': { '年均': 40, '24小时': 80, '1小时': 200 },
    'CO': { '24小时': 4, '1小时': 10 },
    'O3': { '8小时': 100, '1小时': 160 },
    'PM10': { '年均': 40, '24小时': 50 },
    'PM2.5': { '年均': 15, '24小时': 35 },
  },
  '二级': {
    'SO2': { '年均': 60, '24小时': 150, '1小时': 500 },
    'NO2': { '年均': 40, '24小时': 80, '1小时': 200 },
    'CO': { '24小时': 4, '1小时': 10 },
    'O3': { '8小时': 160, '1小时': 200 },
    'PM10': { '年均': 60, '24小时': 120 },
    'PM2.5': { '年均': 30, '24小时': 60 },
  },
};

const AIR_FINAL = {
  '一级': {
    'SO2': { '年均': 20, '24小时': 50, '1小时': 150 },
    'NO2': { '年均': 30, '24小时': 50, '1小时': 200 },
    'CO': { '24小时': 4, '1小时': 10 },
    'O3': { '8小时': 100, '1小时': 160 },
    'PM10': { '年均': 20, '24小时': 50 },
    'PM2.5': { '年均': 10, '24小时': 25 },
  },
  '二级': {
    'SO2': { '年均': 20, '24小时': 50, '1小时': 150 },
    'NO2': { '年均': 30, '24小时': 50, '1小时': 200 },
    'CO': { '24小时': 4, '1小时': 10 },
    'O3': { '8小时': 160, '1小时': 200 },
    'PM10': { '年均': 50, '24小时': 100 },
    'PM2.5': { '年均': 25, '24小时': 50 },
  },
};

const AIR_STANDARDS = {
  '过渡阶段': AIR_PRIMARY,
  '全面实施': AIR_FINAL,
};
const AIR_LIMITS = AIR_STANDARDS['过渡阶段'];
const AIR_POLLUTANTS = ['SO2', 'NO2', 'CO', 'O3', 'PM10', 'PM2.5'];
const AIR_AVERAGES = ['年均', '24小时', '1小时', '8小时'];

function airUnit(pollutant) {
  return pollutant === 'CO' ? 'mg/m3' : 'µg/m3';
}

// ---------------------------------------------------------------------------
// GB 3838-2002 地表水环境质量标准（基本项目部分指标）
// ---------------------------------------------------------------------------
const SURFACE_WATER_META = {
  standard: 'GB 3838-2002《地表水环境质量标准》',
  note: '按水域功能划分为 I–V 类；本表仅含部分基本项目。总磷需区分河流与湖库；溶解氧 I 类另有“饱和率≥90%”情形，本工具按浓度限值 7.5 mg/L 判断。水温、粪大肠菌群等指标的单位与限值请以标准原文为准。',
  source: SOURCES.standards,
};

const SURFACE_WATER_CLASSES = ['I', 'II', 'III', 'IV', 'V'];

const SURFACE_WATER_LIMITS = {
  'pH': { unit: '无量纲', direction: 'range', min: 6, max: 9, type: '基本项目' },
  '溶解氧': { unit: 'mg/L', direction: 'min', limits: [7.5, 6, 5, 3, 2] },
  '高锰酸盐指数': { unit: 'mg/L', direction: 'max', limits: [2, 4, 6, 10, 15] },
  'COD': { unit: 'mg/L', direction: 'max', limits: [15, 15, 20, 30, 40] },
  '氨氮': { unit: 'mg/L', direction: 'max', limits: [0.15, 0.5, 1.0, 1.5, 2.0] },
  '总磷': { unit: 'mg/L', direction: 'max', limits: [0.02, 0.1, 0.2, 0.3, 0.4] },
  '总磷(湖库)': { unit: 'mg/L', direction: 'max', limits: [0.01, 0.025, 0.05, 0.1, 0.2] },
  '石油类': { unit: 'mg/L', direction: 'max', limits: [0.05, 0.05, 0.05, 0.5, 1.0] },
  '挥发酚': { unit: 'mg/L', direction: 'max', limits: [0.002, 0.002, 0.005, 0.01, 0.1] },
  '粪大肠菌群': { unit: '个/L', direction: 'max', limits: [200, 2000, 10000, 20000, 40000] },
};

// ---------------------------------------------------------------------------
// GB 8978-1996 污水综合排放标准（1998-01-01 起建设的单位，表4 部分指标）
// ---------------------------------------------------------------------------
const WASTEWATER_META = {
  standard: 'GB 8978-1996《污水综合排放标准》',
  note: '本表为1998年1月1日起建设的单位适用的部分水污染物最高允许排放浓度（一级/二级/三级）。行业排放标准（如电镀、造纸、化工、城镇污水处理厂等）优先于综合排放标准；排入不同保护级别水域或不同污水处理设施时对应级别不同，请结合环评批复、排污许可证及地方标准确认。',
  source: SOURCES.standards,
};

const WASTEWATER_LEVELS = ['一级', '二级', '三级'];

const WASTEWATER_LIMITS = {
  'pH': { unit: '无量纲', direction: 'range', min: 6, max: 9 },
  'COD': { unit: 'mg/L', direction: 'max', limits: [100, 150, 500] },
  'BOD5': { unit: 'mg/L', direction: 'max', limits: [20, 30, 300] },
  'SS': { unit: 'mg/L', direction: 'max', limits: [70, 150, 400] },
  '氨氮': { unit: 'mg/L', direction: 'max', limits: [15, 25, null] },
  '总磷': { unit: 'mg/L', direction: 'max', limits: [0.5, 1.0, null] },
  '石油类': { unit: 'mg/L', direction: 'max', limits: [5, 10, 20] },
  '动植物油': { unit: 'mg/L', direction: 'max', limits: [10, 15, 100] },
};

// ---------------------------------------------------------------------------
// GB 12348-2008 工业企业厂界环境噪声排放标准
// ---------------------------------------------------------------------------
const NOISE_META = {
  standard: 'GB 12348-2008《工业企业厂界环境噪声排放标准》',
  note: '限值适用于工业企业噪声排放源位于噪声敏感建筑物一侧厂界外1m处；夜间频发噪声最大声级超过限值的幅度不得高于10 dB(A)，夜间偶发噪声不得高于15 dB(A)。夜间指22:00至次日6:00（地方另有规定除外）；频发/偶发噪声的定义、结构传播固定设备室内噪声限值等请以标准原文为准。',
  source: SOURCES.noiseStandard,
};

const NOISE_AREAS = {
  '0': { day: 50, night: 40, label: '0类：康复疗养区等特别需要安静的区域' },
  '1': { day: 55, night: 45, label: '1类：以居民住宅、医疗卫生、文化教育、科研设计、行政办公为主要功能，需要保持安静的区域' },
  '2': { day: 60, night: 50, label: '2类：以商业金融、集市贸易为主要功能，或者居住、商业、工业混杂，需要维护住宅安静的区域' },
  '3': { day: 65, night: 55, label: '3类：以工业生产、仓储物流为主要功能，需要防止工业噪声对周围环境产生严重影响的区域' },
  '4': { day: 70, night: 55, label: '4类：交通干线两侧一定距离之内，需要防止交通噪声对周围环境产生严重影响的区域' },
};

// ---------------------------------------------------------------------------
// 法律条文要点索引（关键词搜索用）
// ---------------------------------------------------------------------------
const C = '中华人民共和国生态环境法典';
const R = '碳排放权交易管理暂行条例（2026年修订）';

const LAW_ENTRIES = [
  // 建设项目环境影响评价
  { id: 'code-95', law: C, article: '第九十五条', title: '环评分类管理', topic: '环评 分类 报告书 报告表 登记表 名录', text: '国家根据建设项目对环境的影响程度，对环境影响评价实行分类管理：可能造成重大环境影响的编制环境影响报告书；可能造成轻度环境影响的编制环境影响报告表；对环境影响很小、不需要进行环境影响评价的填报环境影响登记表。具体分类按国务院生态环境主管部门制定的建设项目环境影响评价分类管理名录执行。', source: 'code' },
  { id: 'code-96', law: C, article: '第九十六条', title: '环境影响报告书内容', topic: '环评 报告书 内容 编制', text: '环境影响报告书应当包括：建设项目概况；建设项目周围环境现状；建设项目对环境可能造成影响的分析、预测和评估；建设项目环境保护措施及其技术、经济论证；建设项目对环境影响的经济损益分析；对建设项目实施环境监测和排放管理的建议；环境影响评价的结论；其他依法应当包括的内容。', source: 'code' },
  { id: 'code-98', law: C, article: '第九十八条', title: '环评文件编制主体与责任', topic: '环评 委托 编制 技术单位 备案 责任', text: '建设单位可以委托技术单位对其建设项目开展环境影响评价并编制环评文件；具备相应技术能力的也可以自行编制。接受委托编制环评文件的技术单位应当依法备案，不得与负责审批的生态环境主管部门或其他有关审批部门存在任何利益关系。建设单位应当对环评文件的内容和结论负责；技术单位对其编制的环评文件承担相应责任。', source: 'code' },
  { id: 'code-102', law: C, article: '第一百零二条', title: '环评审批时限与登记表备案', topic: '环评 审批 时限 60日 30日 备案 登记表 收费', text: '审批部门应当自收到环境影响报告书之日起六十日内、收到环境影响报告表之日起三十日内，分别作出审批决定并书面通知建设单位。国家对重大项目另有规定的从其规定。建设项目环境影响登记表实行备案管理。审核、审批建设项目环境影响报告书、环境影响报告表以及备案环境影响登记表，不得收取任何费用。', source: 'code' },
  { id: 'code-105', law: C, article: '第一百零五条', title: '环评不予批准的情形', topic: '环评 不予批准 拒绝 审批', text: '法典第一百零五条规定了审批部门应当作出不予批准决定的五类情形，包括：建设项目类型及选址、布局、规模等不符合环境保护法律法规和相关法定规划；所在区域环境质量未达到国家或地方环境质量标准，且拟采取措施不能满足区域环境质量改善目标管理要求；采取的污染防治措施无法确保污染物排放达到国家和地方排放标准，或未采取必要措施预防和控制生态破坏；改建、扩建和技术改造项目未针对原有环境污染和生态破坏提出有效防治措施；环评文件基础资料明显不实，内容存在重大缺陷、遗漏或虚假，评价结论不正确或不合理。具体构成以条文原文为准。', source: 'code' },
  { id: 'code-106', law: C, article: '第一百零六条', title: '重大变动重新报批与批准后超5年开工', topic: '环评 重大变动 重新报批 5年 重新审核 开工', text: '建设项目的环境影响报告书、环境影响报告表经批准后，建设项目的性质、规模、地点、采用的生产工艺或者防治污染、防止生态破坏的措施发生重大变动的，建设单位应当重新报批环境影响报告书、报告表。环评文件自批准之日起超过五年方决定开工建设的，其环评文件应当报原审批部门重新审核。', source: 'code' },
  { id: 'code-109', law: C, article: '第一百零九条', title: '建设项目环境影响后评价', topic: '环评 后评价 建设项目', text: '在项目建设、运行过程中产生不符合经审批的环境影响评价文件情形的，建设单位应当组织开展环境影响后评价，采取改进措施，并报原环境影响评价文件审批部门和建设项目审批部门备案。', source: 'code' },
  { id: 'code-1095', law: C, article: '第一千零九十五条', title: '未批先建的法律责任', topic: '未批先建 环评 罚款 报告书 报告表 登记表 恢复原状 拘留', text: '未依法报批或重新报批环境影响报告书、报告表即擅自开工建设的，由生态环境主管部门责令停止建设：报告书项目处20万元以上100万元以下的罚款，情节严重的处100万元以上1000万元以下的罚款；报告表项目处10万元以上50万元以下的罚款，情节严重的处50万元以上500万元以下的罚款；可以责令恢复原状。拒不执行停止建设决定的，依法给予拘留5至15日的处罚。具体条文以法典第1095条原文为准。', source: 'code' },
  { id: 'code-1096', law: C, article: '第一千零九十六条', title: '环评文件严重质量问题的建设单位责任', topic: '环评 质量 建设单位 罚款 技术单位', text: '环境影响报告书、报告表存在基础资料明显不实，内容存在重大缺陷、遗漏或者虚假，环境影响评价结论不正确或者不合理等严重质量问题的，对建设单位处五十万元以上二百万元以下的罚款，对建设单位直接负责的主管人员和其他直接责任人员处五万元以上二十万元以下的罚款。具体条文以法典第1096条原文为准。', source: 'code' },
  { id: 'code-1097', law: C, article: '第一千零九十七条', title: '环评技术单位的法律责任', topic: '环评 技术单位 罚款 禁业 资质', text: '接受委托编制环评文件的技术单位有相关违法行为的，由生态环境主管部门没收违法所得，处十万元以上五十万元以下的罚款；情节严重的，处五十万元以上二百万元以下的罚款，并禁止从事环评文件编制工作。具体条文以法典第1097条原文为准。', source: 'code' },

  // 应急与信息披露
  { id: 'code-121', law: C, article: '第一百二十一条', title: '企业事业单位突发环境事件应急义务', topic: '突发环境事件 应急 预案 隐患排查 演练 报告 切断污染源', text: '企业事业单位应当做好突发环境事件的风险控制、应急准备、应急处置和事后恢复等工作：开展突发环境事件风险评估，确定风险防范措施；排查环境安全隐患，开展环境安全隐患排查治理；储备必要的环境应急物资和装备；定期开展应急演练；发生或者可能发生突发环境事件时，立即采取切断或者控制污染源等措施，防止污染扩大，并立即向所在地生态环境主管部门和负有监督管理职责的部门报告。', source: 'code' },
  { id: 'code-123', law: C, article: '第一百二十三条', title: '突发环境事件应急预案备案', topic: '突发环境事件 应急预案 备案', text: '企业事业单位应当按照国家有关规定制定突发生态环境事件应急预案，报生态环境主管部门和有关部门备案。在发生或者可能发生突发生态环境事件时，应当立即启动应急响应，采取必要措施，防止危害扩大，并及时向可能受到危害的单位和居民通报。', source: 'code' },
  { id: 'code-140', law: C, article: '第一百四十条', title: '环境信息依法披露', topic: '信息披露 重点排污单位 温室气体 排放', text: '国家建立企业环境信息依法披露制度。重点排污单位以及依法应当披露环境信息的其他企业事业单位，应当依法及时、真实、准确、完整地披露污染物排放和温室气体排放等环境信息。', source: 'code' },

  // 排污许可
  { id: 'code-174', law: C, article: '第一百七十四条至第一百八十一条', title: '排污许可分类管理与申请', topic: '排污许可 重点管理 简化管理 排污登记 申请 无证排污', text: '国家实行排污许可制度，对固定污染源实行排污许可分类管理：污染物产生量、排放量或者对环境的影响程度较大的实行重点管理；较小的实行简化管理；污染物产生量、排放量和对环境的影响程度都很小的，实行排污登记管理。实行排污许可管理的单位应当按照规定申请取得排污许可证，未取得排污许可证的不得排放污染物；实行排污登记管理的，应当填报排污登记表。', source: 'code' },
  { id: 'code-182', law: C, article: '第一百八十二条', title: '排污许可证有效期与重新申请', topic: '排污许可证 有效期 5年 延续 变更 重新申请', text: '排污许可证有效期为五年。排污单位需要延续、变更许可证，或者出现新建、改建、扩建排放污染物的项目等法定重新申请情形的，应当按照规定办理相应手续；具体条件和期限以法典第182条原文为准。', source: 'code' },
  { id: 'code-183', law: C, article: '第一百八十三条', title: '自行监测与管理台账', topic: '自行监测 台账 原始记录 5年 排污许可', text: '实行排污许可管理的企业事业单位和其他生产经营者应当按照国家有关规定和监测规范对所排放的污染物进行自行监测，并建立环境管理台账记录制度；环境管理台账记录的保存期限不得少于五年。', source: 'code' },
  { id: 'code-184', law: C, article: '第一百八十四条', title: '重点排污单位自动监测', topic: '自动监测 联网 重点排污单位', text: '重点排污单位应当依法安装、使用污染物排放自动监测设备，并与生态环境主管部门的监控设备联网。具体义务以法典第184条原文为准。', source: 'code' },
  { id: 'code-185', law: C, article: '第一百八十五条', title: '排污信息公开', topic: '排污 信息公开 污染物种类 浓度 排放量 治理设施 监测数据', text: '实行排污许可管理的企业事业单位和其他生产经营者应当按照规定，如实向社会公开污染物排放种类、排放浓度、排放量，污染防治设施建设运行情况，以及自行监测数据等信息，接受社会监督。', source: 'code' },
  { id: 'code-186', law: C, article: '第一百八十六条', title: '排污登记管理', topic: '排污登记 登记表 很小 污染物排放', text: '污染物产生量、排放量和对环境的影响程度都很小的企业事业单位和其他生产经营者，应当填报排污登记表，不需要申请取得排污许可证。实行排污登记管理的具体范围按固定污染源排污许可分类管理名录执行。', source: 'code' },
  { id: 'code-1086', law: C, article: '第一千零八十六条', title: '未自行监测或未建台账的罚则', topic: '未自行监测 未建台账 罚款 2万 20万 限制生产 停产整治', text: '实行排污许可管理的企业事业单位和其他生产经营者未按照规定进行自行监测、未建立环境管理台账记录制度等，由生态环境主管部门责令改正，处二万元以上二十万元以下的罚款；拒不改正的，责令限制生产、停产整治。', source: 'code' },
  { id: 'code-1088', law: C, article: '第一千零八十八条', title: '监测数据弄虚作假', topic: '监测 数据 造假 篡改 伪造 罚款 责任人', text: '企业事业单位和其他生产经营者篡改、伪造监测数据等环境违法行为的，由生态环境主管部门责令改正，对单位处十万元以上一百万元以下的罚款；对直接负责的主管人员和其他直接责任人员处五万元以上二十万元以下的罚款。具体情形以法典第1088条原文为准。', source: 'code' },
  { id: 'code-1102', law: C, article: '第一千一百零二条', title: '无证排污的罚则', topic: '无证排污 未取得排污许可证 罚款 20万 100万 工业噪声', text: '实行排污许可管理的企业事业单位和其他生产经营者未取得排污许可证排放污染物的，由生态环境主管部门责令改正或者限制生产、停产整治，处二十万元以上一百万元以下的罚款；情节严重的，责令停业、关闭。未取得排污许可证排放工业噪声的，处二万元以上二十万元以下的罚款。', source: 'code' },
  { id: 'code-1103', law: C, article: '第一千一百零三条', title: '超许可排放的罚则', topic: '超过许可排放浓度 超过许可排放量 排放种类 罚款 10万 100万', text: '排污单位超过许可排放浓度、许可排放量，或者超过许可排放种类排放污染物的，由生态环境主管部门责令改正，处十万元以上一百万元以下的罚款。具体条文以法典第1103条原文为准。', source: 'code' },
  { id: 'code-1107', law: C, article: '第一千一百零七条', title: '超标或超总量排放的罚则', topic: '超标 超总量 罚款 10万 100万 停业 关闭', text: '企业事业单位和其他生产经营者超过污染物排放标准或者超过重点污染物排放总量控制指标排放污染物的，由生态环境主管部门责令改正或者限制生产、停产整治，处十万元以上一百万元以下的罚款；情节严重的，报经有批准权的人民政府批准，责令停业、关闭。', source: 'code' },

  // 固废与危废
  { id: 'code-489', law: C, article: '第四百八十九条', title: '工业固体废物全过程管理台账', topic: '工业固体废物 台账 管理 全过程 申报', text: '产生工业固体废物的单位应当建立工业固体废物管理台账，如实记录产生工业固体废物的种类、数量、流向、贮存、利用、处置等信息，实现工业固体废物可追溯、可查询，并采取防治工业固体废物污染环境的措施。', source: 'code' },
  { id: 'code-532', law: C, article: '第五百三十二条', title: '危险废物管理计划、台账与申报', topic: '危险废物 管理计划 台账 申报 国家危险废物信息管理系统 流向', text: '产生危险废物的单位应当按照国家有关规定制定危险废物管理计划；建立危险废物管理台账，如实记录有关信息，并通过国家危险废物信息管理系统向所在地生态环境主管部门申报危险废物的种类、产生量、流向、贮存、利用、处置等有关资料。产生危险废物的单位已经取得排污许可证的，执行排污许可证的有关规定。', source: 'code' },
  { id: 'code-1175', law: C, article: '第一千一百七十五条', title: '危险废物管理违法责任', topic: '危险废物 标志 台账 转移联单 无经营许可证 罚款', text: '未按规定设置危险废物识别标志、建立管理台账、运行转移联单等行为，处五万元以上二十万元以下的罚款；拒不改正的，处二十万元以上一百万元以下的罚款。无许可证从事收集、贮存、利用、处置危险废物经营活动的，处二十万元以上五百万元以下的罚款，具体按情节适用。', source: 'code' },

  // 碳
  { id: 'code-1036', law: C, article: '第一千零三十六条', title: '产品碳足迹管理制度', topic: '碳足迹 产品 标识 认证 核算', text: '国家建立产品碳足迹管理制度，推动产品碳足迹核算、标识和认证，促进绿色低碳产品生产和使用。国务院有关部门按照职责分工负责产品碳足迹管理相关工作。', source: 'code' },
  { id: 'code-1037', law: C, article: '第一千零三十七条', title: '全国碳排放权交易市场与重点排放单位义务', topic: '碳市场 碳排放权 重点排放单位 核算 年度排放报告 核查 清缴 配额', text: '国家建立健全碳排放权交易市场制度，逐步扩大覆盖范围，完善碳排放配额分配和交易机制。纳入全国碳排放权交易市场的温室气体重点排放单位，应当按照国家有关规定和技术规范，如实统计核算本单位温室气体排放量，编制上一年度温室气体排放报告，报送生态环境主管部门，并按照规定接受核查、按期足额清缴碳排放配额。重点排放单位应当对排放统计核算数据、年度排放报告的真实性、完整性、准确性负责。', source: 'code' },
  { id: 'reg-11', law: R, article: '第十一条', title: '重点排放单位数据质量与年度报告义务', topic: '碳市场 重点排放单位 数据质量控制方案 年度排放报告 台账 5年 公开', text: '重点排放单位应当采取有效措施控制温室气体排放，按照国家有关规定和国务院生态环境主管部门制定的技术规范，制定并严格执行温室气体排放数据质量控制方案，使用依法经计量检定合格或者校准的计量器具开展温室气体排放相关检验检测，如实准确统计核算本单位温室气体排放量，编制上一年度温室气体排放报告，并按规定将排放统计核算数据、年度排放报告报送其生产经营场所所在地省级人民政府生态环境主管部门。重点排放单位对其排放统计核算数据、年度排放报告的真实性、完整性、准确性负责；应向社会公开年度排放报告中的排放量、排放设施、统计核算方法等信息；年度排放报告所涉数据的原始记录和管理台账应当至少保存5年。', source: 'carbonRegulation' },
  { id: 'reg-14', law: R, article: '第十四条', title: '配额清缴', topic: '碳市场 清缴 碳排放配额 购买 核证自愿减排量', text: '重点排放单位应当根据省级人民政府生态环境主管部门对年度排放报告的核查结果，按照国务院生态环境主管部门规定的时限，足额清缴其碳排放配额。重点排放单位可以通过全国碳排放权交易市场购买或者出售碳排放配额，其购买的碳排放配额可以用于清缴。重点排放单位可以按照国家有关规定，购买经核证的温室气体减排量用于清缴其碳排放配额。', source: 'carbonRegulation' },
  { id: 'reg-21', law: R, article: '第二十一条', title: '数据质量管理一般违法的罚则', topic: '碳市场 罚款 5万 50万 数据质量控制方案 报送 公开 台账 停产整治', text: '重点排放单位有下列情形之一的，由生态环境主管部门责令改正，处5万元以上50万元以下的罚款；拒不改正的，可以责令停产整治：未按照规定制定并执行温室气体排放数据质量控制方案；未按照规定报送排放统计核算数据、年度排放报告；未按照规定向社会公开年度排放报告中的排放量、排放设施、统计核算方法等信息；未按照规定保存年度排放报告所涉数据的原始记录和管理台账。', source: 'carbonRegulation' },
  { id: 'reg-22', law: R, article: '第二十二条', title: '碳排放数据弄虚作假的罚则', topic: '碳市场 数据造假 篡改 伪造 年度排放报告 罚款 配额核减 停产整治', text: '重点排放单位有下列情形之一的，由生态环境主管部门责令改正，没收违法所得，并处违法所得5倍以上10倍以下的罚款；没有违法所得或者违法所得不足50万元的，处50万元以上200万元以下的罚款；对其直接负责的主管人员和其他直接责任人员处5万元以上20万元以下的罚款；拒不改正的，按照50%以上100%以下的比例核减其下一年度碳排放配额，可以责令停产整治：未按照规定统计核算温室气体排放量；编制的年度排放报告存在重大缺陷或者遗漏，在年度排放报告编制过程中篡改、伪造数据资料，使用虚假的数据资料或者实施其他弄虚作假行为；未按照规定制作和送检样品。', source: 'carbonRegulation' },
  { id: 'reg-24', law: R, article: '第二十四条', title: '未按期足额清缴配额的罚则', topic: '碳市场 逾期 未足额清缴 罚款 100万 500万 市场交易平均成交价格 5倍 10倍 停产整治', text: '重点排放单位未按照规定的期限足额清缴其碳排放配额的，由生态环境主管部门责令限期改正，处100万元以上500万元以下的罚款；限期内未完成清缴的，处未清缴的碳排放配额清缴时限前1个月市场交易平均成交价格5倍以上10倍以下的罚款，可以责令停产整治。', source: 'carbonRegulation' },
  { id: 'reg-26', law: R, article: '第二十六条', title: '拒绝、阻碍监督检查的罚则', topic: '碳市场 拒绝 阻碍 监督检查 罚款 责任人', text: '拒绝、阻碍生态环境主管部门或者其他负有监督管理职责的部门依法实施监督检查的，由生态环境主管部门或者其他负有监督管理职责的部门责令改正，处5万元以上20万元以下的罚款；对直接负责的主管人员和其他直接责任人员，处5000元以上5万元以下的罚款。', source: 'carbonRegulation' },
  { id: 'reg-31', law: R, article: '第三十一条', title: '非化石能源电力消费的调整', topic: '碳市场 非化石能源 电力 绿电 排放量 配额 调整', text: '重点排放单位消费非化石能源电力的，按照国家有关规定对其碳排放配额和温室气体排放量予以相应调整。', source: 'carbonRegulation' },
];

// ---------------------------------------------------------------------------
// HJ 633-2026 环境空气质量指数（AQI）技术规定，表3
// 数组下标对应 IAQI 断点 [0,50,100,150,200,300,400,500]；null 表示标准该格为空。
// 日报：SO2/NO2/CO/PM10/PM2.5 用24小时平均，O3 用日最大8小时平均。
// 实时报：六项均用1小时平均；PM 的1小时值按表3注使用24小时断点。
// O3 8小时、SO2 24小时、NO2 24小时、CO 24小时与2012版一致；表3中 PM 的 IAQI=100 断点已调整。
// ---------------------------------------------------------------------------
const AQI_IAQI = [0, 50, 100, 150, 200, 300, 400, 500];
const AQI_BREAKPOINTS = {
  '日报': {
    'SO2': [0, 50, 150, 475, 800, 1600, 2100, 2620],
    'NO2': [0, 40, 80, 180, 280, 565, 750, 940],
    'CO': [0, 2, 4, 14, 24, 36, 48, 60],
    'O3': [0, 100, 160, 215, 265, 800, null, null],
    'PM10': [0, 50, 120, 250, 350, 420, 500, 600],
    'PM2.5': [0, 35, 60, 115, 150, 250, 350, 500],
  },
  '实时报': {
    'SO2': [0, 150, 500, 650, 800, null, null, null],
    'NO2': [0, 100, 200, 700, 1200, 2340, 3090, 3840],
    'CO': [0, 5, 10, 35, 60, 90, 120, 150],
    'O3': [0, 160, 200, 300, 400, 800, 1000, 1200],
    'PM10': [0, 50, 120, 250, 350, 420, 500, 600],
    'PM2.5': [0, 35, 60, 115, 150, 250, 350, 500],
  },
};
const AQI_META = {
  standard: 'HJ 633-2026《环境空气质量指数（AQI）技术规定》',
  effective: '2026-03-01',
  note: 'AQI为日报/实时报发布指标，不等同于GB 3095达标评价。计算前浓度先按GB/T 8170修约（μg/m³取整数、CO取1位小数），IAQI按公式线性插值后一律向上进位取整。SO2 1小时平均>800 μg/m³时IAQI按200计；O3 8小时平均>800 μg/m³时IAQI按300计。AQI>50时IAQI最大的污染物为首要污染物，并列时并列首要污染物；AQI≤50无首要污染物。',
  source: SOURCES.aqi2026,
};
const AQI_LEVELS = [
  { max: 50, level: '一级', category: '优' },
  { max: 100, level: '二级', category: '良' },
  { max: 150, level: '三级', category: '轻度污染' },
  { max: 200, level: '四级', category: '中度污染' },
  { max: 300, level: '五级', category: '重度污染' },
  { max: Infinity, level: '六级', category: '严重污染' },
];

// ---------------------------------------------------------------------------
// GB/T 18883-2022 室内空气质量标准（表1，2023-02-01实施）
// 物理性指标按季节区分；化学/生物/放射性指标按备注的统计时间评价。
// ---------------------------------------------------------------------------
const INDOOR_META = {
  standard: 'GB/T 18883-2022《室内空气质量标准》',
  effective: '2023-02-01',
  note: '适用于住宅和办公建筑物，其他室内环境参照执行；为推荐性国家标准。建设工程竣工验收应另按GB 50325-2020及地方现行要求，不能混用两套限值。本工具只对用户填写的指标做单项判定，未填写指标不视为合格；全项合格结论须满足全部指标及规范采样、检测条件。',
  source: SOURCES.indoor2022,
};

const INDOOR_INDICATORS = {
  temperature: { name: '温度', unit: '℃', statistic: '采样时', seasonal: { '夏季': { min: 22, max: 28 }, '冬季': { min: 16, max: 24 } } },
  humidity: { name: '相对湿度', unit: '%', statistic: '采样时', seasonal: { '夏季': { min: 40, max: 80 }, '冬季': { min: 30, max: 60 } } },
  windSpeed: { name: '风速', unit: 'm/s', statistic: '采样时', seasonal: { '夏季': { max: 0.3 }, '冬季': { max: 0.2 } } },
  freshAir: { name: '新风量', unit: 'm³/(h·人)', statistic: '设计/运行值', min: 30 },
  ozone: { name: '臭氧(O₃)', unit: 'mg/m³', statistic: '1小时平均', max: 0.16 },
  no2: { name: '二氧化氮(NO₂)', unit: 'mg/m³', statistic: '1小时平均', max: 0.20 },
  so2: { name: '二氧化硫(SO₂)', unit: 'mg/m³', statistic: '1小时平均', max: 0.50 },
  co2: { name: '二氧化碳(CO₂)', unit: '%', statistic: '1小时平均', max: 0.10 },
  co: { name: '一氧化碳(CO)', unit: 'mg/m³', statistic: '1小时平均', max: 10 },
  ammonia: { name: '氨(NH₃)', unit: 'mg/m³', statistic: '1小时平均', max: 0.20 },
  formaldehyde: { name: '甲醛(HCHO)', unit: 'mg/m³', statistic: '1小时平均', max: 0.08 },
  benzene: { name: '苯(C₆H₆)', unit: 'mg/m³', statistic: '1小时平均', max: 0.03 },
  toluene: { name: '甲苯(C₇H₈)', unit: 'mg/m³', statistic: '1小时平均', max: 0.20 },
  xylene: { name: '二甲苯(C₈H₁₀)', unit: 'mg/m³', statistic: '1小时平均', max: 0.20 },
  tvoc: { name: '总挥发性有机化合物(TVOC)', unit: 'mg/m³', statistic: '8小时平均', max: 0.60 },
  trichloroethylene: { name: '三氯乙烯(C₂HCl₃)', unit: 'mg/m³', statistic: '8小时平均', max: 0.006 },
  tetrachloroethylene: { name: '四氯乙烯(C₂Cl₄)', unit: 'mg/m³', statistic: '8小时平均', max: 0.12 },
  benzoAPyrene: { name: '苯并[a]芘(BaP，可吸入颗粒物中)', unit: 'ng/m³', statistic: '24小时平均', max: 1.0 },
  pm10: { name: '可吸入颗粒物(PM₁₀)', unit: 'mg/m³', statistic: '24小时平均', max: 0.10 },
  pm25: { name: '细颗粒物(PM₂.₅)', unit: 'mg/m³', statistic: '24小时平均', max: 0.05 },
  bacteria: { name: '细菌总数', unit: 'CFU/m³', statistic: '撞击法/采样法', max: 1500 },
  radon: { name: '氡(²²²Rn)', unit: 'Bq/m³', statistic: '年平均（参考水平）', max: 300 },
};

// ---------------------------------------------------------------------------
// GB/T 14848-2017 地下水质量标准（表1常规指标，部分）
// 但2024版为征求意见稿，尚未替代2017版，故现行仍用2017版。
// limits: I~V 类上限；超过V类上限仍判V类。pH单独判定。
// ---------------------------------------------------------------------------
const GROUNDWATER_META = {
  standard: 'GB/T 14848-2017《地下水质量标准》',
  note: '按地下水质量指标将地下水分为I～V类，I类最优、V类最差。本工具仅覆盖表1常规指标中的常用部分，未包含微生物、毒理学有机物、非常规指标及放射性指标；不宜仅凭本结果出具全项评价。2024年12月发布的GB/T 14848—2024仅为征求意见稿，未替代2017版。',
  source: SOURCES.groundwater2017,
};

const GROUNDWATER_CLASSES = ['I', 'II', 'III', 'IV', 'V'];
const GROUNDWATER_LIMITS = {
  hardness: { name: '总硬度（以CaCO₃计）', unit: 'mg/L', limits: [150, 300, 450, 650, null] },
  tds: { name: '溶解性总固体', unit: 'mg/L', limits: [300, 500, 1000, 2000, null] },
  sulfate: { name: '硫酸盐', unit: 'mg/L', limits: [50, 150, 250, 350, null] },
  chloride: { name: '氯化物', unit: 'mg/L', limits: [50, 150, 250, 350, null] },
  iron: { name: '铁', unit: 'mg/L', limits: [0.1, 0.2, 0.3, 2.0, null] },
  manganese: { name: '锰', unit: 'mg/L', limits: [0.05, 0.05, 0.10, 1.50, null] },
  ammonia: { name: '氨氮（以N计）', unit: 'mg/L', limits: [0.02, 0.10, 0.50, 1.50, null] },
  nitrite: { name: '亚硝酸盐（以N计）', unit: 'mg/L', limits: [0.01, 0.10, 1.00, 4.80, null] },
  nitrate: { name: '硝酸盐（以N计）', unit: 'mg/L', limits: [2.0, 5.0, 20.0, 30.0, null] },
  fluoride: { name: '氟化物', unit: 'mg/L', limits: [1.0, 1.0, 1.0, 2.0, null] },
  volatilePhenols: { name: '挥发酚类（以苯酚计）', unit: 'mg/L', limits: [0.001, 0.001, 0.002, 0.01, null] },
  codmn: { name: '耗氧量（CODMn法，以O₂计）', unit: 'mg/L', limits: [1.0, 2.0, 3.0, 10.0, null] },
  sodium: { name: '钠', unit: 'mg/L', limits: [100, 150, 200, 400, null] },
  cyanide: { name: '氰化物', unit: 'mg/L', limits: [0.001, 0.01, 0.05, 0.1, null] },
  coliform: { name: '总大肠菌群', unit: 'CFU/100mL', limits: [3.0, 3.0, 3.0, 100, null] },
  colonies: { name: '菌落总数', unit: 'CFU/mL', limits: [100, 100, 100, 1000, null] },
};
// 标准中总大肠菌群采用 MPN/100mL 或 CFU/100mL，I～III类为≤3.0、IV类≤100、V类>100（单位口径以标准原文为准）。

// ---------------------------------------------------------------------------
// 国家危险废物名录（2025年版）常用条目摘录（HW08/HW09/HW12/HW13/HW17/HW29/HW31/HW34/HW35/HW49）
// 仅作初筛，完整判别须按名录原文、行业来源、工艺、豁免管理清单及鉴别标准。
// ---------------------------------------------------------------------------
const HAZARDOUS_WASTE_META = {
  standard: '《国家危险废物名录（2025年版）》',
  effective: '2025-01-01',
  note: '名录按“行业来源—废物代码—危险废物”匹配。本工具仅摘录常见条目，不能覆盖全部名录；检索不到不等于不属于危险废物。类别以“HW+两位数字”表示。列入附录《危险废物豁免管理清单》的，在所列豁免环节、满足豁免条件时，可按豁免内容管理。危险特性：T毒性、C腐蚀性、I易燃性、R反应性、In感染性。',
  source: SOURCES.hazardousWaste2025,
  legend: { T: '毒性', C: '腐蚀性', I: '易燃性', R: '反应性', In: '感染性' },
};

const HW = (category, code, description, hazards, aliases = '', industry = '') => ({
  category, code, description, hazards, aliases, industry,
});

const HAZARDOUS_WASTE = [
  // HW08 废矿物油与含矿物油废物
  HW('HW08 废矿物油与含矿物油废物', '900-210-08', '含油废水处理中隔油、气浮、沉淀等处理过程中产生的浮油、浮渣和污泥（不包括废水生化处理污泥）', 'T,I', '含油污泥 隔油池浮油 气浮浮渣 污油泥', '非特定行业'),
  HW('HW08 废矿物油与含矿物油废物', '900-214-08', '车辆、轮船及其他机械维修过程中产生的废发动机油、制动器油、自动变速器油、齿轮油等废润滑油', 'T,I', '废机油 废发动机油 汽修废油 废齿轮油 废制动器油 废自动变速器油', '非特定行业'),
  HW('HW08 废矿物油与含矿物油废物', '900-217-08', '使用工业齿轮油进行机械设备润滑过程中产生的废润滑油', 'T,I', '工业齿轮油 废润滑油 设备润滑废油', '非特定行业'),
  HW('HW08 废矿物油与含矿物油废物', '900-218-08', '液压设备维护、更换和拆解过程中产生的废液压油', 'T,I', '废液压油 液压油', '非特定行业'),
  HW('HW08 废矿物油与含矿物油废物', '900-220-08', '变压器维护、更换和拆解过程中产生的废变压器油', 'T,I', '废变压器油 变压器油', '非特定行业'),
  HW('HW08 废矿物油与含矿物油废物', '900-249-08', '其他生产、销售、使用过程中产生的废矿物油及沾染矿物油的废弃包装物', 'T,I', '废矿物油 废油桶 沾油包装物', '非特定行业'),
  // HW09 油/水、烃/水混合物或者乳化液
  HW('HW09 油/水、烃/水混合物或者乳化液', '900-006-09', '使用切削油或者切削液进行机械加工过程中产生的油/水、烃/水混合物或者乳化液', 'T', '废切削液 切削油 乳化液 机加工废液', '非特定行业'),
  HW('HW09 油/水、烃/水混合物或者乳化液', '900-007-09', '其他工艺过程中产生的废弃的油/水、烃/水混合物或者乳化液', 'T', '废乳化液 油水混合物 烃水混合物', '非特定行业'),
  // HW12 染料、涂料废物
  HW('HW12 染料、涂料废物', '900-252-12', '使用油漆（不包括水性漆）、有机溶剂进行喷漆、上漆过程中过喷漆雾湿法捕集产生的漆渣，以及喷涂工位和管道清理过程产生的落地漆渣', 'T,I', '漆渣 喷漆漆渣 过喷漆雾 喷漆房清理 废漆渣', '非特定行业'),
  HW('HW12 染料、涂料废物', '900-256-12', '使用酸、碱或者有机溶剂清洗容器设备过程中剥离下的废油漆、废染料、废涂料', 'T,I,C', '清洗废油漆 废涂料 废染料 容器清洗', '非特定行业'),
  HW('HW12 染料、涂料废物', '900-299-12', '生产、销售及使用过程中产生的失效、变质、不合格、淘汰、伪劣的油墨、染料、颜料、油漆（不包括水性漆）', 'T', '废油漆 废油墨 废染料 废颜料 过期油漆', '非特定行业'),
  // HW13 有机树脂类废物
  HW('HW13 有机树脂类废物', '900-014-13', '废弃的粘合剂和密封剂（不包括水基型和热熔型粘合剂和密封剂）', 'T', '废胶水 废粘合剂 废密封剂 胶黏剂', '非特定行业'),
  HW('HW13 有机树脂类废物', '900-015-13', '湿法冶金、表面处理和制药行业重金属、抗生素提取、分离过程产生的废弃离子交换树脂，以及工业废水处理过程产生的废弃离子交换树脂', 'T', '废离子交换树脂 废树脂 离子交换树脂', '非特定行业'),
  // HW17 表面处理废物
  HW('HW17 表面处理废物', '336-052-17', '使用锌和电镀化学品进行镀锌产生的废槽液、槽渣和废水处理污泥', 'T', '镀锌废液 镀锌污泥 电镀锌 废槽液', '金属表面处理及热处理加工'),
  HW('HW17 表面处理废物', '336-054-17', '使用镍和电镀化学品进行镀镍产生的废槽液、槽渣和废水处理污泥', 'T', '镀镍废液 镀镍污泥 电镀镍 废槽液', '金属表面处理及热处理加工'),
  HW('HW17 表面处理废物', '336-064-17', '金属或塑料表面酸（碱）洗、除油、除锈、洗涤、磷化、出光、化抛工艺产生的废腐蚀液、废洗涤液、废槽液、槽渣和废水处理污泥（不包括喷砂、磨光、抛光产生的粉尘）', 'T', '酸洗废液 碱洗废液 磷化渣 除油废液 表面处理污泥', '金属表面处理及热处理加工'),
  // HW29 含汞废物
  HW('HW29 含汞废物', '900-023-29', '生产、销售及使用过程中产生的废含汞荧光灯管及其他废含汞电光源，及废弃含汞电光源处理处置过程中产生的废荧光粉、废活性炭和废水处理污泥', 'T', '废荧光灯管 含汞灯管 节能灯 荧光粉 含汞电光源', '非特定行业'),
  HW('HW29 含汞废物', '900-024-29', '生产、销售及使用过程中产生的废含汞温度计、废含汞血压计、废含汞真空表、废含汞压力计、废氧化汞电池和废汞开关，以及《关于汞的水俣公约》管控的其他废含汞非电子测量仪器', 'T', '含汞温度计 含汞血压计 废汞开关 氧化汞电池 水银温度计', '非特定行业'),
  // HW31 含铅废物
  HW('HW31 含铅废物', '900-052-31', '废铅蓄电池及废铅蓄电池拆解过程中产生的废铅板、废铅膏和酸液', 'T,C', '废铅蓄电池 铅酸电池 电瓶 电池 蓄电池', '非特定行业'),
  // HW34 废酸
  HW('HW34 废酸', '900-300-34', '使用酸进行清洗产生的废酸液', 'C,T', '废酸 废酸液 酸洗废酸 清洗废酸', '非特定行业'),
  HW('HW34 废酸', '900-349-34', '生产、销售及使用过程中产生的失效、变质、不合格、淘汰、伪劣的强酸性擦洗粉、清洁剂、污迹去除剂以及其他强酸性废酸液和酸渣', 'C,T', '废强酸 酸渣 酸性清洁剂', '非特定行业'),
  // HW35 废碱
  HW('HW35 废碱', '900-352-35', '使用碱进行清洗产生的废碱液', 'C,T', '废碱 废碱液 碱洗废液 清洗废碱', '非特定行业'),
  HW('HW35 废碱', '900-355-35', '使用碱进行氧化膜浸蚀产生的废碱液', 'C,T', '氧化膜浸蚀废碱 碱蚀废液', '非特定行业'),
  HW('HW35 废碱', '900-399-35', '生产、销售及使用过程中产生的失效、变质、不合格、淘汰、伪劣的强碱性擦洗粉、清洁剂、污迹去除剂以及其他强碱性废碱液、固态碱和碱渣', 'C,T', '废强碱 碱渣 强碱性清洁剂', '非特定行业'),
  // HW49 其他废物
  HW('HW49 其他废物', '900-039-49', '烟气、VOCs治理过程（不包括餐饮行业油烟治理过程）产生的废活性炭，化学原料和化学制品脱色（不包括有机合成食品添加剂脱色）、除杂、净化过程产生的废活性炭（不包括900-405-06、772-005-18、261-053-29、265-002-29、384-003-29、387-001-29类危险废物）', 'T', '废活性炭 VOCs治理废活性炭 烟气脱硫脱硝废活性炭 活性炭', '非特定行业'),
  HW('HW49 其他废物', '900-041-49', '含有或者沾染毒性、感染性危险废物的废弃的包装物、容器、过滤吸附介质', 'T/In', '危废包装物 废包装桶 沾染危废容器 过滤吸附介质 废滤芯', '非特定行业'),
  HW('HW49 其他废物', '900-045-49', '废电路板（包括已拆除或者未拆除元器件的废弃电路板），及废电路板拆解过程产生的废弃的CPU、显卡、声卡、内存、含电解液的电容器、含金等贵金属的连接件', 'T', '废电路板 废线路板 废PCB 废CPU 废显卡', '非特定行业'),
  HW('HW49 其他废物', '900-047-49', '生产、研究、开发、教学、环境检测（监测）活动中，化学和生物实验室（不包含感染性医学实验室及医疗机构化验室）产生的含氰、氟、重金属无机废液及无机废液处理产生的残渣、残液，含矿物油、有机溶剂、甲醛有机废液，废酸、废碱，具有危险特性的残留样品，以及沾染上述物质的一次性实验用品、包装物（不包括按实验室管理要求清洗后的实验室用品和试剂包装物）、过滤吸附介质等', 'T/C/I/R', '实验室废液 实验室废物 废试剂 废有机溶剂 实验废液', '非特定行业'),
];

const DISCLAIMER = '本工具输出为合规辅助信息，不构成法律意见。法规与标准可能修订，请以官方现行有效文本、环评批复、排污许可证及主管部门要求为准。';

return { DATA_AS_OF, SOURCES, CODE_INFO, EIA_CATALOGS, GRID_FACTORS, AIR_META, AIR_STANDARDS, AIR_LIMITS, AIR_POLLUTANTS, AIR_AVERAGES, airUnit, SURFACE_WATER_META, SURFACE_WATER_CLASSES, SURFACE_WATER_LIMITS, WASTEWATER_META, WASTEWATER_LEVELS, WASTEWATER_LIMITS, NOISE_META, NOISE_AREAS, LAW_ENTRIES, AQI_IAQI, AQI_BREAKPOINTS, AQI_META, AQI_LEVELS, INDOOR_META, INDOOR_INDICATORS, GROUNDWATER_META, GROUNDWATER_CLASSES, GROUNDWATER_LIMITS, HAZARDOUS_WASTE_META, HAZARDOUS_WASTE, DISCLAIMER };
})();
const __engine = (function () {
const { AIR_LIMITS, AIR_META, SURFACE_WATER_LIMITS, SURFACE_WATER_META, WASTEWATER_LIMITS, WASTEWATER_META, NOISE_AREAS, NOISE_META, GRID_FACTORS, LAW_ENTRIES, SOURCES, CODE_INFO, DISCLAIMER, AIR_STANDARDS, AQI_BREAKPOINTS, AQI_IAQI, AQI_META, AQI_LEVELS, INDOOR_META, INDOOR_INDICATORS, GROUNDWATER_META, GROUNDWATER_CLASSES, GROUNDWATER_LIMITS, HAZARDOUS_WASTE_META, HAZARDOUS_WASTE, } = __data;
class InputError extends Error {
  constructor(message) {
    super(message);
    this.name = 'InputError';
  }
}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const round = (v, d = 3) => {
  const f = 10 ** d;
  return Math.round((v + Number.EPSILON) * f) / f;
};

function requireNumber(v, label, { allowZero = false } = {}) {
  const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
  if (typeof n !== 'number' || !Number.isFinite(n)) throw new InputError(`${label}必须为有限数字`);
  if (n < 0 || (!allowZero && n === 0)) throw new InputError(`${label}必须${allowZero ? '大于或等于0' : '大于0'}`);
  return n;
}

function optionalNumber(v, label, opts) {
  if (v === undefined || v === null || v === '') return undefined;
  return requireNumber(v, label, opts);
}

function optionalBool(v, label) {
  if (v === undefined || v === null) return false;
  if (typeof v === 'boolean') return v;
  if (v === '是' || v === 'true') return true;
  if (v === '否' || v === 'false') return false;
  throw new InputError(`${label}必须为布尔值（true/false）`);
}

/* ------------------------------------------------------------------ */
/* 第2类：碳核算                                                        */
/* ------------------------------------------------------------------ */

function resolveRegion(region) {
  if (region === undefined || region === null || region === '') return { key: '全国', name: '全国电网', value: GRID_FACTORS.national.value };
  const key = String(region).trim();
  if (key === '全国' || key === 'national') return { key: '全国', name: '全国电网', value: GRID_FACTORS.national.value };
  const map = { 华北: '华北', 东北: '东北', 华东: '华东', 华中: '华中', 西北: '西北', 南方: '南方' };
  const regionKey = map[key];
  if (!regionKey) throw new InputError(`region 仅支持：全国、华北、东北、华东、华中、西北、南方（收到：${key}）`);
  return { key: regionKey, name: `${regionKey}区域电网`, value: GRID_FACTORS.regions[regionKey] };
}

function resolveScope(scope) {
  const s = String(scope ?? '').trim().toLowerCase();
  if (s === 'scope1' || s === '1' || s === '范围1') return 'scope1';
  if (s === 'scope2' || s === '2' || s === '范围2') return 'scope2';
  if (s === 'scope3' || s === '3' || s === '范围3') return 'scope3';
  throw new InputError('activities[].scope 仅支持 scope1、scope2、scope3（或 1/2/3）');
}

function factorInTonnes(unit) {
  const u = String(unit ?? '').trim().toLowerCase();
  if (u === '' || u.startsWith('kg')) return false;
  if (u === 't' || u.startsWith('tco2') || u.startsWith('t-co2') || u.startsWith('tonne')) return true;
  throw new InputError('activities[].factorUnit 仅支持 kgCO2e/单位 或 tCO2e/单位');
}

function carbonAccount(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const region = resolveRegion(args.region);
  const revenue = optionalNumber(args.revenue, 'revenue（营业收入，万元）');
  const electricityKwh = optionalNumber(args.electricityKwh, 'electricityKwh（外购电量，kWh）');
  const rawActivities = Array.isArray(args.activities) ? args.activities : [];
  if (rawActivities.length > 500) throw new InputError('activities 最多 500 项');

  const normalized = rawActivities.map((a, i) => ({ raw: a, index: i }));
  if (electricityKwh !== undefined) {
    normalized.push({
      index: normalized.length,
      shorthand: true,
      raw: { name: '外购电力', scope: 'scope2', amount: electricityKwh, unit: 'kWh' },
    });
  }
  if (!normalized.length) throw new InputError('请至少提供一项 activities，或提供 electricityKwh（外购电量）');

  const items = [];
  const byScope = { scope1: 0, scope2: 0, scope3: 0 };
  normalized.forEach(({ raw, index, shorthand }) => {
    const label = `activities[${index}]`;
    if (!isObj(raw)) throw new InputError(`${label} 必须为对象`);
    const scope = resolveScope(raw.scope);
    const amount = requireNumber(raw.amount, `${label}.amount`);
    const unit = raw.unit === undefined || raw.unit === null || String(raw.unit).trim() === ''
      ? (scope === 'scope2' ? 'kWh' : '单位')
      : String(raw.unit).trim();
    let factor;
    let factorUnit;
    let factorSource;
    if (raw.factor !== undefined && raw.factor !== null && raw.factor !== '') {
      factor = requireNumber(raw.factor, `${label}.factor`);
      factorUnit = raw.factorUnit === undefined || raw.factorUnit === null || String(raw.factorUnit).trim() === ''
        ? 'kgCO2e/单位'
        : String(raw.factorUnit).trim();
      factorSource = raw.factorSource ? String(raw.factorSource) : '用户提供';
    } else if (scope === 'scope2' && unit.toLowerCase() === 'kwh') {
      factor = region.value;
      factorUnit = 'kgCO2/kWh';
      factorSource = `内置电网因子（${region.name}，${GRID_FACTORS.year}年）`;
    } else {
      throw new InputError(`${label}：非外购电力（kWh）的活动必须提供排放因子 factor 及其单位 factorUnit`);
    }
    if (raw.factor !== undefined && raw.factor !== null && raw.factor !== '' && scope === 'scope2' && unit.toLowerCase() === 'kwh' && raw.factorUnit === undefined) {
      throw new InputError(`${label}：自定义电力排放因子时必须同时提供 factorUnit（kgCO2/kWh 或 tCO2/kWh）`);
    }
    const inTonnes = factorInTonnes(factorUnit);
    const emissions = inTonnes ? amount * factor : (amount * factor) / 1000;
    byScope[scope] += emissions;
    items.push({
      name: raw.name ? String(raw.name).slice(0, 60) : (shorthand ? '外购电力' : `活动${index + 1}`),
      scope,
      amount: round(amount, 6),
      unit,
      factor: round(factor, 6),
      factorUnit,
      emissionsTCO2e: round(emissions, 6),
      factorSource,
    });
  });

  const total = byScope.scope1 + byScope.scope2 + byScope.scope3;
  return {
    ok: true,
    totalTCO2e: round(total, 4),
    totalTonnesCO2e: round(total, 4),
    byScope: {
      scope1: round(byScope.scope1, 4),
      scope2: round(byScope.scope2, 4),
      scope3: round(byScope.scope3, 4),
    },
    intensity: revenue !== undefined
      ? { value: round(total / revenue, 4), unit: 'tCO2e/万元营业收入', revenueWanYuan: revenue }
      : null,
    gridFactor: { region: region.name, value: region.value, unit: 'kgCO2/kWh', year: GRID_FACTORS.year, source: SOURCES.gridFactor2023.label, sourceUrl: SOURCES.gridFactor2023.url },
    items,
    notes: [
      '核算边界、排放源完整性及排放因子适用性由使用人根据实际情况复核；范围3仅按用户提供的活动数据与因子计算。',
      '内置电网因子仅适用于外购电力且未提供自定义因子的场景；其他能源或工艺过程须提供排放因子。',
      '结果用于初步测算，不能替代第三方核查或主管部门认可的自查报告。',
    ],
    disclaimer: DISCLAIMER,
  };
}

function carbonMarketCompliance(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const verified = optionalNumber(args.verifiedEmissions, 'verifiedEmissions（核查确认排放量，tCO2e）', { allowZero: true });
  const allowance = optionalNumber(args.allowance, 'allowance（免费分配配额量，tCO2e）', { allowZero: true });
  const marketPrice = optionalNumber(args.marketPrice, 'marketPrice（清缴时限前1个月市场交易平均成交价格，元/吨）');
  const dqIssues = optionalBool(args.hasDataQualityIssues, 'hasDataQualityIssues');
  if ((verified === undefined) !== (allowance === undefined)) {
    throw new InputError('verifiedEmissions 与 allowance 需同时提供，或同时省略以只生成合规义务清单');
  }

  const obligations = [
    { id: 'dq-plan', requirement: '制定并严格执行温室气体排放数据质量控制方案，计量器具依法检定或校准。', basis: '碳排放权交易管理暂行条例（2026年修订）第十一条' },
    { id: 'report', requirement: '如实统计核算温室气体排放量，编制上一年度排放报告并按规定报送主管部门。', basis: '生态环境法典第1037条；暂行条例第十一条' },
    { id: 'records', requirement: '年度排放报告所涉数据原始记录和管理台账至少保存五年；按规定公开排放量、排放设施、统计核算方法等。', basis: '暂行条例第十一条' },
    { id: 'verification', requirement: '配合主管部门的核查及技术审核，如实提供相关资料。', basis: '暂行条例第十二条' },
    { id: 'surrender', requirement: '按核查结果和规定时限足额清缴配额；可通过全国碳市场购买配额或按规定购买核证自愿减排量。', basis: '生态环境法典第1037条；暂行条例第十四条' },
    { id: 'nonfossil', requirement: '消费非化石能源电力的，可按国家规定申请对配额和排放量作相应调整。', basis: '暂行条例第三十一条' },
    { id: 'inspection', requirement: '配合现场检查，如实提供资料，不得拒绝、阻碍。', basis: '暂行条例第十七条、第二十六条' },
  ];
  const result = {
    ok: true,
    obligations,
    risks: [],
    warnings: [],
    sources: [
      { name: '中华人民共和国生态环境法典', info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行`, url: SOURCES.code.url },
      { name: '碳排放权交易管理暂行条例（2026年修订）', url: SOURCES.carbonRegulation.url },
    ],
    disclaimer: DISCLAIMER,
  };

  if (verified === undefined) {
    result.gapTCO2e = null;
    result.status = '待评估（未提供排放量与配额数据）';
    result.risks.push({ level: '待评估', issue: '请结合核查确认排放量与配额量判断是否存在履约缺口。' });
  } else {
    const gap = verified - allowance;
    result.verifiedEmissions = verified;
    result.allowance = allowance;
    result.gapTCO2e = round(gap, 4);
    result.marketPrice = marketPrice ?? null;
    if (gap > 0) {
      result.status = '存在履约缺口';
      const risk = {
        level: '高',
        issue: `核查确认排放量超出免费分配配额 ${round(gap, 4)} tCO2e，需在清缴时限内足额清缴。`,
        penaltyBasis: '暂行条例第二十四条：责令限期改正，处100万元以上500万元以下罚款；逾期未改正的，按清缴时限前1个月市场交易平均成交价格的5至10倍处罚未清缴部分，并可视情责令停产整治。',
      };
      if (marketPrice !== undefined) {
        risk.estimatedAdditionalPenaltyYuan = {
          lower: round(gap * marketPrice * 5, 2),
          upper: round(gap * marketPrice * 10, 2),
          formula: '未清缴部分 × 市场价 × 5～10倍',
        };
      } else {
        risk.estimatedAdditionalPenaltyYuan = null;
        risk.note = '如提供 marketPrice（清缴时限前1个月市场交易平均成交价格），可测算逾期未改正的加重罚款区间。';
      }
      result.risks.push(risk);
    } else {
      result.status = gap === 0 ? '配额与排放量持平' : '配额有结余';
      result.risks.push({
        level: gap === 0 ? '低' : '低',
        issue: gap === 0 ? '排放量与配额持平，仍需按期足额清缴。' : `配额结余 ${round(-gap, 4)} tCO2e，可按交易规则依法处置；仍须按期履行清缴义务。`,
      });
    }
  }

  if (dqIssues) {
    result.warnings.push({
      level: '高',
      issue: '存在数据质量控制或报告真实性问题线索：重点排放单位篡改、伪造数据或编制虚假报告等，可能被没收违法所得并处50万元以上200万元以下罚款；无违法所得或不足50万元的，处50万元以上200万元以下罚款，并可能被核减下一年度配额、责令停产整治。',
      basis: '生态环境法典第1036条；暂行条例第二十二条',
    });
  }
  result.deadlineNote = '清缴时限、配额分配与调整以国务院生态环境主管部门当年发布的公告和通知为准。';
  return result;
}

/* ------------------------------------------------------------------ */
/* 第3类：环评与排污许可                                                */
/* ------------------------------------------------------------------ */

function resolveConstructionNature(value) {
  if (value === undefined || value === null || value === '') return '新建';
  const v = String(value).trim();
  if (['新建', '改建', '扩建', '技术改造'].includes(v)) return v;
  throw new InputError('constructionNature 仅支持：新建、改建、扩建、技术改造');
}

function resolveProjectCategory(value) {
  if (value === undefined || value === null || value === '') return '未提供';
  const v = String(value).trim();
  if (['报告书', '报告表', '登记表', '不纳入', '未提供'].includes(v)) return v;
  throw new InputError('projectCategory 仅支持：报告书、报告表、登记表、不纳入（或省略）');
}

function eiaChecklist(args) {
  const input = isObj(args) ? args : {};
  const category = resolveProjectCategory(input.projectCategory);
  const nature = resolveConstructionNature(input.constructionNature);
  const sensitive = optionalBool(input.isSensitiveArea, 'isSensitiveArea');
  const now = new Date();
  const useNext = now.getTime() >= Date.parse('2027-01-01T00:00:00+08:00');
  const catalog = useNext
    ? { name: '《建设项目环境影响评价分类管理名录（2027年版）》', note: '自2027年1月1日起施行；建设单位应按项目具体行业和工艺逐项比对名录确定环评类别。' }
    : { name: '《建设项目环境影响评价分类管理名录（2021年版）》', note: '2026年12月31日前按2021年版执行；2027年1月1日起按2027年版执行，届时请以新版名录重新比对。' };

  const steps = [
    { id: 'classify', phase: '前期判定', action: `对照${catalog.name}，结合行业、规模、位置、工艺和环保措施确定环评类别；当前输入类别：${category}。`, basis: '生态环境法典第95条' },
    { id: 'filing-draft', phase: '文件编制', action: '报告书/报告表：建设单位可自行编制或委托技术单位编制，并对环评文件内容和结论负责；技术单位不得与审批部门存在利益关系，编制主持人和主要编制人员应对环评文件承担相应责任。登记表：按规定备案。', basis: '生态环境法典第96条、第98条' },
    { id: 'public', phase: '文件编制', action: '编制环境影响报告书、报告表的，应依法公开环评文件相关信息，听取公民、法人和其他组织的意见（报告书依法需要公众参与的，按法定程序开展）。', basis: '生态环境法典相关公众参与规定' },
    { id: 'approval', phase: '审批', action: '报告书、报告表报有审批权的生态环境主管部门审批；审批部门自收到之日起60日内作出审批决定，不能作出决定的应告知建设单位，可延长，但最长不超过30日；国家规定需要保密的除外。', basis: '生态环境法典第102条' },
    { id: 'rejection-check', phase: '审批', action: '排查是否存在不予批准的法定情形（选址布局规模违反法律法规和规划、区域环境质量不达标且措施不足、污染防治措施不能确保达标、未针对原有环境问题提出措施、环评文件存在严重质量问题等）。', basis: '生态环境法典第105条' },
    { id: 'major-change', phase: '变更管理', action: '项目性质、规模、地点、采用的生产工艺或污染防治生态保护措施发生重大变动的，应重新报批环评文件。', basis: '生态环境法典第106条' },
    { id: 'late-start', phase: '变更管理', action: '环评文件自批准之日起超过五年方决定开工建设的，应报原审批部门重新审核。', basis: '生态环境法典第106条' },
    { id: 'construction', phase: '建设运营', action: '建设过程中落实环评文件及批复要求，防止、减少环境污染和生态破坏；建设项目需要配套建设的环境保护设施，必须与主体工程同时设计、同时施工、同时投产使用。', basis: '生态环境法典及建设项目环境保护管理规定' },
    { id: 'acceptance', phase: '建设运营', action: '编制环境影响报告书、报告表的建设项目，其配套建设的环境保护设施经验收合格后，方可投入生产或者使用；不得在验收中弄虚作假。', basis: '生态环境法典第120条' },
    { id: 'post-eval', phase: '持续管理', action: '项目建设、运行过程中产生不符合经审批环评文件情形的，依法开展环境影响后评价并落实改进措施。', basis: '生态环境法典第109条' },
  ];

  const warnings = [];
  if (category === '未提供') {
    warnings.push('未提供 projectCategory：请先对照《建设项目环境影响评价分类管理名录》确定应编制报告书、报告表还是填报登记表；不得仅凭本清单直接开工。');
  }
  if (nativeType(nature)) warnings.push('改建、扩建和技术改造项目：环评文件应对原有环境污染和生态破坏提出有效防治措施，并注意“以新带老”。');
  if (sensitive) warnings.push('位于或邻近生态保护红线、自然保护地、饮用水水源保护区等敏感区域的，应重点核查选址准入和禁止性规定，并按规定强化生态保护和污染防治措施。');
  warnings.push('未依法报批或重新报批环评文件擅自开工建设的，将被责令停止建设并处罚款（报告书项目20万–100万元、情节严重100万–1000万元；报告表项目10万–50万元、情节严重50万–500万元），可责令恢复原状；拒不执行停止建设决定的，可依法拘留。');

  return {
    ok: true,
    category, nature, sensitiveArea: sensitive,
    catalog,
    steps,
    warnings,
    sources: [
      { name: '中华人民共和国生态环境法典', info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行`, url: SOURCES.code.url },
      { name: catalog.name, info: useNext ? '生态环境部令第41号，2027-01-01施行' : '生态环境部令第16号，2026-12-31前有效' },
    ],
    disclaimer: DISCLAIMER,
  };
}
function nativeType(n) { return n === '改建' || n === '扩建' || n === '技术改造'; }

function resolvePermitLevel(level) {
  const v = String(level ?? '').trim();
  if (v === '重点管理' || v === '简化管理' || v === '排污登记' || v === '登记') return v === '登记' ? '排污登记' : v;
  throw new InputError('level 仅支持：重点管理、简化管理、排污登记（或“登记”）');
}

function permitChecklist(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象，且需提供 level（重点管理/简化管理/排污登记）');
  const level = resolvePermitLevel(args.level);
  const tasks = [];
  if (level === '重点管理' || level === '简化管理') {
    tasks.push({
      id: 'apply', phase: '申领', action: '按规定申请取得排污许可证；未取得排污许可证的，不得排放污染物。', basis: '生态环境法典第174–181条',
    });
    tasks.push({
      id: 'contents', phase: '申领', action: '按排污许可证载明的污染物排放种类、浓度、排放量、排放去向、自行监测、台账记录、执行报告等要求运行管理。', basis: '生态环境法典第174–181条',
    });
    if (level === '重点管理') {
      tasks.push({ id: 'auto-monitor', phase: '运行', action: '依法安装、使用污染物排放自动监测设备，并与生态环境主管部门监控设备联网；保证设备正常运行，发现数据异常及时报告、检查、修复。', basis: '生态环境法典第184条' });
    }
    tasks.push({ id: 'self-monitor', phase: '运行', action: '按国家有关规定和监测规范对所排放污染物开展自行监测并保存原始记录；建立环境管理台账记录制度，台账保存期限不得少于五年。', basis: '生态环境法典第183条' });
    tasks.push({ id: 'report-execution', phase: '报告', action: '如实报告污染物排放行为、排放浓度、排放量等，落实执行报告要求。', basis: '生态环境法典第185条' });
  } else {
    tasks.push({ id: 'register', phase: '登记', action: '按规定填报排污登记表，实行排污登记管理。', basis: '生态环境法典第186条' });
  }
  tasks.push({ id: 'validity', phase: '变更', action: '留意排污许可证五年有效期；需要延续、变更许可证或出现新建、改建、扩建排放污染物项目等法定重新申请情形的，应按规定及时办理相应手续。', basis: '生态环境法典第182条' });
  tasks.push({ id: 'inspection', phase: '监督', action: '依法接受生态环境主管部门监督检查，如实反映情况、提供资料。', basis: '生态环境法典相关监督检查规定' });

  return {
    ok: true,
    level,
    tasks,
    warnings: [
      '未取得排污许可证排放污染物、超过许可排放浓度或许可排放量排放污染物的，均属违法行为，可能被责令改正、限制生产或停产整治，并处罚款。',
      '排污单位适用类别应以固定污染源排污许可分类管理名录和主管部门认定为准。',
    ],
    sources: [{ name: '中华人民共和国生态环境法典', info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行`, url: SOURCES.code.url }],
    disclaimer: DISCLAIMER,
  };
}

function wasteChecklist(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const generator = optionalBool(args.isHazardousWasteGenerator, 'isHazardousWasteGenerator');
  const operating = optionalBool(args.isHazardousWasteOperator, 'isHazardousWasteOperator');
  const tasks = [
    { id: 'identify-plan', phase: '识别与计划', action: '开展固体废物危险特性识别，对属于危险废物的依法制定危险废物管理计划并申报相关信息。', basis: '生态环境法典第1172条' },
    { id: 'label-ledger', phase: '收集贮存', action: '按规定设置危险废物识别标志，建立危险废物管理台账，如实记录有关信息。', basis: '生态环境法典第1173条、第1175条' },
    { id: 'storage', phase: '收集贮存', action: '按照危险废物贮存污染控制标准建设、管理贮存设施和场所，分类收集、分区贮存，防止扬散、流失、渗漏或其他环境污染。', basis: '生态环境法典及危险废物贮存污染控制标准' },
    { id: 'manifest', phase: '转移', action: '转移危险废物的，按规定填写、运行危险废物转移联单，核实承接方资质并依法办理转移手续。', basis: '生态环境法典及危险废物转移管理办法' },
    { id: 'disposal-contract', phase: '利用处置', action: '委托有许可证的单位收集、贮存、利用、处置危险废物，签订书面合同，核实其经营许可证范围和有效期。', basis: '生态环境法典第1175条' },
    { id: 'license', phase: '经营许可', action: '从事收集、贮存、利用、处置危险废物经营活动的，应依法申请取得危险废物经营许可证；禁止无许可证或者未按照许可证规定从事经营活动。', basis: '生态环境法典及危险废物经营许可证管理办法' },
    { id: 'emergency', phase: '应急', action: '制定危险废物意外事故防范措施和应急预案，并向生态环境主管部门备案；发生事故时立即采取措施并报告。', basis: '生态环境法典及突发环境事件应急管理规定' },
    { id: 'general-solid', phase: '一般工业固废', action: '对一般工业固体废物，依法履行分类收集、贮存、运输、利用处置义务，不得擅自倾倒、堆放、丢弃、遗撒。', basis: '生态环境法典相关固体废物污染防治规定' },
  ];
  const warnings = [
    '未按规定设置危险废物识别标志、建立管理台账、运行转移联单等，可处5万元以上20万元以下罚款；拒不改正的，处20万元以上100万元以下罚款。',
    '无许可证从事收集、贮存、利用、处置危险废物经营活动的，可处20万元以上500万元以下罚款，具体按法典第1175条及相关条款适用。',
  ];
  if (!generator && !operating) warnings.unshift('未说明企业是否产生或经营危险废物：请先对照《国家危险废物名录》和环评文件识别废物属性，本清单仅作一般性指引。');
  return {
    ok: true,
    isHazardousWasteGenerator: generator,
    isHazardousWasteOperator: operating,
    tasks,
    warnings,
    sources: [{ name: '中华人民共和国生态环境法典', info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行`, url: SOURCES.code.url }],
    disclaimer: DISCLAIMER,
  };
}

function emergencyChecklist(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const risk = args.riskLevel === '较大' || args.riskLevel === '重大' ? args.riskLevel : '一般';
  const tasks = [
    { id: 'assessment', phase: '预防', action: '开展突发环境事件风险评估，识别环境风险源和风险防控措施，编制（或修订）突发环境事件应急预案。', basis: '生态环境法典第123条及突发环境事件应急管理规定' },
    { id: 'plan-filing', phase: '预防', action: '按规定将应急预案报生态环境主管部门备案，并按规定公开或告知周边可能受影响的居民和单位。', basis: '生态环境法典第123条及突发环境事件应急管理规定' },
    { id: 'resources', phase: '预防', action: '配备必要的环境应急装备、物资和设施，建立环境应急队伍，开展环境应急培训和演练，并做好记录。', basis: '突发环境事件应急管理规定' },
    { id: 'risk-control', phase: '预防', action: '落实环境风险防控设施和措施，确保事故废水、消防水等得到有效收集和处置，防止污染物进入外环境。', basis: '生态环境法典及突发环境事件应急管理规定' },
    { id: 'response', phase: '响应', action: '发生或可能发生突发环境事件时，立即启动应急预案，采取切断污染源、控制扩散等措施，并按规定向生态环境主管部门和其他有关部门报告。', basis: '生态环境法典第123条及突发环境事件应急管理规定' },
    { id: 'review', phase: '事后', action: '事件处置结束后开展环境损害评估与原因分析，对应急预案和风险防控措施进行修订完善。', basis: '突发环境事件应急管理规定' },
    { id: 'penalty', phase: '责任', action: '未按规定制定风险防范措施和应急预案并备案等，可能被责令改正、处罚款（相关罚则金额区间约1万–10万元，逾期不改可提高），并可能被责令停产整治。', basis: '生态环境法典相关罚则（以法典第12章具体条文为准）' },
  ];
  return {
    ok: true,
    riskLevel: risk,
    tasks,
    warnings: [
      '较大、重大环境风险企业通常需按更严格的要求开展风险评估、备案和演练；具体频次和备案层级以属地生态环境主管部门要求为准。',
      '涉及危险化学品、尾矿库、危险废物、辐射等特殊风险源的，还应执行相应专项规定。',
    ],
    sources: [{ name: '中华人民共和国生态环境法典', info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行`, url: SOURCES.code.url }],
    disclaimer: DISCLAIMER,
  };
}

/* ------------------------------------------------------------------ */
/* 第2类：达标判定                                                      */
/* ------------------------------------------------------------------ */

function pickAirPollutant(value) {
  const name = String(value ?? '').trim();
  const map = { PM2_5: 'PM2.5', PM25: 'PM2.5', 'PM2.5': 'PM2.5', O3: 'O3', '臭氧': 'O3', CO: 'CO', SO2: 'SO2', NO2: 'NO2', NOX: 'NOx', 'NOx': 'NOx', '氮氧化物': 'NOx', TSP: 'TSP', '颗粒物': 'PM10' };
  return map[name] || map[name.toUpperCase()] || name;
}

function airCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const pollutant = pickAirPollutant(args.pollutant);
  const value = requireNumber(args.value, 'value（监测浓度）', { allowZero: true });
  const standard = args.standard === undefined || args.standard === null || args.standard === '' ? '二级' : String(args.standard).trim();
  if (!['一级', '二级'].includes(standard)) throw new InputError('standard 仅支持：一级 或 二级');
  const phase = args.phase === undefined || args.phase === null || args.phase === '' ? '过渡阶段' : String(args.phase).trim();
  if (!Object.prototype.hasOwnProperty.call(AIR_STANDARDS, phase)) throw new InputError(`phase 仅支持：${Object.keys(AIR_STANDARDS).join('、')}（收到：${phase}）`);
  const average = args.averagingPeriod === undefined || args.averagingPeriod === null || args.averagingPeriod === '' ? '年平均' : String(args.averagingPeriod).trim();
  const table = AIR_STANDARDS[phase];
  const periods = table[standard][pollutant];
  if (!periods) throw new InputError(`pollutant 仅支持：${Object.keys(table[standard]).join('、')}（收到：${pollutant}）`);
  const validPeriods = Object.keys(periods);
  if (!validPeriods.includes(average)) throw new InputError(`${pollutant} 在${standard}标准下支持的平均时段：${validPeriods.join('、')}（收到：${average}）`);
  const limit = periods[average];
  const exceeded = value > limit;
  const ratio = limit > 0 ? value / limit : null;
  return {
    ok: true,
    standard: AIR_META.standard,
    phase,
    pollutant, standardLevel: standard, averagingPeriod: average,
    unit: pollutant === 'CO' ? 'mg/m3' : 'µg/m3',
    measuredValue: value, limitValue: limit,
    exceeded,
    exceedanceRatio: ratio === null ? null : round(ratio, 4),
    exceedancePercent: ratio === null ? null : round((ratio - 1) * 100, 2),
    margin: round(limit - value, 6),
    phaseNote: AIR_META.phaseNote,
    note: `${AIR_META.note} 当前按“${phase}”限值判定。`,
  };
}

function pickWaterIndicator(value) {
  const name = String(value ?? '').trim();
  const map = { 'COD': 'COD', '化学需氧量': 'COD', 'CODMn': '高锰酸盐指数', '高锰酸盐指数': '高锰酸盐指数', '氨氮': '氨氮', 'NH3-N': '氨氮', 'NH3N': '氨氮', '总磷': '总磷', 'TP': '总磷', '总磷(湖库)': '总磷(湖库)', '总磷（湖库）': '总磷(湖库)', 'PH': 'pH', 'pH': 'pH', 'DO': '溶解氧', '溶解氧': '溶解氧', '石油类': '石油类', '挥发酚': '挥发酚', '粪大肠菌群': '粪大肠菌群' };
  const key = map[name] || map[name.toUpperCase()] || (SURFACE_WATER_LIMITS[name] ? name : null);
  if (!key) throw new InputError(`indicator 仅支持：${Object.keys(SURFACE_WATER_LIMITS).join('、')}`);
  return key;
}

function waterCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const indicator = pickWaterIndicator(args.indicator);
  const measured = requireNumber(args.value, 'value（监测值）', { allowZero: true });
  const rawClass = args.standardClass === undefined || args.standardClass === null || args.standardClass === '' ? 'III' : String(args.standardClass).trim().toUpperCase().replace('Ⅱ', 'II').replace('Ⅲ', 'III').replace('Ⅳ', 'IV').replace('Ⅴ', 'V').replace('Ⅰ', 'I');
  const mapClass = { '1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V' };
  const standardClass = mapClass[rawClass] || rawClass;
  if (!['I', 'II', 'III', 'IV', 'V'].includes(standardClass)) throw new InputError('standardClass 仅支持：I、II、III、IV、V');
  const entry = SURFACE_WATER_LIMITS[indicator];
  const classes = ['I', 'II', 'III', 'IV', 'V'];
  const idx = classes.indexOf(standardClass);
  let limit;
  let exceeded;
  let qualityClass;
  if (entry.direction === 'range') {
    if (measured < 0 || measured > 14) throw new InputError('pH 监测值应在 0–14 之间');
    limit = `${entry.min}–${entry.max}`;
    exceeded = measured < entry.min || measured > entry.max;
    qualityClass = exceeded ? '劣V类（pH超出6–9）' : '符合V类及以上';
  } else if (entry.direction === 'min') {
    if (measured > 20) throw new InputError('溶解氧监测值不应大于20 mg/L');
    limit = entry.limits[idx];
    exceeded = measured < limit;
    qualityClass = classes.find((c, i) => measured >= entry.limits[i]) || '劣V类';
  } else {
    limit = entry.limits[idx];
    exceeded = measured > limit;
    qualityClass = classes.find((c, i) => measured <= entry.limits[i]) || '劣V类';
  }
  return {
    ok: true,
    standard: SURFACE_WATER_META.standard,
    indicator,
    unit: entry.unit,
    measuredValue: measured,
    standardClass,
    limit,
    exceeded,
    inferredQualityClass: qualityClass,
    note: `${indicator === 'pH' ? 'pH 为区间限值（6–9）。' : ''}${SURFACE_WATER_META.note} 单指标类别仅是初步判定，水体功能类别需按全部指标中最差类别确定。`,
    caveat: 'GB 3838-2002 的现行有效性和修订情况请以生态环境部最新公告为准。',
  };
}

function pickWastewaterPollutant(value) {
  const name = String(value ?? '').trim();
  const map = { 'COD': 'COD', '化学需氧量': 'COD', 'BOD5': 'BOD5', 'BOD': 'BOD5', '生化需氧量': 'BOD5', 'SS': 'SS', '悬浮物': 'SS', '氨氮': '氨氮', 'NH3-N': '氨氮', '总磷': '总磷', 'TP': '总磷', '石油类': '石油类', 'pH': 'pH', 'PH': 'pH', '色度': '色度' };
  const key = map[name] || map[name.toUpperCase()] || (WASTEWATER_LIMITS[name] ? name : null);
  if (!key) throw new InputError(`pollutant 仅支持：${Object.keys(WASTEWATER_LIMITS).join('、')}`);
  return key;
}

function wastewaterCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const pollutant = pickWastewaterPollutant(args.pollutant);
  const value = requireNumber(args.value, 'value（排放浓度）', { allowZero: true });
  const grade = args.grade === undefined || args.grade === null || args.grade === '' ? '一级' : String(args.grade).trim();
  if (!['一级', '二级', '三级'].includes(grade)) throw new InputError('grade 仅支持：一级、二级、三级');
  const entry = WASTEWATER_LIMITS[pollutant];
  const idx = ['一级', '二级', '三级'].indexOf(grade);
  if (entry.direction === 'range') {
    if (value < 0 || value > 14) throw new InputError('pH 排放值应在 0–14 之间');
    const exceeded = value < entry.min || value > entry.max;
    return {
      ok: true, applicable: true, standard: WASTEWATER_META.standard, pollutant, grade,
      measuredValue: value, unit: entry.unit, limitValue: `${entry.min}–${entry.max}`, exceeded,
      exceedancePercent: null,
      note: `pH 为区间限值（${entry.min}–${entry.max}）。${WASTEWATER_META.note}`,
      caveat: 'GB 8978-1996 的现行有效性和修订情况请以生态环境部最新公告为准。',
    };
  }
  const limit = entry.limits[idx];
  if (limit === null || limit === undefined) {
    return {
      ok: true, applicable: false, standard: WASTEWATER_META.standard, pollutant, grade,
      measuredValue: value, unit: entry.unit, limitValue: null, exceeded: null,
      note: `${grade}标准未规定${pollutant}的排放限值（以标准原文为准）。${WASTEWATER_META.note}`,
      caveat: 'GB 8978-1996 的现行有效性和修订情况请以生态环境部最新公告为准。',
    };
  }
  const exceeded = value > limit;
  const ratio = limit > 0 ? value / limit : null;
  return {
    ok: true,
    applicable: true,
    standard: WASTEWATER_META.standard,
    pollutant, grade, unit: entry.unit,
    measuredValue: value, limitValue: limit,
    exceeded,
    exceedanceRatio: ratio === null ? null : round(ratio, 4),
    exceedancePercent: ratio === null ? null : round((ratio - 1) * 100, 2),
    margin: round(limit - value, 6),
    note: `本工具仅按 GB 8978-1996 表4相应级别限值作直接比较。${WASTEWATER_META.note}`,
    caveat: 'GB 8978-1996 是否仍现行有效及限值调整，请以生态环境部最新公告为准。',
  };
}

function noiseCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const area = args.areaClass === undefined || args.areaClass === null || args.areaClass === '' ? '1' : String(args.areaClass).trim().replace(/类$/, '');
  if (!['0', '1', '2', '3', '4'].includes(area)) throw new InputError('areaClass 仅支持：0、1、2、3、4（代表GB 12348-2008的0–4类声环境功能区）');
  const period = args.period === undefined || args.period === null || args.period === '' ? 'day' : String(args.period).trim().toLowerCase();
  const isDay = ['day', '昼间', '白天'].includes(period);
  const isNight = ['night', '夜间', '晚上'].includes(period);
  if (!isDay && !isNight) throw new InputError('period 仅支持：day（昼间）或 night（夜间）');
  const measured = requireNumber(args.value, 'value（噪声测量值，dB(A)）', { allowZero: true });
  if (measured > 200) throw new InputError('噪声测量值看起来超出合理范围，请核对单位是否为 dB(A)');
  const limit = NOISE_AREAS[area][isDay ? 'day' : 'night'];
  const exceeded = measured > limit;
  return {
    ok: true,
    standard: NOISE_META.standard,
    areaClass: `${area}类`, areaLabel: NOISE_AREAS[area].label, period: isDay ? 'day' : 'night', unit: 'dB(A)',
    measuredValue: measured, limitValue: limit, exceeded,
    excessDb: round(measured - limit, 2),
    note: `本工具按${NOISE_AREAS[area].label}的${isDay ? '昼间' : '夜间'}限值直接比较。${NOISE_META.note}`,
    caveat: 'GB 12348-2008 的现行有效性和修订情况请以生态环境部最新公告为准。',
  };
}

/* ------------------------------------------------------------------ */
/* 法规要点检索                                                         */
/* ------------------------------------------------------------------ */

function legalSearch(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const query = String(args.query ?? '').trim();
  if (!query) throw new InputError('query 不能为空');
  const source = args.source === undefined || args.source === null || args.source === '' ? 'all' : String(args.source).trim();
  if (!['all', 'code', 'carbon'].includes(source)) throw new InputError('source 仅支持：all、code、carbon');
  const limit = args.limit === undefined || args.limit === null || args.limit === '' ? 6 : Number(args.limit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new InputError('limit 必须为 1–20 的整数');

  const pool = LAW_ENTRIES.filter((e) => source === 'all'
    || (source === 'code' ? e.source === 'code' : e.source === 'carbonRegulation'));
  const rawTokens = query.split(/[\s,，。；;、/]+/).filter(Boolean);
  const tokens = rawTokens.map((t) => t.toLowerCase());
  const bigrams = [];
  for (const t of tokens) {
    for (let i = 0; i < t.length - 1; i += 1) bigrams.push(t.slice(i, i + 2));
  }
  const scored = [];
  pool.forEach((entry, idx) => {
    const hay = `${entry.title} ${entry.topic} ${entry.text} ${entry.article} ${entry.law}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += Math.max(2, Math.min(t.length, 8));
    }
    if (score === 0) {
      for (const bg of bigrams) {
        if (bg.length === 2 && hay.includes(bg)) score += 1;
      }
    }
    if (score > 0) scored.push({ entry, score, idx });
  });
  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  const results = scored.slice(0, limit).map(({ entry, score }) => ({
    id: entry.id, law: entry.law, article: entry.article, title: entry.title, text: entry.text, source: entry.source, score,
  }));
  return {
    ok: true,
    query, source, totalMatched: scored.length,
    returned: results.length,
    results,
    availableEntries: pool.length,
    note: results.length === 0
      ? '要点库未命中。请尝试更短的关键词（如“未批先建”“配额清缴”“自行监测”“危险废物”），或提供 source=code / carbon 限定来源。'
      : '要点库为结构化摘要，具体法律适用请以官方公布的法典、行政法规和配套规章原文为准。',
    officialSources: [
      { name: '中华人民共和国生态环境法典', info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行`, url: SOURCES.code.url },
      { name: '碳排放权交易管理暂行条例（2026年修订）', url: SOURCES.carbonRegulation.url },
    ],
    disclaimer: DISCLAIMER,
  };
}

// ===========================================================================
// v2：AQI、室内空气、地下水、危险废物
// ===========================================================================
function roundHalfEven(value, digits = 0) {
  const f = 10 ** digits;
  const x = value * f;
  const floor = Math.floor(x + 1e-12);
  const diff = x - floor;
  if (Math.abs(diff - 0.5) < 1e-9) return (floor % 2 === 0 ? floor : floor + 1) / f;
  return Math.round(x) / f;
}

const AQI_POLLUTANT_FIELDS = [
  { key: 'so2', name: 'SO2', label: 'SO2（二氧化硫）' },
  { key: 'no2', name: 'NO2', label: 'NO2（二氧化氮）' },
  { key: 'co', name: 'CO', label: 'CO（一氧化碳）' },
  { key: 'o3', name: 'O3', label: 'O3（臭氧）' },
  { key: 'pm10', name: 'PM10', label: 'PM10（可吸入颗粒物）' },
  { key: 'pm25', name: 'PM2.5', label: 'PM2.5（细颗粒物）' },
];

function aqiCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const mode = args.mode === undefined || args.mode === null || args.mode === '' ? '日报' : String(args.mode).trim();
  if (!Object.prototype.hasOwnProperty.call(AQI_BREAKPOINTS, mode)) throw new InputError('mode 仅支持：日报 或 实时报');
  const missing = [];
  const input = {};
  for (const p of AQI_POLLUTANT_FIELDS) {
    const v = args[p.key];
    if (v === undefined || v === null || v === '') { missing.push(p.label); continue; }
    input[p.name] = requireNumber(v, `${p.label}浓度`, { allowZero: true });
  }
  if (missing.length > 0) {
    throw new InputError(`AQI ${mode}需要同时提供六项污染物浓度，缺少：${missing.join('、')}。参数名：so2、no2、co、o3、pm10、pm25。`);
  }
  const bpAll = AQI_BREAKPOINTS[mode];
  const items = [];
  for (const name of ['SO2', 'NO2', 'CO', 'O3', 'PM10', 'PM2.5']) {
    const bp = bpAll[name];
    const isCo = name === 'CO';
    const rounded = isCo ? roundHalfEven(input[name], 1) : roundHalfEven(input[name], 0);
    let iaqi;
    let source;
    let note = null;
    if (name === 'SO2' && mode === '实时报' && rounded > 800) {
      iaqi = 200; source = '标准注a上限'; note = 'SO2 1小时平均>800 μg/m³，表3注规定IAQI按200计';
    } else if (name === 'O3' && mode === '日报' && rounded > 800) {
      iaqi = 300; source = '标准注b上限'; note = 'O3 8小时平均>800 μg/m³，表3注规定IAQI按300计';
    } else {
      let raw = null;
      let segFrom = null;
      let segTo = null;
      for (let i = 0; i < bp.length - 1; i += 1) {
        if (bp[i] === null || bp[i + 1] === null) continue;
        if (rounded >= bp[i] && rounded <= bp[i + 1]) {
          raw = ((AQI_IAQI[i + 1] - AQI_IAQI[i]) / (bp[i + 1] - bp[i])) * (rounded - bp[i]) + AQI_IAQI[i];
          segFrom = bp[i]; segTo = bp[i + 1];
          break;
        }
      }
      if (raw !== null) {
        iaqi = Math.ceil(raw - 1e-9);
        source = `线性插值（${segFrom}～${segTo}）`;
      } else {
        iaqi = 500; source = '超最高断点按500计'; note = '浓度高于表3最高断点，AQI以500为上限';
      }
    }
    items.push({
      pollutant: name, unit: isCo ? 'mg/m³' : 'μg/m³',
      inputValue: input[name], roundedValue: rounded,
      iaqi, source, note,
    });
  }
  const aqi = Math.max(...items.map((x) => x.iaqi));
  const level = AQI_LEVELS.find((x) => aqi <= x.max);
  const primaryPollutants = aqi > 50 ? items.filter((x) => x.iaqi === aqi).map((x) => x.pollutant) : [];
  return {
    ok: true,
    standard: AQI_META.standard, effective: AQI_META.effective, mode,
    aqi, level: level.level, category: level.category,
    primaryPollutants,
    primaryPollutantNote: aqi <= 50 ? 'AQI≤50，无首要污染物' : `首要污染物：${primaryPollutants.join('、')}${primaryPollutants.length > 1 ? '（并列）' : ''}`,
    items,
    note: AQI_META.note,
    disclaimer: DISCLAIMER,
  };
}

function indoorAirCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const season = args.season === undefined || args.season === null || args.season === '' ? '夏季' : String(args.season).trim();
  if (!['夏季', '冬季'].includes(season)) throw new InputError('season 仅支持：夏季 或 冬季');
  const results = [];
  for (const [key, def] of Object.entries(INDOOR_INDICATORS)) {
    const raw = args[key];
    if (raw === undefined || raw === null || raw === '') continue;
    const value = requireNumber(raw, `${def.name}（${key}）`, { allowZero: true });
    let compliant;
    let requirement;
    let limit;
    let deviation = null;
    if (def.seasonal) {
      const rule = def.seasonal[season];
      if (rule.min !== undefined && rule.max !== undefined) {
        compliant = value >= rule.min && value <= rule.max;
        requirement = `${rule.min}～${rule.max} ${def.unit}（${season}）`;
        limit = `${rule.min}～${rule.max}`;
        if (value < rule.min) deviation = { type: '低于下限', amount: round(rule.min - value, 4), percent: round(((rule.min - value) / rule.min) * 100, 2) };
        if (value > rule.max) deviation = { type: '高于上限', amount: round(value - rule.max, 4), percent: round(((value - rule.max) / rule.max) * 100, 2) };
      } else {
        compliant = value <= rule.max;
        requirement = `≤${rule.max} ${def.unit}（${season}）`;
        limit = rule.max;
        if (!compliant) deviation = { type: '高于上限', amount: round(value - rule.max, 4), percent: round(((value - rule.max) / rule.max) * 100, 2) };
      }
    } else if (def.min !== undefined) {
      compliant = value >= def.min;
      requirement = `≥${def.min} ${def.unit}`;
      limit = def.min;
      if (!compliant) deviation = { type: '低于下限', amount: round(def.min - value, 4), percent: round(((def.min - value) / def.min) * 100, 2) };
    } else {
      compliant = value <= def.max;
      requirement = `≤${def.max} ${def.unit}`;
      limit = def.max;
      if (!compliant) deviation = { type: '高于上限', amount: round(value - def.max, 4), percent: round(((value - def.max) / def.max) * 100, 2) };
    }
    results.push({
      key, indicator: def.name, value, unit: def.unit, statistic: def.statistic,
      requirement, limitValue: limit, compliant, deviation,
    });
  }
  if (results.length === 0) throw new InputError('至少提供一个室内空气指标。可填参数：temperature、humidity、windSpeed、freshAir、formaldehyde、benzene、toluene、xylene、tvoc、pm10、pm25、radon、ammonia、ozone、no2、so2、co2、co、trichloroethylene、tetrachloroethylene、benzoAPyrene、bacteria。');
  const failed = results.filter((r) => !r.compliant);
  return {
    ok: true,
    standard: INDOOR_META.standard, effective: INDOOR_META.effective, season,
    assessedCount: results.length,
    overall: failed.length === 0 ? '所填指标均符合' : '存在不符合项',
    compliant: failed.length === 0,
    results, nonCompliant: failed.map((r) => r.indicator),
    note: INDOOR_META.note,
    disclaimer: DISCLAIMER,
  };
}

const GROUNDWATER_ALIASES = {
  '总硬度': 'hardness', hardness: 'hardness', '总硬度（以caco3计）': 'hardness',
  '溶解性总固体': 'tds', tds: 'tds', '硫酸盐': 'sulfate', sulfate: 'sulfate',
  '氯化物': 'chloride', chloride: 'chloride', '铁': 'iron', iron: 'iron',
  '锰': 'manganese', manganese: 'manganese', '氨氮': 'ammonia', ammonia: 'ammonia', '氨氮（以n计）': 'ammonia',
  '亚硝酸盐': 'nitrite', nitrite: 'nitrite', '亚硝酸盐（以n计）': 'nitrite',
  '硝酸盐': 'nitrate', nitrate: 'nitrate', '硝酸盐（以n计）': 'nitrate',
  '氟化物': 'fluoride', fluoride: 'fluoride', '挥发酚': 'volatilePhenols', '挥发酚类': 'volatilePhenols', volatilephenols: 'volatilePhenols',
  '耗氧量': 'codmn', codmn: 'codmn', '高锰酸盐指数': 'codmn', '耗氧量（codmn法，以o2计）': 'codmn',
  '钠': 'sodium', sodium: 'sodium', '氰化物': 'cyanide', cyanide: 'cyanide',
  '总大肠菌群': 'coliform', coliform: 'coliform', '菌落总数': 'colonies', colonies: 'colonies',
};

function pickGroundwaterIndicator(raw) {
  const s = String(raw ?? '').trim();
  if (s.toLowerCase() === 'ph') return 'pH';
  const key = GROUNDWATER_ALIASES[s] || GROUNDWATER_ALIASES[s.toLowerCase()];
  if (!key) throw new InputError(`indicator 仅支持：pH、${Object.values(GROUNDWATER_LIMITS).map((x) => x.name).join('、')}`);
  return key;
}

function normalizeClass(raw) {
  const s = String(raw ?? '').trim().toUpperCase().replace('Ⅰ', 'I').replace('Ⅱ', 'II').replace('Ⅲ', 'III').replace('Ⅳ', 'IV').replace('Ⅴ', 'V').replace('一', 'I').replace('二', 'II').replace('三', 'III').replace('四', 'IV').replace('五', 'V');
  if (!GROUNDWATER_CLASSES.includes(s)) throw new InputError('targetClass 仅支持：I、II、III、IV、V');
  return s;
}

function groundwaterCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  if (args.indicator === undefined || args.indicator === null || args.indicator === '') throw new InputError('缺少 indicator（指标名称）');
  const indicator = pickGroundwaterIndicator(args.indicator);
  const value = requireNumber(args.value, 'value（监测值）', { allowZero: true });
  let targetClass = null;
  if (args.targetClass !== undefined && args.targetClass !== null && args.targetClass !== '') targetClass = normalizeClass(args.targetClass);
  if (indicator === 'pH') {
    if (value < 0 || value > 14) throw new InputError('pH 应在 0～14 之间');
    let classIndex;
    let qualityClass;
    let rangeNote;
    if (value >= 6.5 && value <= 8.5) {
      classIndex = 2; qualityClass = 'I～III'; rangeNote = 'pH在6.5～8.5，处于I、II、III类相同区间，单凭pH不能区分I/II/III类';
    } else if ((value >= 5.5 && value < 6.5) || (value > 8.5 && value <= 9.0)) {
      classIndex = 3; qualityClass = 'IV'; rangeNote = 'pH在5.5～6.5（不含6.5）或8.5～9.0（含9.0），为IV类';
    } else {
      classIndex = 4; qualityClass = 'V'; rangeNote = 'pH<5.5或pH>9.0，为V类';
    }
    const targetIndex = targetClass ? GROUNDWATER_CLASSES.indexOf(targetClass) : null;
    return {
      ok: true, standard: GROUNDWATER_META.standard, indicator: 'pH', value, unit: '无量纲',
      qualityClass, classIndex, meetsTarget: targetIndex === null ? null : classIndex <= targetIndex, targetClass,
      rangeNote, limitNote: 'I～III类：6.5≤pH≤8.5；IV类：5.5≤pH<6.5或8.5<pH≤9.0；V类：pH<5.5或pH>9.0',
      note: GROUNDWATER_META.note, disclaimer: DISCLAIMER,
    };
  }
  const def = GROUNDWATER_LIMITS[indicator];
  let classIndex = def.limits.findIndex((l) => l !== null && value <= l);
  if (classIndex === -1) classIndex = 4;
  const qualityClass = GROUNDWATER_CLASSES[classIndex];
  const targetIndex = targetClass ? GROUNDWATER_CLASSES.indexOf(targetClass) : null;
  const limitValue = def.limits[classIndex] === null ? `>${def.limits[3]}` : def.limits[classIndex];
  return {
    ok: true, standard: GROUNDWATER_META.standard,
    indicator: def.name, value, unit: def.unit,
    qualityClass, classIndex,
    limitValueForClass: limitValue,
    allClassLimits: { I: def.limits[0], II: def.limits[1], III: def.limits[2], IV: def.limits[3], V: `>${def.limits[3]}` },
    targetClass, meetsTarget: targetIndex === null ? null : classIndex <= targetIndex,
    targetNote: targetIndex === null ? null : (classIndex <= targetIndex ? `达到${targetClass}类及更优` : `未达到${targetClass}类要求（实测类别${qualityClass}）`),
    note: GROUNDWATER_META.note, disclaimer: DISCLAIMER,
  };
}

function hazardousWasteLookup(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  let code = args.code === undefined || args.code === null ? '' : String(args.code).trim();
  const query = args.query === undefined || args.query === null ? '' : String(args.query).trim();
  if (!code && !query) throw new InputError('请提供 code（危险废物代码）或 query（关键词），至少一个。');
  code = code.replace(/\s+/g, '');
  const decorate = (e) => ({
    ...e,
    hazardNames: e.hazards.split('/').map((h) => `${h}（${HAZARDOUS_WASTE_META.legend[h] || '未标注'}）`),
  });
  let matches = [];
  let matchedBy = null;
  if (code) {
    const hit = HAZARDOUS_WASTE.find((e) => e.code.toUpperCase() === code.toUpperCase());
    if (hit) { matches = [decorate(hit)]; matchedBy = 'code'; }
  }
  if (matches.length === 0) {
    const q = (query || code).toLowerCase();
    const tokens = q.split(/[\s,，。；;、/]+/).filter(Boolean);
    const scored = [];
    HAZARDOUS_WASTE.forEach((e, idx) => {
      const hayCode = e.code.toLowerCase();
      const hayAlias = e.aliases.toLowerCase();
      const hayCat = e.category.toLowerCase();
      const hayDesc = e.description.toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (hayCode === t) score += 100;
        else if (hayCode.includes(t)) score += 15;
        if (hayAlias.includes(t)) score += 10;
        if (hayCat.includes(t)) score += 5;
        if (hayDesc.includes(t)) score += 3;
      }
      if (score > 0) scored.push({ e, score, idx });
    });
    scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
    if (scored.length > 0) {
      matches = scored.slice(0, 10).map((x) => decorate(x.e));
      matchedBy = 'query';
    }
  }
  const notes = [];
  if (code && matchedBy !== 'code') notes.push(`未在要点库中找到代码 ${code}。本库仅摘录常见条目；请核对《国家危险废物名录（2025年版）》完整文本，检索不到不能作为“不属于危险废物”的依据。`);
  if (matches.length === 0) notes.push('未命中。可换用更短关键词（如“废机油”“漆渣”“废活性炭”“废铅蓄电池”），或直接查阅《国家危险废物名录（2025年版）》；检索不到不等于不属于危险废物。');
  else notes.push('结果为关键词/代码初筛，最终危险废物类别、代码及是否适用豁免管理，须结合产生行业、具体工艺、物质特性和名录原文确认。');
  return {
    ok: true, standard: HAZARDOUS_WASTE_META.standard, effective: HAZARDOUS_WASTE_META.effective,
    queriedCode: code || null, query: query || null, matchedBy,
    total: matches.length, matches,
    legend: HAZARDOUS_WASTE_META.legend,
    note: `${HAZARDOUS_WASTE_META.note} ${notes.join(' ')}`,
    disclaimer: DISCLAIMER,
  };
}

return { InputError, carbonAccount, carbonMarketCompliance, eiaChecklist, permitChecklist, wasteChecklist, emergencyChecklist, airCheck, waterCheck, wastewaterCheck, noiseCheck, legalSearch, aqiCheck, indoorAirCheck, groundwaterCheck, hazardousWasteLookup };
})();
const __tools = (function () {
const { InputError, carbonAccount, carbonMarketCompliance, eiaChecklist, permitChecklist, wasteChecklist, emergencyChecklist, airCheck, waterCheck, wastewaterCheck, noiseCheck, legalSearch, aqiCheck, indoorAirCheck, groundwaterCheck, hazardousWasteLookup } = __engine;
const fmt = (n, digits = 4) => (typeof n === 'number' && Number.isFinite(n) ? Number(n.toFixed(digits)).toString() : String(n));

const run = (fn) => async (args) => {
  try {
    return fn(args ?? {});
  } catch (err) {
    if (err instanceof InputError) throw new Error(`输入有误：${err.message}`);
    throw new Error(String(err && err.message ? err.message : err));
  }
};

const text = (lines) => ({ type: 'object' });

const schema = (properties, required = []) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
});

const str = (description, extra = {}) => ({ type: 'string', description, ...extra });
const num = (description, extra = {}) => ({ type: 'number', description, ...extra });
const bool = (description) => ({ type: 'boolean', description });

/* 1. 碳排放核算 ------------------------------------------------------ */
const carbonAccountTool = {
  name: 'carbon_account',
  description: '按活动数据 × 排放因子的方式初步核算企业温室气体排放（范围1/2/3，单位tCO2e）。外购电力可按全国或区域电网平均排放因子自动计算；其他活动须提供排放因子及单位。适合碳排放盘查、范围2电力排放测算和排放强度初步分析。',
  parameters: schema({
    region: str('外购电力采用的电网因子区域，默认“全国”。', { enum: ['全国', '华北', '东北', '华东', '华中', '西北', '南方'] }),
    electricityKwh: num('外购电量（kWh）的快捷输入，将自动作为范围2活动按所选电网因子核算。'),
    revenue: num('营业收入（万元），可选；提供后输出排放强度（tCO2e/万元）。'),
    activities: {
      type: 'array',
      description: '活动数据列表，最多500项。每项包含 name、scope、amount、unit，可选 factor/factorUnit/factorSource。',
      items: schema({
        name: str('活动/排放源名称，如“天然气燃烧”“柴油燃烧”“外购蒸汽”。'),
        scope: str('排放范围：scope1（直接排放）、scope2（能源间接排放）或 scope3（其他间接排放）。', { enum: ['scope1', 'scope2', 'scope3'] }),
        amount: num('活动数据数量，必须大于0。'),
        unit: str('活动数据单位，如 kWh、m³、t、L、kg。'),
        factor: num('排放因子（大于0）。省略时仅当 scope=scope2 且 unit=kWh 时使用内置电网因子。'),
        factorUnit: str('排放因子单位：kgCO2e/单位 或 tCO2e/单位（可写 kgCO2/kWh、tCO2/MWh 等）；省略时默认为 kgCO2e/单位，且自定义电力因子时必须显式提供。'),
        factorSource: str('排放因子来源说明（如“企业实测”“某标准”）。'),
      }, ['scope', 'amount']),
    },
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [];
      lines.push(`【温室气体排放初步核算】`);
      lines.push(`合计：${fmt(r.totalTCO2e)} tCO2e（范围1 ${fmt(r.byScope.scope1)}｜范围2 ${fmt(r.byScope.scope2)}｜范围3 ${fmt(r.byScope.scope3)}）`);
      if (r.intensity) lines.push(`排放强度：${fmt(r.intensity.value)} ${r.intensity.unit}（营业收入 ${fmt(r.intensity.revenueWanYuan, 2)} 万元）`);
      lines.push(`电网因子：${r.gridFactor.region} ${r.gridFactor.value} kgCO2/kWh（${r.gridFactor.year}年）`);
      lines.push('明细：');
      r.items.forEach((it, i) => {
        lines.push(`${i + 1}. ${it.name}［${it.scope}］ ${fmt(it.amount, 4)} ${it.unit} × ${fmt(it.factor, 6)} ${it.factorUnit} = ${fmt(it.emissionsTCO2e)} tCO2e（因子来源：${it.factorSource}）`);
      });
      lines.push('说明：');
      r.notes.forEach((n) => lines.push(`- ${n}`));
      lines.push(`数据基准：${r.gridFactor.year}年电网因子；${r.disclaimer}`);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(carbonAccount),
};

/* 2. 碳市场履约评估 -------------------------------------------------- */
const carbonMarketTool = {
  name: 'carbon_market_compliance',
  description: '依据《碳排放权交易管理暂行条例（2026年修订）》和生态环境法典，评估全国碳市场重点排放单位的履约义务与缺口风险。可输入核查确认排放量、免费分配配额和市场价，计算配额缺口并测算逾期未改正的加重罚款区间；也可仅输出合规义务清单。',
  parameters: schema({
    verifiedEmissions: num('核查确认的年度温室气体排放量（tCO2e）。与 allowance 同时提供或同时省略。'),
    allowance: num('免费分配的配额量（tCO2e）。'),
    marketPrice: num('清缴时限前1个月市场交易平均成交价格（元/吨），可选；提供后测算5–10倍加重罚款区间。'),
    hasDataQualityIssues: bool('是否存在数据质量控制、台账或排放报告真实性方面的问题线索。'),
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [];
      lines.push('【碳排放权交易履约初步评估】');
      lines.push(`状态：${r.status}`);
      if (r.gapTCO2e !== null && r.gapTCO2e !== undefined) {
        lines.push(`核查确认排放量：${fmt(r.verifiedEmissions)} tCO2e｜免费配额：${fmt(r.allowance)} tCO2e｜缺口：${fmt(r.gapTCO2e)} tCO2e`);
      }
      lines.push('风险提示：');
      r.risks.forEach((x) => {
        lines.push(`- [${x.level}] ${x.issue}`);
        if (x.penaltyBasis) lines.push(`  罚则：${x.penaltyBasis}`);
        if (x.estimatedAdditionalPenaltyYuan) {
          lines.push(`  若逾期未改正：约 ${fmt(x.estimatedAdditionalPenaltyYuan.lower, 2)} ～ ${fmt(x.estimatedAdditionalPenaltyYuan.upper, 2)} 元（${x.estimatedAdditionalPenaltyYuan.formula}）`);
        }
        if (x.note) lines.push(`  提示：${x.note}`);
      });
      r.warnings.forEach((w) => lines.push(`- [${w.level}] ${w.issue}（依据：${w.basis}）`));
      lines.push('合规义务清单：');
      r.obligations.forEach((o, i) => lines.push(`${i + 1}. ${o.requirement}（${o.basis}）`));
      lines.push(`提示：${r.deadlineNote}`);
      r.sources.forEach((s) => lines.push(`来源：${s.name}${s.info ? '（' + s.info + '）' : ''}${s.url ? ' ' + s.url : ''}`));
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(carbonMarketCompliance),
};

/* 3. 环评办理清单 ---------------------------------------------------- */
const eiaTool = {
  name: 'eia_checklist',
  description: '依据生态环境法典和现行《建设项目环境影响评价分类管理名录》，生成建设项目环评办理流程清单：分类判定、编制与公众参与、审批时限、重大变动重新报批、批准超5年重新审核、环保设施“三同时”及竣工环保验收、后评价等，并提示不予批准情形和未批先建的法律责任。自动按2027年1月1日切换新版名录提示。',
  parameters: schema({
    projectCategory: str('初步判定的环评类别，可选；不提供则提示先对照名录判定。', { enum: ['报告书', '报告表', '登记表', '不纳入'] }),
    constructionNature: str('项目性质，默认“新建”。', { enum: ['新建', '改建', '扩建', '技术改造'] }),
    isSensitiveArea: bool('项目是否位于或邻近生态保护红线、自然保护地、饮用水水源保护区等敏感区域。'),
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [];
      lines.push('【建设项目环境影响评价办理清单】');
      lines.push(`项目类别：${r.category}｜项目性质：${r.nature}｜涉及敏感区域：${r.sensitiveArea ? '是' : '未说明'}`);
      lines.push(`适用名录：${r.catalog.name}`);
      lines.push(`名录说明：${r.catalog.note}`);
      let currentPhase = '';
      r.steps.forEach((s, i) => {
        if (s.phase !== currentPhase) { currentPhase = s.phase; lines.push(`—— ${currentPhase} ——`); }
        lines.push(`${i + 1}. ${s.action}（依据：${s.basis}）`);
      });
      lines.push('重点提示：');
      r.warnings.forEach((w) => lines.push(`- ${w}`));
      r.sources.forEach((s) => lines.push(`来源：${s.name}${s.info ? '（' + s.info + '）' : ''}${s.url ? ' ' + s.url : ''}`));
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(eiaChecklist),
};

/* 4. 排污许可清单 ---------------------------------------------------- */
const permitTool = {
  name: 'permit_checklist',
  description: '依据生态环境法典排污许可相关规定，按重点管理、简化管理或排污登记三类生成排污单位合规义务清单，涵盖申请取证、自动监测联网、自行监测、台账保存5年、执行报告、许可证有效期与变更重新申请、监督检查等。',
  parameters: schema({
    level: str('排污许可管理类别：重点管理、简化管理或排污登记。', { enum: ['重点管理', '简化管理', '排污登记'] }),
  }, ['level']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【排污许可合规清单｜${r.level}】`];
      let phase = '';
      r.tasks.forEach((t, i) => {
        if (t.phase !== phase) { phase = t.phase; lines.push(`—— ${phase} ——`); }
        lines.push(`${i + 1}. ${t.action}（依据：${t.basis}）`);
      });
      lines.push('重点提示：');
      r.warnings.forEach((w) => lines.push(`- ${w}`));
      r.sources.forEach((s) => lines.push(`来源：${s.name}${s.info ? '（' + s.info + '）' : ''}${s.url ? ' ' + s.url : ''}`));
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(permitChecklist),
};

/* 5. 固废/危废清单 --------------------------------------------------- */
const wasteTool = {
  name: 'solid_waste_checklist',
  description: '依据生态环境法典固体废物污染环境防治相关规定，生成一般工业固体废物与危险废物合规管理清单：危险特性识别、管理计划与申报、识别标志与台账、规范贮存、转移联单、持证经营、委托处置合同核实、应急预案等，并提示常见罚则。',
  parameters: schema({
    isHazardousWasteGenerator: bool('企业是否产生危险废物。'),
    isHazardousWasteOperator: bool('企业是否从事危险废物收集、贮存、利用、处置经营活动。'),
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = ['【固体废物 / 危险废物合规清单】'];
      lines.push(`危废产生单位：${r.isHazardousWasteGenerator ? '是' : '未说明/否'}｜危废经营单位：${r.isHazardousWasteOperator ? '是' : '未说明/否'}`);
      let phase = '';
      r.tasks.forEach((t, i) => {
        if (t.phase !== phase) { phase = t.phase; lines.push(`—— ${phase} ——`); }
        lines.push(`${i + 1}. ${t.action}（依据：${t.basis}）`);
      });
      lines.push('重点提示：');
      r.warnings.forEach((w) => lines.push(`- ${w}`));
      r.sources.forEach((s) => lines.push(`来源：${s.name}${s.info ? '（' + s.info + '）' : ''}${s.url ? ' ' + s.url : ''}`));
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(wasteChecklist),
};

/* 6. 环境应急清单 ---------------------------------------------------- */
const emergencyTool = {
  name: 'emergency_response_checklist',
  description: '依据生态环境法典突发环境事件应急相关规定，生成企业环境应急管理清单：风险评估、应急预案编制与备案、应急物资队伍与演练、风险防控设施、事件响应与报告、事后评估修订及相关罚则。',
  parameters: schema({
    riskLevel: str('企业环境风险等级，默认“一般”。', { enum: ['一般', '较大', '重大'] }),
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【突发环境事件应急管理清单｜风险等级：${r.riskLevel}】`];
      let phase = '';
      r.tasks.forEach((t, i) => {
        if (t.phase !== phase) { phase = t.phase; lines.push(`—— ${phase} ——`); }
        lines.push(`${i + 1}. ${t.action}（依据：${t.basis}）`);
      });
      lines.push('重点提示：');
      r.warnings.forEach((w) => lines.push(`- ${w}`));
      r.sources.forEach((s) => lines.push(`来源：${s.name}${s.info ? '（' + s.info + '）' : ''}${s.url ? ' ' + s.url : ''}`));
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(emergencyChecklist),
};

/* 7. 环境空气达标判定 ------------------------------------------------ */
const airTool = {
  name: 'air_quality_check',
  description: '按GB 3095-2026《环境空气质量标准》的一级/二级浓度限值，对SO2、NO2、CO、O3、PM10、PM2.5的监测浓度与对应平均时段限值作达标判定，输出超标倍数与余量。区分“过渡阶段”（标准实施之日起至2030-12-31）与“全面实施”（2031-01-01起）两套限值；2026版不再列TSP。',
  parameters: schema({
    pollutant: str('污染物：SO2、NO2、CO、O3、PM10、PM2.5。', { enum: ['SO2', 'NO2', 'CO', 'O3', 'PM10', 'PM2.5'] }),
    value: num('监测浓度值（CO单位为mg/m3，其余为µg/m3）。'),
    standard: str('标准级别，默认“二级”。', { enum: ['一级', '二级'] }),
    phase: str('标准实施阶段，默认“过渡阶段”。过渡阶段=标准实施之日起至2030-12-31；全面实施=2031-01-01起。', { enum: ['过渡阶段', '全面实施'] }),
    averagingPeriod: str('平均时段，默认“年均”。不同污染物支持的时段不同：CO无年均；O3无年均/24小时；PM10/PM2.5无1小时/8小时。', { enum: ['年均', '24小时', '1小时', '8小时'] }),
  }, ['pollutant', 'value']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【环境空气浓度达标判定】${r.standard}`];
      lines.push(`${r.pollutant}｜${r.standardLevel}标准｜${r.averagingPeriod}｜${r.phase}`);
      lines.push(`监测值 ${fmt(r.measuredValue, 6)} ${r.unit}；限值 ${fmt(r.limitValue, 6)} ${r.unit}`);
      lines.push(r.exceeded ? `判定：超过限值。超标 ${(r.exceedancePercent ?? 0).toFixed(2)}%，为限值的 ${fmt(r.exceedanceRatio, 3)} 倍。` : `判定：未超过限值（余量 ${fmt(r.margin, 6)} ${r.unit}）。`);
      lines.push(`阶段说明：${r.phaseNote}`);
      lines.push(`说明：${r.note}`);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(airCheck),
};

/* 8. 地表水达标判定 -------------------------------------------------- */
const waterTool = {
  name: 'surface_water_quality_check',
  description: '按GB 3838-2002《地表水环境质量标准》的I–V类限值，对pH、溶解氧、高锰酸盐指数、COD、氨氮、总磷、总磷(湖库)、石油类、挥发酚、粪大肠菌群等指标作达标判定，并推断该指标对应的水质类别。',
  parameters: schema({
    indicator: str('指标名称，如 COD、氨氮、总磷、总磷(湖库)、pH、溶解氧、高锰酸盐指数、石油类、挥发酚、粪大肠菌群。', { enum: ['pH', '溶解氧', '高锰酸盐指数', 'COD', '氨氮', '总磷', '总磷(湖库)', '石油类', '挥发酚', '粪大肠菌群'] }),
    value: num('监测值（pH无量纲；溶解氧、高锰酸盐指数、COD、氨氮、总磷、石油类、挥发酚为mg/L；粪大肠菌群为个/L）。'),
    standardClass: str('适用的水质目标类别，默认III类。', { enum: ['I', 'II', 'III', 'IV', 'V'] }),
  }, ['indicator', 'value']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【地表水水质达标判定】${r.standard}`];
      lines.push(`指标：${r.indicator}｜监测值：${fmt(r.measuredValue, 6)} ${r.unit}｜目标类别：${r.standardClass}类｜限值：${r.limit} ${r.unit}`);
      lines.push(r.exceeded ? `判定：超过${r.standardClass}类限值。` : `判定：符合${r.standardClass}类限值。`);
      lines.push(`该指标推断类别：${r.inferredQualityClass}`);
      lines.push(`说明：${r.note}`);
      lines.push(`提示：${r.caveat}`);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(waterCheck),
};

/* 9. 污水排放达标判定 ------------------------------------------------ */
const wastewaterTool = {
  name: 'wastewater_discharge_check',
  description: '按GB 8978-1996《污水综合排放标准》一级/二级/三级最高允许排放浓度，对pH、COD、BOD5、SS、氨氮、总磷、石油类、动植物油排放浓度作达标判定并输出超标倍数。适用于综合性排污单位初步排查；行业标准、地方标准或排污许可证更严要求优先。',
  parameters: schema({
    pollutant: str('污染物：pH、COD、BOD5、SS、氨氮、总磷、石油类、动植物油。', { enum: ['pH', 'COD', 'BOD5', 'SS', '氨氮', '总磷', '石油类', '动植物油'] }),
    value: num('排放浓度（pH无量纲，其余mg/L）。'),
    grade: str('排放标准级别，默认“一级”。', { enum: ['一级', '二级', '三级'] }),
  }, ['pollutant', 'value']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【污水排放达标判定】${r.standard}`];
      if (r.applicable === false) {
        lines.push(`${r.pollutant}｜${r.grade}标准未规定该污染物排放限值（监测值 ${fmt(r.measuredValue, 6)} ${r.unit}）。`);
        lines.push(`说明：${r.note}`);
        lines.push(`提示：${r.caveat}`);
        return [{ type: 'text', text: lines.join('\n') }];
      }
      lines.push(`${r.pollutant}｜监测值 ${fmt(r.measuredValue, 6)} ${r.unit}｜${r.grade}标准限值 ${r.limitValue} ${r.unit}`);
      lines.push(r.exceeded ? `判定：超过${r.grade}标准限值。超标 ${(r.exceedancePercent ?? 0).toFixed(2)}%。` : (r.exceedanceRatio !== null && r.exceedanceRatio !== undefined ? `判定：未超过${r.grade}标准限值（为限值的 ${fmt(r.exceedanceRatio, 3)} 倍）。` : `判定：未超过${r.grade}标准限值。`));
      lines.push(`说明：${r.note}`);
      lines.push(`提示：${r.caveat}`);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(wastewaterCheck),
};

/* 10. 噪声达标判定 --------------------------------------------------- */
const noiseTool = {
  name: 'noise_emission_check',
  description: '按GB 12348-2008《工业企业厂界环境噪声排放标准》的0–4类声环境功能区昼间/夜间限值，对工业企业厂界环境噪声测量值作达标判定并计算超出分贝数。',
  parameters: schema({
    areaClass: str('声环境功能区类别：0、1、2、3、4，默认“1”。', { enum: ['0', '1', '2', '3', '4'] }),
    period: str('监测时段：day（昼间，默认）或 night（夜间，通常22:00–次日6:00）。', { enum: ['day', 'night'] }),
    value: num('噪声测量值，单位dB(A)。'),
  }, ['value']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【工业企业厂界环境噪声达标判定】${r.standard}`];
      lines.push(`${r.areaClass}声环境功能区（${r.areaLabel}）｜${r.period === 'day' ? '昼间' : '夜间'}`);
      lines.push(`测量值 ${fmt(r.measuredValue, 2)} ${r.unit}｜限值 ${r.limitValue} ${r.unit}`);
      lines.push(r.exceeded ? `判定：超过限值 ${fmt(r.excessDb, 2)} dB(A)。` : `判定：未超过限值（余量 ${fmt(-r.excessDb, 2)} dB(A)）。`);
      lines.push(`说明：${r.note}`);
      lines.push(`提示：${r.caveat}`);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(noiseCheck),
};

/* 11. 法规要点检索 --------------------------------------------------- */
const legalSearchTool = {
  name: 'env_law_search',
  description: '在内置的环境合规法规要点库中检索《中华人民共和国生态环境法典》（2026-08-15施行）和《碳排放权交易管理暂行条例（2026年修订）》的条文要点。支持按法律来源限定检索范围，默认 all 检索全部最新环境法规。支持关键词或自然语言短句，按相关度返回至多20条，内容为要点摘录，须以官方原文为准。',
  parameters: schema({
    query: str('检索关键词或问题，如“未批先建 罚款”“配额清缴”“自行监测 台账”“危险废物 转移联单”。'),
    source: str('选择适用的法律来源：all（最新环境法规，全部内置现行法规，默认）、code（仅生态环境法典）、carbon（仅碳排放权交易管理暂行条例）。', { enum: ['all', 'code', 'carbon'] }),
    limit: { type: 'integer', description: '返回条数上限，1–20，默认6。', minimum: 1, maximum: 20 },
  }, ['query']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const sourceLabel = { all: '最新环境法规（全部）', code: '生态环境法典', carbon: '碳排放权交易管理暂行条例（2026年修订）' }[r.source] || r.source;
      const lines = [`【环境法规要点检索】查询：“${r.query}”｜来源：${sourceLabel}｜命中 ${r.totalMatched} 条，返回 ${r.returned} 条（库内共 ${r.availableEntries} 条）`];
      r.results.forEach((e, i) => {
        lines.push(`\n${i + 1}. ${e.title}（${e.law} ${e.article}）[${e.id}]`);
        lines.push(e.text);
      });
      if (!r.results.length) lines.push(`\n${r.note}`);
      else lines.push(`\n说明：${r.note}`);
      lines.push('官方来源：');
      r.officialSources.forEach((s) => lines.push(`- ${s.name}${s.info ? '（' + s.info + '）' : ''} ${s.url ?? ''}`));
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(legalSearch),
};

/* 12. 空气质量指数 AQI（HJ 633-2026） --------------------------------- */
const aqiTool = {
  name: 'air_quality_index',
  description: '按HJ 633-2026《环境空气质量指数（AQI）技术规定》计算空气质量分指数IAQI与AQI，输出级别、类别及首要污染物。支持“日报”（SO2、NO2、CO、PM10、PM2.5取24小时平均，O3取日最大8小时平均）和“实时报”（六项均取1小时平均；PM按表3注使用24小时断点）。按GB/T 8170修约后线性插值，结果一律向上进位取整；需同时提供六项浓度。',
  parameters: schema({
    mode: str('报告类型：日报（默认）或 实时报。', { enum: ['日报', '实时报'] }),
    so2: num('SO2浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
    no2: num('NO2浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
    co: num('CO浓度，mg/m³。日报为24小时平均，实时报为1小时平均。'),
    o3: num('O3浓度，μg/m³。日报为日最大8小时平均，实时报为1小时平均。'),
    pm10: num('PM10浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
    pm25: num('PM2.5浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
  }, ['so2', 'no2', 'co', 'o3', 'pm10', 'pm25']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【空气质量指数 AQI】${r.standard}（${r.mode}）`];
      lines.push(`AQI = ${r.aqi}｜${r.level}｜${r.category}｜${r.primaryPollutantNote}`);
      lines.push('各污染物分指数：');
      r.items.forEach((x) => {
        lines.push(`- ${x.pollutant}：输入 ${fmt(x.inputValue, 6)} ${x.unit} → 修约 ${fmt(x.roundedValue, 6)} → IAQI ${x.iaqi}（${x.source}）${x.note ? `；注：${x.note}` : ''}`);
      });
      lines.push(`说明：${r.note}`);
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(aqiCheck),
};

/* 13. 室内空气质量评价（GB/T 18883-2022） ----------------------------- */
const indoorAirTool = {
  name: 'indoor_air_check',
  description: '按GB/T 18883-2022《室内空气质量标准》（2023-02-01实施）对住宅、办公建筑物等室内空气指标逐项判定。支持物理性指标（温度、相对湿度、风速按夏/冬季区分，新风量）、化学性指标（甲醛、苯、甲苯、二甲苯、TVOC、三氯乙烯、四氯乙烯、苯并[a]芘、PM10、PM2.5、臭氧、NO2、SO2、CO2、CO、氨）、生物性（细菌总数）与放射性（氡）。至少填写一项，仅对所填指标评价；工程验收应另按GB 50325-2020。',
  parameters: schema({
    season: str('季节，仅用于温度、相对湿度、风速判定；默认“夏季”。', { enum: ['夏季', '冬季'] }),
    temperature: num('温度，℃。夏季要求22～28，冬季16～24。'),
    humidity: num('相对湿度，%。夏季要求40～80，冬季30～60。'),
    windSpeed: num('风速，m/s。夏季≤0.3，冬季≤0.2。'),
    freshAir: num('新风量，m³/(h·人)，要求≥30。'),
    ozone: num('臭氧O3，mg/m³，1小时平均，要求≤0.16。'),
    no2: num('二氧化氮NO2，mg/m³，1小时平均，要求≤0.20。'),
    so2: num('二氧化硫SO2，mg/m³，1小时平均，要求≤0.50。'),
    co2: num('二氧化碳CO2，%，1小时平均，要求≤0.10。'),
    co: num('一氧化碳CO，mg/m³，1小时平均，要求≤10。'),
    ammonia: num('氨NH3，mg/m³，1小时平均，要求≤0.20。'),
    formaldehyde: num('甲醛HCHO，mg/m³，1小时平均，要求≤0.08。'),
    benzene: num('苯C6H6，mg/m³，1小时平均，要求≤0.03。'),
    toluene: num('甲苯C7H8，mg/m³，1小时平均，要求≤0.20。'),
    xylene: num('二甲苯C8H10，mg/m³，1小时平均，要求≤0.20。'),
    tvoc: num('总挥发性有机化合物TVOC，mg/m³，8小时平均，要求≤0.60。'),
    trichloroethylene: num('三氯乙烯C2HCl3，mg/m³，8小时平均，要求≤0.006。'),
    tetrachloroethylene: num('四氯乙烯C2Cl4，mg/m³，8小时平均，要求≤0.12。'),
    benzoAPyrene: num('苯并[a]芘（可吸入颗粒物中），ng/m³，24小时平均，要求≤1.0。'),
    pm10: num('可吸入颗粒物PM10，mg/m³，24小时平均，要求≤0.10。'),
    pm25: num('细颗粒物PM2.5，mg/m³，24小时平均，要求≤0.05。'),
    bacteria: num('细菌总数，CFU/m³，要求≤1500。'),
    radon: num('氡²²²Rn，Bq/m³，年平均参考水平，要求≤300。'),
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【室内空气质量评价】${r.standard}（${r.season}）`];
      lines.push(`结论：${r.overall}（已评价 ${r.assessedCount} 项，不符合 ${r.nonCompliant.length} 项）`);
      r.results.forEach((x) => {
        lines.push(`- ${x.compliant ? '符合' : '不符合'}｜${x.indicator}：${fmt(x.value, 6)} ${x.unit}（${x.statistic}；要求 ${x.requirement}）${x.deviation ? `；偏离：${x.deviation.type} ${fmt(x.deviation.amount, 6)} ${x.unit}（${x.deviation.percent}%）` : ''}`);
      });
      lines.push(`说明：${r.note}`);
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(indoorAirCheck),
};

/* 14. 地下水质量分类（GB/T 14848-2017） ------------------------------- */
const groundwaterTool = {
  name: 'groundwater_quality_check',
  description: '按GB/T 14848-2017《地下水质量标准》表1常规指标，根据单指标监测值判定地下水质量类别（I～V类），并可与目标类别比较。支持pH、总硬度、溶解性总固体、硫酸盐、氯化物、铁、锰、氨氮、亚硝酸盐、硝酸盐、氟化物、挥发酚、耗氧量（CODMn）、钠、氰化物、总大肠菌群、菌落总数。仅覆盖部分表1指标，不含毒理学有机物、非常规指标及放射性；2024版尚为征求意见稿。',
  parameters: schema({
    indicator: str('指标名称：pH、总硬度、溶解性总固体、硫酸盐、氯化物、铁、锰、氨氮、亚硝酸盐、硝酸盐、氟化物、挥发酚、耗氧量、钠、氰化物、总大肠菌群、菌落总数（也接受英文键，如 hardness、tds、codmn）。'),
    value: num('监测值；pH为无量纲，其余按标准单位（常用mg/L或CFU口径）。'),
    targetClass: str('可选，目标水质类别I～V；提供后判断该指标是否达到目标类别及更优。', { enum: ['I', 'II', 'III', 'IV', 'V'] }),
  }, ['indicator', 'value']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【地下水质量单指标分类】${r.standard}`];
      lines.push(`${r.indicator}：${fmt(r.value, 6)} ${r.unit} → 类别 ${r.qualityClass}`);
      if (r.rangeNote) lines.push(`判定说明：${r.rangeNote}`);
      if (r.limitValueForClass) lines.push(`该类上限/范围：${r.limitValueForClass} ${r.unit}`);
      if (r.allClassLimits) lines.push(`各类上限：I≤${r.allClassLimits.I}；II≤${r.allClassLimits.II}；III≤${r.allClassLimits.III}；IV≤${r.allClassLimits.IV}；V=${r.allClassLimits.V}`);
      if (r.targetNote) lines.push(`目标类别：${r.targetNote}`);
      lines.push(`说明：${r.note}`);
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(groundwaterCheck),
};

/* 15. 危险废物名录查询（2025年版） ------------------------------------ */
const hazardousWasteTool = {
  name: 'hazardous_waste_lookup',
  description: '查询《国家危险废物名录（2025年版）》（2025-01-01施行）常见条目：可按危险废物代码（如“900-214-08”）精确查询，或按关键词（如“废机油”“漆渣”“废活性炭”“废铅蓄电池”“实验室废液”）检索，返回废物类别、代码、描述、危险特性（T/C/I/R/In）与行业来源。仅摘录常见条目，检索不到不等于不属于危险废物；豁免管理须核对名录及豁免清单。',
  parameters: schema({
    code: str('危险废物代码，如“900-214-08”。'),
    query: str('关键词，如“废机油”“漆渣”“废活性炭”“废荧光灯管”“实验室废液”。'),
  }),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const lines = [`【危险废物名录查询】${r.standard}（${r.effective}施行）`];
      if (r.queriedCode) lines.push(`查询代码：${r.queriedCode}`);
      if (r.query) lines.push(`查询关键词：${r.query}`);
      lines.push(`命中 ${r.total} 条：`);
      r.matches.forEach((m, i) => {
        lines.push(`\n${i + 1}. ${m.category}｜${m.code}`);
        lines.push(`行业来源：${m.industry}`);
        lines.push(`废物描述：${m.description}`);
        lines.push(`危险特性：${m.hazardNames.join('、')}`);
      });
      lines.push(`\n说明：${r.note}`);
      lines.push(r.disclaimer);
      return [{ type: 'text', text: lines.join('\n') }];
    },
  },
  host: 'independent',
  execute: run(hazardousWasteLookup),
};

const tools = [
  carbonAccountTool,
  carbonMarketTool,
  eiaTool,
  permitTool,
  wasteTool,
  emergencyTool,
  airTool,
  waterTool,
  wastewaterTool,
  noiseTool,
  legalSearchTool,
  aqiTool,
  indoorAirTool,
  groundwaterTool,
  hazardousWasteTool,
];

return { tools };
})();
const __pipeline = (function () {

const DISCLAIMER = '本流水线仅顺序编排并汇总已注册环境工具的初步结果，不替代环评审批、排污许可、监测、核查、验收等法定程序或专业技术判断。法规、标准、名录及排放因子可能更新，请以官方现行有效文本、许可证、批复和主管部门要求为准。';

const WORKFLOW_REQUIREMENTS = [
  {
    id: 'project',
    name: '项目环境合规流水线',
    tool: 'env_project_pipeline',
    required: [
      'eia_checklist',
      'permit_checklist',
      'hazardous_waste_lookup',
      'solid_waste_checklist',
      'emergency_response_checklist',
      'carbon_account',
      'carbon_market_compliance',
      'env_law_search',
    ],
  },
  {
    id: 'monitoring',
    name: '环境监测与碳核算流水线',
    tool: 'env_monitoring_pipeline',
    required: [
      'carbon_account',
      'carbon_market_compliance',
      'wastewater_discharge_check',
      'noise_emission_check',
      'air_quality_index',
      'air_quality_check',
      'surface_water_quality_check',
      'groundwater_quality_check',
      'indoor_air_check',
      'hazardous_waste_lookup',
    ],
  },
];

const ENV_TOOL_PATTERN = /^(carbon_|eia_|permit_|air_quality_|surface_water_|wastewater_|noise_|indoor_air_|groundwater_|hazardous_waste_|solid_waste_|emergency_response_|env_law_|climate_|esg_|lca_)/;

const STATUS_LABEL = {
  ok: '成功',
  failed: '失败',
  skipped: '跳过',
  unavailable: '工具缺失',
};

let callSequence = 0;

/* ----------------------------- schema helpers ----------------------------- */

const str = (description, extra = {}) => ({ type: 'string', description, ...extra });
const num = (description, extra = {}) => ({ type: 'number', description, ...extra });
const bool = (description) => ({ type: 'boolean', description });
const enumOf = (description, values) => ({ type: 'string', description, enum: values });
const arr = (description, items) => ({ type: 'array', description, items });
const schema = (properties, required = []) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
});

const activitySchema = schema({
  name: str('活动/排放源名称，如“天然气燃烧”“柴油燃烧”“外购蒸汽”。'),
  scope: enumOf('排放范围：scope1（直接排放）、scope2（能源间接排放）或 scope3（其他间接排放）。', ['scope1', 'scope2', 'scope3']),
  amount: num('活动数据数量，必须大于0。'),
  unit: str('活动数据单位，如 kWh、m³、t、L、kg。'),
  factor: num('排放因子（大于0）。省略时仅当 scope=scope2 且 unit=kWh 时使用内置电网因子。'),
  factorUnit: str('排放因子单位：kgCO2e/单位 或 tCO2e/单位（可写 kgCO2/kWh、tCO2/MWh 等）；省略时默认为 kgCO2e/单位，且自定义电力因子时必须显式提供。'),
  factorSource: str('排放因子来源说明（如“企业实测”“某标准”）。'),
}, ['scope', 'amount']);

const carbonSchema = schema({
  region: enumOf('外购电力采用的电网因子区域，默认“全国”。', ['全国', '华北', '东北', '华东', '华中', '西北', '南方']),
  electricityKwh: num('外购电量（kWh）快捷输入，自动作为范围2活动按所选电网因子核算。'),
  revenue: num('营业收入（万元），可选；提供后输出排放强度（tCO2e/万元）。'),
  activities: arr('活动数据列表；每项包含 name、scope、amount、unit，可选 factor/factorUnit/factorSource。', activitySchema),
});

const carbonMarketSchema = schema({
  verifiedEmissions: num('核查确认的年度温室气体排放量（tCO2e）。与 allowance 同时提供或同时省略。'),
  allowance: num('免费分配的配额量（tCO2e）。与 verifiedEmissions 同时提供或同时省略。'),
  marketPrice: num('清缴时限前1个月市场交易平均成交价格（元/吨），可选。'),
  hasDataQualityIssues: bool('是否存在数据质量控制、台账或排放报告真实性方面的问题线索。'),
});

const projectSchema = schema({
  category: enumOf('初步判定的环评类别，可选；不提供则提示先对照名录判定。', ['报告书', '报告表', '登记表', '不纳入']),
  constructionNature: enumOf('项目性质，默认“新建”。', ['新建', '改建', '扩建', '技术改造']),
  isSensitiveArea: bool('项目是否位于或邻近生态保护红线、自然保护地、饮用水水源保护区等敏感区域。'),
});

const hazardousFlagsSchema = schema({
  generator: bool('是否产生危险废物。未提供时，流水线会根据危废查询是否匹配到条目自动推断：匹配到则置为 true；未匹配不会置为 false。'),
  operator: bool('是否从事危险废物收集、贮存、利用、处置经营活动。'),
});

const airCheckSchema = schema({
  pollutant: enumOf('污染物：SO2、NO2、CO、O3、PM10、PM2.5。', ['SO2', 'NO2', 'CO', 'O3', 'PM10', 'PM2.5']),
  value: num('监测浓度值（CO单位为mg/m3，其余为µg/m3）。'),
  standard: enumOf('标准级别，默认“二级”。', ['一级', '二级']),
  phase: enumOf('标准实施阶段，默认“过渡阶段”。过渡阶段=标准实施之日起至2030-12-31；全面实施=2031-01-01起。', ['过渡阶段', '全面实施']),
  averagingPeriod: enumOf('平均时段，默认“年均”。不同污染物支持的时段不同：CO无年均；O3无年均/24小时；PM10/PM2.5无1小时/8小时。', ['年均', '24小时', '1小时', '8小时']),
}, ['pollutant', 'value']);

const aqiSchema = schema({
  mode: enumOf('报告类型：日报（默认）或 实时报。', ['日报', '实时报']),
  so2: num('SO2浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
  no2: num('NO2浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
  co: num('CO浓度，mg/m³。日报为24小时平均，实时报为1小时平均。'),
  o3: num('O3浓度，μg/m³。日报为日最大8小时平均，实时报为1小时平均。'),
  pm10: num('PM10浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
  pm25: num('PM2.5浓度，μg/m³。日报为24小时平均，实时报为1小时平均。'),
});

const surfaceWaterSchema = schema({
  indicator: enumOf('指标名称，如 COD、氨氮、总磷、总磷(湖库)、pH、溶解氧、高锰酸盐指数、石油类、挥发酚、粪大肠菌群。', ['pH', '溶解氧', '高锰酸盐指数', 'COD', '氨氮', '总磷', '总磷(湖库)', '石油类', '挥发酚', '粪大肠菌群']),
  value: num('监测值（pH无量纲；溶解氧、高锰酸盐指数、COD、氨氮、总磷、石油类、挥发酚为mg/L；粪大肠菌群为个/L）。'),
  standardClass: enumOf('适用的水质目标类别，默认III类。', ['I', 'II', 'III', 'IV', 'V']),
}, ['indicator', 'value']);

const wastewaterSchema = schema({
  pollutant: enumOf('污染物：pH、COD、BOD5、SS、氨氮、总磷、石油类、动植物油。', ['pH', 'COD', 'BOD5', 'SS', '氨氮', '总磷', '石油类', '动植物油']),
  value: num('排放浓度（pH无量纲，其余mg/L）。'),
  grade: enumOf('排放标准级别，默认“一级”。', ['一级', '二级', '三级']),
}, ['pollutant', 'value']);

const noiseSchema = schema({
  value: num('噪声测量值，单位dB(A)。'),
  areaClass: enumOf('声环境功能区类别：0、1、2、3、4，默认“1”。', ['0', '1', '2', '3', '4']),
  period: enumOf('监测时段：day（昼间，默认）或 night（夜间，通常22:00–次日6:00）。', ['day', 'night']),
}, ['value']);

const indoorSchema = schema({
  season: enumOf('季节，仅用于温度、相对湿度、风速判定；默认“夏季”。', ['夏季', '冬季']),
  temperature: num('温度，℃。夏季要求22～28，冬季16～24。'),
  humidity: num('相对湿度，%。夏季要求40～80，冬季30～60。'),
  windSpeed: num('风速，m/s。夏季≤0.3，冬季≤0.2。'),
  freshAir: num('新风量，m³/(h·人)，要求≥30。'),
  ozone: num('臭氧O3，mg/m³，1小时平均，要求≤0.16。'),
  no2: num('二氧化氮NO2，mg/m³，1小时平均，要求≤0.20。'),
  so2: num('二氧化硫SO2，mg/m³，1小时平均，要求≤0.50。'),
  co2: num('二氧化碳CO2，%，1小时平均，要求≤0.10。'),
  co: num('一氧化碳CO，mg/m³，1小时平均，要求≤10。'),
  ammonia: num('氨NH3，mg/m³，1小时平均，要求≤0.20。'),
  formaldehyde: num('甲醛HCHO，mg/m³，1小时平均，要求≤0.08。'),
  benzene: num('苯C6H6，mg/m³，1小时平均，要求≤0.03。'),
  toluene: num('甲苯C7H8，mg/m³，1小时平均，要求≤0.20。'),
  xylene: num('二甲苯C8H10，mg/m³，1小时平均，要求≤0.20。'),
  tvoc: num('总挥发性有机化合物TVOC，mg/m³，8小时平均，要求≤0.60。'),
  trichloroethylene: num('三氯乙烯C2HCl3，mg/m³，8小时平均，要求≤0.006。'),
  tetrachloroethylene: num('四氯乙烯C2Cl4，mg/m³，8小时平均，要求≤0.12。'),
  benzoAPyrene: num('苯并[a]芘（可吸入颗粒物中），ng/m³，24小时平均，要求≤1.0。'),
  pm10: num('可吸入颗粒物PM10，mg/m³，24小时平均，要求≤0.10。'),
  pm25: num('细颗粒物PM2.5，mg/m³，24小时平均，要求≤0.05。'),
  bacteria: num('细菌总数，CFU/m³，要求≤1500。'),
  radon: num('氡²²²Rn，Bq/m³，年平均参考水平，要求≤300。'),
});

const groundwaterSchema = schema({
  indicator: str('指标名称：pH、总硬度、溶解性总固体、硫酸盐、氯化物、铁、锰、氨氮、亚硝酸盐、硝酸盐、氟化物、挥发酚、耗氧量、钠、氰化物、总大肠菌群、菌落总数（也接受英文键，如 hardness、tds、codmn）。'),
  value: num('监测值；pH为无量纲，其余按标准单位（常用mg/L或CFU口径）。'),
  targetClass: enumOf('可选，目标水质类别I～V；提供后判断该指标是否达到目标类别及更优。', ['I', 'II', 'III', 'IV', 'V']),
}, ['indicator', 'value']);

/* ------------------------------- step runner ------------------------------ */

function compact(object) {
  const out = {};
  for (const [key, value] of Object.entries(object ?? {})) {
    if (value !== undefined) out[key] = value;
  }
  return out;
}

function signalOf(exec) {
  return exec?.signal ?? new AbortController().signal;
}

function throwIfAborted(exec) {
  const signal = signalOf(exec);
  if (signal.aborted) {
    const error = new Error('流水线已取消');
    error.name = 'AbortError';
    throw error;
  }
}

function extractText(content) {
  if (!Array.isArray(content)) return '';
  return content
    .filter((block) => block && block.type === 'text' && typeof block.text === 'string')
    .map((block) => block.text)
    .join('\n');
}

function errorText(error) {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
}

function addSkipped(steps, { id, label, tool, group, reason }) {
  const step = {
    index: steps.length + 1,
    id,
    label,
    tool,
    group,
    status: 'skipped',
    reason,
  };
  steps.push(step);
  return step;
}

function addFailed(steps, { id, label, tool, group, error, args }) {
  const step = {
    index: steps.length + 1,
    id,
    label,
    tool,
    group,
    status: 'failed',
    error,
    ...(args === undefined ? {} : { args }),
  };
  steps.push(step);
  return step;
}

async function runToolStep(ctx, exec, steps, { id, label, tool, args, group }) {
  throwIfAborted(exec);
  const step = { index: steps.length + 1, id, label, tool, group, args };
  let definition;
  try {
    definition = ctx.tools.get(tool, exec?.agent);
  } catch (error) {
    step.status = 'failed';
    step.error = `无法解析工具 ${tool}：${errorText(error)}`;
    steps.push(step);
    return step;
  }
  if (!definition) {
    step.status = 'unavailable';
    step.error = `工具 ${tool} 未安装或当前作用域不可见`;
    steps.push(step);
    return step;
  }
  const callId = `envpipe-${++callSequence}`;
  try {
    const batch = await ctx.tools.execute({
      calls: [{
        type: 'tool-call',
        id: callId,
        name: tool,
        arguments: JSON.stringify(args ?? {}),
      }],
      signal: signalOf(exec),
      ...(exec?.agent === undefined ? {} : { agent: exec.agent }),
    });
    const outcome = batch?.results?.[0]?.result;
    if (!outcome) {
      step.status = 'failed';
      step.error = `工具 ${tool} 未返回结果`;
    } else if (outcome.isError) {
      step.status = 'failed';
      step.error = extractText(outcome.content) || `工具 ${tool} 返回失败`;
    } else {
      step.status = 'ok';
      step.text = extractText(outcome.content);
      step.value = outcome.value;
    }
  } catch (error) {
    if (signalOf(exec).aborted) throw error;
    step.status = 'failed';
    step.error = `调用 ${tool} 失败：${errorText(error)}`;
  }
  throwIfAborted(exec);
  steps.push(step);
  return step;
}

function finish(workflow, steps, notes = []) {
  const counts = { total: steps.length, ok: 0, failed: 0, skipped: 0, unavailable: 0 };
  for (const step of steps) counts[step.status] = (counts[step.status] ?? 0) + 1;
  const missingTools = [...new Set(steps.filter((s) => s.status === 'unavailable').map((s) => s.tool))];
  return {
    ok: counts.failed === 0 && counts.unavailable === 0,
    workflow: workflow.id,
    workflowName: workflow.name,
    counts,
    missingTools,
    steps,
    notes,
    disclaimer: DISCLAIMER,
  };
}

function truncate(text, max) {
  if (text.length <= max) return text;
  const suffix = '\n…（摘要已截断，完整内容请单独调用对应工具或查看该步骤 value）';
  return text.slice(0, Math.max(0, max - suffix.length)) + suffix;
}

function renderResult(result) {
  const c = result.counts;
  const lines = [
    `【${result.workflowName}】`,
    `状态：${result.ok ? '完成' : '部分完成（存在失败步骤或缺失工具）'}｜步骤 ${c.total}：成功 ${c.ok}｜失败 ${c.failed}｜跳过 ${c.skipped}｜工具缺失 ${c.unavailable}`,
  ];
  let budget = 22000;
  for (const step of result.steps) {
    lines.push('');
    lines.push(`── ${step.index}. ${step.label} [${STATUS_LABEL[step.status] ?? step.status}]${step.tool ? ` · ${step.tool}` : ''} ──`);
    if (step.status === 'ok') {
      const text = step.text || '（上游工具未返回可渲染文本）';
      const allowance = Math.min(2400, budget);
      if (allowance <= 0) {
        lines.push('（摘要已省略：请单独调用对应工具查看完整结果）');
      } else {
        const shown = truncate(text, allowance);
        lines.push(shown);
        budget -= Math.min(allowance, shown.length);
      }
    } else if (step.status === 'skipped') {
      lines.push(`未执行：${step.reason}`);
    } else if (step.status === 'unavailable') {
      lines.push(`无法执行：${step.error}`);
    } else {
      lines.push(`失败：${step.error}`);
    }
  }
  if (result.missingTools.length > 0) {
    lines.push('');
    lines.push(`缺失工具：${result.missingTools.join('、')}。请先安装提供这些工具的插件，或单独调用已安装工具。`);
  }
  if (result.notes.length > 0) {
    lines.push('');
    lines.push('流水线说明：');
    for (const note of result.notes) lines.push(`- ${note}`);
  }
  lines.push('');
  lines.push(result.disclaimer);
  return [{ type: 'text', text: lines.join('\n') }];
}

/* ---------------------------- input helpers ------------------------------- */

function ensureArray(name, value, max = 60) {
  if (value === undefined) return;
  if (!Array.isArray(value)) throw new Error(`${name} 必须是数组`);
  if (value.length > max) throw new Error(`${name} 最多 ${max} 项`);
}

function carbonArgs(carbon) {
  if (!carbon || typeof carbon !== 'object') return undefined;
  const hasActivities = Array.isArray(carbon.activities) && carbon.activities.length > 0;
  if (carbon.electricityKwh === undefined && !hasActivities) return undefined;
  return compact({
    region: carbon.region,
    electricityKwh: carbon.electricityKwh,
    revenue: carbon.revenue,
    activities: carbon.activities,
  });
}

function carbonMarketArgs(market) {
  if (!market || typeof market !== 'object') return undefined;
  const args = compact({
    verifiedEmissions: market.verifiedEmissions,
    allowance: market.allowance,
    marketPrice: market.marketPrice,
    hasDataQualityIssues: market.hasDataQualityIssues,
  });
  return Object.keys(args).length > 0 ? args : undefined;
}

function hazardLookupSpecs(args) {
  ensureArray('wasteCodes', args.wasteCodes, 60);
  ensureArray('wasteQueries', args.wasteQueries, 60);
  const specs = [];
  for (const code of args.wasteCodes ?? []) {
    specs.push({ id: `hazard-code-${specs.length + 1}`, label: `危险废物代码查询：${code}`, args: { code } });
  }
  for (const query of args.wasteQueries ?? []) {
    specs.push({ id: `hazard-query-${specs.length + 1}`, label: `危险废物关键词查询：${query}`, args: { query } });
  }
  return specs;
}

/* ------------------------------ workflows --------------------------------- */

const PROJECT_WORKFLOW = WORKFLOW_REQUIREMENTS[0];
const MONITORING_WORKFLOW = WORKFLOW_REQUIREMENTS[1];

async function runProject(ctx, args, exec) {
  const steps = [];
  const notes = [];
  ensureArray('lawQueries', args.lawQueries, 30);
  const project = args.project ?? {};
  await runToolStep(ctx, exec, steps, {
    id: 'eia',
    label: '环评分类与办理流程',
    tool: 'eia_checklist',
    group: '项目准入',
    args: compact({
      projectCategory: project.category,
      constructionNature: project.constructionNature,
      isSensitiveArea: project.isSensitiveArea,
    }),
  });

  if (args.permitLevel !== undefined) {
    await runToolStep(ctx, exec, steps, {
      id: 'permit',
      label: '排污许可管理类别义务',
      tool: 'permit_checklist',
      group: '项目准入',
      args: { level: args.permitLevel },
    });
  } else {
    addSkipped(steps, {
      id: 'permit',
      label: '排污许可管理类别义务',
      tool: 'permit_checklist',
      group: '项目准入',
      reason: '未提供 permitLevel（重点管理、简化管理或排污登记），无法确定许可证义务清单。',
    });
  }

  let hazardMatches = 0;
  const lookups = hazardLookupSpecs(args);
  for (const lookup of lookups) {
    const step = await runToolStep(ctx, exec, steps, {
      id: lookup.id,
      label: lookup.label,
      tool: 'hazardous_waste_lookup',
      group: '固废与危废',
      args: lookup.args,
    });
    if (step.status === 'ok' && typeof step.value?.total === 'number') hazardMatches += step.value.total;
  }
  const explicit = args.hazardousWaste ?? {};
  const generator = explicit.generator !== undefined ? explicit.generator : (hazardMatches > 0 ? true : undefined);
  if (generator !== undefined || explicit.operator !== undefined) {
    await runToolStep(ctx, exec, steps, {
      id: 'solid-waste',
      label: '固体废物 / 危险废物合规清单',
      tool: 'solid_waste_checklist',
      group: '固废与危废',
      args: compact({
        isHazardousWasteGenerator: generator,
        isHazardousWasteOperator: explicit.operator,
      }),
    });
    if (explicit.generator === undefined && hazardMatches > 0) {
      notes.push(`危险废物查询匹配到 ${hazardMatches} 条，solid_waste_checklist 的“危废产生单位”标志已按匹配结果自动置为 true。`);
    }
  } else {
    addSkipped(steps, {
      id: 'solid-waste',
      label: '固体废物 / 危险废物合规清单',
      tool: 'solid_waste_checklist',
      group: '固废与危废',
      reason: '未提供危废产生/经营单位信息，且危废查询未匹配到常见条目，无法判定是否适用危废管理清单。',
    });
  }
  if (lookups.length > 0 && hazardMatches === 0) {
    notes.push('危险废物查询未匹配到摘录库条目；检索不到不等于不产生危险废物，请核对名录原文并据实设置 hazardousWaste.generator。');
  }

  await runToolStep(ctx, exec, steps, {
    id: 'emergency',
    label: '突发环境事件应急管理',
    tool: 'emergency_response_checklist',
    group: '应急管理',
    args: { riskLevel: args.riskLevel ?? '一般' },
  });

  const cArgs = carbonArgs(args.carbon);
  if (cArgs) {
    await runToolStep(ctx, exec, steps, {
      id: 'carbon-account',
      label: '温室气体排放初步核算',
      tool: 'carbon_account',
      group: '碳管理',
      args: cArgs,
    });
  }
  const mArgs = carbonMarketArgs(args.carbonMarket);
  if (mArgs) {
    const emissionsGiven = mArgs.verifiedEmissions !== undefined;
    const allowanceGiven = mArgs.allowance !== undefined;
    if (emissionsGiven !== allowanceGiven) {
      addFailed(steps, {
        id: 'carbon-market',
        label: '碳排放权交易履约初步评估',
        tool: 'carbon_market_compliance',
        group: '碳管理',
        args: mArgs,
        error: 'verifiedEmissions 与 allowance 必须同时提供或同时省略，当前仅提供了一个。',
      });
    } else {
      await runToolStep(ctx, exec, steps, {
        id: 'carbon-market',
        label: '碳排放权交易履约初步评估',
        tool: 'carbon_market_compliance',
        group: '碳管理',
        args: mArgs,
      });
    }
  }

  for (const [index, query] of (args.lawQueries ?? []).entries()) {
    await runToolStep(ctx, exec, steps, {
      id: `law-${index + 1}`,
      label: `法规要点检索：${query}`,
      tool: 'env_law_search',
      group: '法规依据',
      args: { query, source: args.lawSource ?? 'all' },
    });
  }

  notes.push('执行顺序：环评→排污许可→危废查询（匹配结果用于填充固废清单的产生单位标志）→固废/危废清单→应急→碳核算→碳市场→法规检索；其余步骤为同一项目下的独立评估汇总。');
  return finish(PROJECT_WORKFLOW, steps, notes);
}

function addHazardLookups(ctx, exec, steps, args, group) {
  return (async () => {
    for (const lookup of hazardLookupSpecs(args)) {
      await runToolStep(ctx, exec, steps, {
        id: lookup.id,
        label: lookup.label,
        tool: 'hazardous_waste_lookup',
        group,
        args: lookup.args,
      });
    }
  })();
}

async function runMonitoring(ctx, args, exec) {
  const steps = [];
  const notes = [];

  const cArgs = carbonArgs(args.carbon);
  if (cArgs) {
    await runToolStep(ctx, exec, steps, {
      id: 'carbon-account',
      label: '温室气体排放初步核算',
      tool: 'carbon_account',
      group: '碳管理',
      args: cArgs,
    });
  }
  const mArgs = carbonMarketArgs(args.carbonMarket);
  if (mArgs) {
    const emissionsGiven = mArgs.verifiedEmissions !== undefined;
    const allowanceGiven = mArgs.allowance !== undefined;
    if (emissionsGiven !== allowanceGiven) {
      addFailed(steps, {
        id: 'carbon-market',
        label: '碳排放权交易履约初步评估',
        tool: 'carbon_market_compliance',
        group: '碳管理',
        args: mArgs,
        error: 'verifiedEmissions 与 allowance 必须同时提供或同时省略，当前仅提供了一个。',
      });
    } else {
      await runToolStep(ctx, exec, steps, {
        id: 'carbon-market',
        label: '碳排放权交易履约初步评估',
        tool: 'carbon_market_compliance',
        group: '碳管理',
        args: mArgs,
      });
    }
  }

  ensureArray('wastewater', args.wastewater, 80);
  for (const [index, item] of (args.wastewater ?? []).entries()) {
    await runToolStep(ctx, exec, steps, {
      id: `wastewater-${index + 1}`,
      label: `污水排放判定：${item.pollutant}（${item.grade ?? '一级'}）`,
      tool: 'wastewater_discharge_check',
      group: '排放口与厂界',
      args: compact({ pollutant: item.pollutant, value: item.value, grade: item.grade }),
    });
  }

  ensureArray('noise', args.noise, 80);
  for (const [index, item] of (args.noise ?? []).entries()) {
    await runToolStep(ctx, exec, steps, {
      id: `noise-${index + 1}`,
      label: `厂界噪声判定：${item.period ?? 'day'}（${item.areaClass ?? '1'}类）`,
      tool: 'noise_emission_check',
      group: '排放口与厂界',
      args: compact({ value: item.value, areaClass: item.areaClass, period: item.period }),
    });
  }

  ensureArray('air', args.air, 80);
  const explicitAir = Array.isArray(args.air) && args.air.length > 0;
  if (explicitAir) {
    for (const [index, item] of args.air.entries()) {
      await runToolStep(ctx, exec, steps, {
        id: `air-explicit-${index + 1}`,
        label: `环境空气达标判定：${item.pollutant}${item.averagingPeriod ? `（${item.averagingPeriod}）` : ''}`,
        tool: 'air_quality_check',
        group: '环境空气质量',
        args: compact({
          pollutant: item.pollutant,
          value: item.value,
          standard: item.standard,
          phase: item.phase,
          averagingPeriod: item.averagingPeriod,
        }),
      });
    }
  }

  if (args.aqi) {
    const aqi = args.aqi;
    const keys = ['so2', 'no2', 'co', 'o3', 'pm10', 'pm25'];
    const missing = keys.filter((key) => typeof aqi[key] !== 'number' || !Number.isFinite(aqi[key]));
    if (missing.length > 0) {
      addFailed(steps, {
        id: 'aqi',
        label: '环境空气质量指数（AQI）计算',
        tool: 'air_quality_index',
        group: '环境空气质量',
        args: compact({ mode: aqi.mode }),
        error: `AQI 计算要求同时提供 so2、no2、co、o3、pm10、pm25 六项浓度，缺少：${missing.join('、')}。`,
      });
    } else {
      const aqiStep = await runToolStep(ctx, exec, steps, {
        id: 'aqi',
        label: '环境空气质量指数（AQI）计算',
        tool: 'air_quality_index',
        group: '环境空气质量',
        args: compact({
          mode: aqi.mode,
          so2: aqi.so2,
          no2: aqi.no2,
          co: aqi.co,
          o3: aqi.o3,
          pm10: aqi.pm10,
          pm25: aqi.pm25,
        }),
      });
      if (aqiStep.status === 'ok') {
        const primary = Array.isArray(aqiStep.value?.primaryPollutants) ? aqiStep.value.primaryPollutants : [];
        if (primary.length > 0) notes.push(`AQI 首要污染物：${primary.join('、')}（AQI ${aqiStep.value?.aqi ?? '—'}，${aqiStep.value?.level ?? ''}）。`);
        if (explicitAir) {
          notes.push('已提供 air 列表，因此未从 AQI 输入自动派生逐项空气达标判定。');
        } else {
          const mode = aqi.mode ?? '日报';
          const mapping = { so2: 'SO2', no2: 'NO2', co: 'CO', o3: 'O3', pm10: 'PM10', pm25: 'PM2.5' };
          for (const key of keys) {
            const pollutant = mapping[key];
            if (mode === '实时报' && (pollutant === 'PM10' || pollutant === 'PM2.5')) {
              addSkipped(steps, {
                id: `air-derived-${key}`,
                label: `环境空气达标判定：${pollutant}（由 AQI 输入派生）`,
                tool: 'air_quality_check',
                group: '环境空气质量',
                reason: '实时报模式下 PM10/PM2.5 的 AQI 计算采用24小时断点，而 air_quality_check 不提供1小时限值；请补充24小时均值后单独调用。',
              });
              continue;
            }
            const averagingPeriod = mode === '实时报' ? '1小时' : (pollutant === 'O3' ? '8小时' : '24小时');
            await runToolStep(ctx, exec, steps, {
              id: `air-derived-${key}`,
              label: `环境空气达标判定：${pollutant}（由 AQI 输入派生，${averagingPeriod}）`,
              tool: 'air_quality_check',
              group: '环境空气质量',
              args: { pollutant, value: aqi[key], standard: '二级', phase: '过渡阶段', averagingPeriod },
            });
          }
          notes.push('已从 AQI 输入自动派生逐项空气达标判定：日报按 SO2/NO2/CO/PM10/PM2.5 的24小时均值与 O3 的8小时均值；实时报按1小时均值（PM10/PM2.5 除外）。');
        }
      }
    }
  }

  ensureArray('surfaceWater', args.surfaceWater, 80);
  for (const [index, item] of (args.surfaceWater ?? []).entries()) {
    await runToolStep(ctx, exec, steps, {
      id: `surface-water-${index + 1}`,
      label: `地表水质量判定：${item.indicator}（目标 ${item.standardClass ?? 'III'}类）`,
      tool: 'surface_water_quality_check',
      group: '水环境质量',
      args: compact({ indicator: item.indicator, value: item.value, standardClass: item.standardClass }),
    });
  }

  ensureArray('groundwater', args.groundwater, 80);
  for (const [index, item] of (args.groundwater ?? []).entries()) {
    await runToolStep(ctx, exec, steps, {
      id: `groundwater-${index + 1}`,
      label: `地下水质量单指标分类：${item.indicator}`,
      tool: 'groundwater_quality_check',
      group: '水环境质量',
      args: compact({ indicator: item.indicator, value: item.value, targetClass: item.targetClass }),
    });
  }

  if (args.indoor && Object.keys(args.indoor).length > 0) {
    await runToolStep(ctx, exec, steps, {
      id: 'indoor',
      label: '室内空气质量评价',
      tool: 'indoor_air_check',
      group: '室内环境',
      args: compact(args.indoor),
    });
  }

  await addHazardLookups(ctx, exec, steps, args, '固废与危废');

  if (steps.length === 0) {
    throw new Error('未提供任何可执行的监测、碳核算或危废输入。请至少提供 aqi、air、wastewater、noise、surfaceWater、groundwater、indoor、carbon、carbonMarket、wasteCodes 或 wasteQueries 之一。');
  }
  notes.push('执行顺序：碳管理→污水/噪声排放→AQI（随后派生的空气达标判定）→地表水→地下水→室内空气→危废查询。各介质评价相互独立，流水线按固定顺序调用并汇总。');
  return finish(MONITORING_WORKFLOW, steps, notes);
}

/* ------------------------------ status tool ------------------------------- */

function statusResult(ctx, exec) {
  const names = new Set();
  let listError = '';
  try {
    for (const tool of ctx.tools.getAll(exec?.agent)) names.add(tool.name);
  } catch (error) {
    listError = errorText(error);
    for (const workflow of WORKFLOW_REQUIREMENTS) {
      for (const name of workflow.required) {
        try {
          if (ctx.tools.get(name, exec?.agent)) names.add(name);
        } catch {
          // 单个工具解析失败不阻止继续检查其它步骤。
        }
      }
    }
  }
  const registeredEnvTools = [...names]
    .filter((name) => ENV_TOOL_PATTERN.test(name) && !name.startsWith('env_pipeline_'))
    .sort();
  const workflows = WORKFLOW_REQUIREMENTS.map((workflow) => {
    const missing = workflow.required.filter((name) => !names.has(name));
    return {
      id: workflow.id,
      name: workflow.name,
      tool: workflow.tool,
      ready: missing.length === 0,
      required: [...workflow.required],
      missing,
    };
  });
  const notes = [];
  if (listError) notes.push(`工具列表读取失败，已退化为逐级查询：${listError}`);
  if (registeredEnvTools.length === 0) notes.push('未发现环境类工具。请先安装并启用提供这些工具的插件（例如 @local/env-compliance-cn），再启用本流水线插件。');
  return {
    ok: workflows.every((workflow) => workflow.ready),
    workflows,
    registeredEnvTools,
    totalEnvTools: registeredEnvTools.length,
    notes,
    disclaimer: DISCLAIMER,
  };
}

function renderStatus(result) {
  const lines = [
    '【环境流水线就绪状态】',
    `总体：${result.ok ? '就绪' : '未完全就绪'}｜已注册环境类工具 ${result.totalEnvTools} 个`,
    '',
    `已注册环境类工具：${result.registeredEnvTools.length > 0 ? result.registeredEnvTools.join('、') : '（无）'}`,
  ];
  for (const workflow of result.workflows) {
    lines.push('');
    lines.push(`── ${workflow.name} [${workflow.ready ? '就绪' : '缺少工具'}] ──`);
    lines.push(`需要：${workflow.required.join('、')}`);
    if (workflow.missing.length > 0) lines.push(`缺失：${workflow.missing.join('、')}`);
  }
  if (result.notes.length > 0) {
    lines.push('');
    for (const note of result.notes) lines.push(`提示：${note}`);
  }
  lines.push('');
  lines.push('说明：本工具只检查工具注册情况，不执行任何评价。');
  lines.push(result.disclaimer);
  return [{ type: 'text', text: lines.join('\n') }];
}

/* ------------------------------ tool factory ------------------------------ */

function buildPipelineTools(ctx) {
  const statusTool = {
    name: 'env_pipeline_status',
    description: '检查环境合规流水线就绪状态：列出当前已注册的环境类工具，以及“项目环境合规流水线”“环境监测与碳核算流水线”所需工具是否齐全、缺失哪些工具。无副作用，不执行评价；Agent 在编排环境任务前可先调用以确认可用步骤。',
    parameters: schema({}),
    output: {
      schema: { type: 'object' },
      render: (_args, result) => renderStatus(result),
    },
    host: 'independent',
    execute: async (_args, exec) => statusResult(ctx, exec),
  };

  const projectTool = {
    name: 'env_project_pipeline',
    description: '项目环境合规流水线：通过 DSH 工具注册表按顺序调用已安装环境插件提供的工具——eia_checklist（环评）→ permit_checklist（排污许可，需 permitLevel）→ hazardous_waste_lookup（危废代码/关键词查询，匹配结果自动填入固废清单的产生单位标志）→ solid_waste_checklist（固废/危废清单）→ emergency_response_checklist（应急）→ carbon_account（碳核算，可选）→ carbon_market_compliance（碳市场履约，可选）→ env_law_search（法规检索，可选）。返回逐步状态与汇总；某步失败、跳过或工具缺失不会中断后续步骤。适合“某项目要办哪些环保手续/要履行哪些合规义务”的一站式初步梳理；单项追问可直接调用对应工具。',
    parameters: schema({
      project: { ...projectSchema, description: '项目基本信息：环评类别、项目性质、是否涉及敏感区域。' },
      permitLevel: enumOf('排污许可管理类别：重点管理、简化管理或排污登记。不提供则跳过排污许可清单步骤并说明原因。', ['重点管理', '简化管理', '排污登记']),
      hazardousWaste: { ...hazardousFlagsSchema, description: '危险废物产生/经营单位标志。未提供 generator 时，流水线会用危废查询是否匹配到条目来自动判断是否将 generator 置为 true；未匹配不会自动置 false。' },
      wasteCodes: arr('可选，危险废物代码列表（如“900-214-08”）；每项调用一次 hazardous_waste_lookup，并影响固废清单的产生单位标志。', str('危险废物代码')),
      wasteQueries: arr('可选，危险废物关键词列表（如“废机油”“漆渣”“废活性炭”）；每项调用一次 hazardous_waste_lookup，并影响固废清单的产生单位标志。', str('危险废物关键词')),
      riskLevel: enumOf('企业环境风险等级，默认“一般”。', ['一般', '较大', '重大']),
      carbon: { ...carbonSchema, description: '可选，碳核算输入；至少提供 electricityKwh 或 activities 之一才会执行 carbon_account。' },
      carbonMarket: { ...carbonMarketSchema, description: '可选，碳市场履约输入；verifiedEmissions 与 allowance 必须同时提供或同时省略。' },
      lawQueries: arr('可选，法规检索关键词列表（如“未批先建 罚款”“配额清缴”）；每项调用一次 env_law_search。', str('法规检索关键词')),
      lawSource: enumOf('法规检索适用的法律来源，默认 all（最新环境法规，即全部内置现行法规）。all=生态环境法典（2026-08-15 施行）与碳排放权交易管理暂行条例（2026 年修订）；code=仅生态环境法典；carbon=仅碳排放权交易管理暂行条例。只影响 env_law_search 这一步，不会改变其他步骤的判定依据。', ['all', 'code', 'carbon']),
    }),
    output: {
      schema: { type: 'object' },
      render: (_args, result) => renderResult(result),
    },
    host: 'independent',
    execute: async (args, exec) => runProject(ctx, args ?? {}, exec),
  };

  const monitoringTool = {
    name: 'env_monitoring_pipeline',
    description: '环境监测与碳核算流水线：通过 DSH 工具注册表按顺序调用已安装环境插件提供的工具——carbon_account（可选）→ carbon_market_compliance（可选）→ wastewater_discharge_check（污水逐项）→ noise_emission_check（噪声逐项）→ air_quality_index（AQI；若未显式提供 air，则按 AQI 报告类型自动派生逐项 air_quality_check 达标判定）→ surface_water_quality_check（地表水逐项）→ groundwater_quality_check（地下水逐项）→ indoor_air_check（室内空气）→ hazardous_waste_lookup（危废代码/关键词逐项）。返回逐步状态与汇总；某步失败、跳过或工具缺失不会中断后续步骤。适合一次提交多介质监测数据做初步评价；单项追问可直接调用对应工具。',
    parameters: schema({
      carbon: { ...carbonSchema, description: '可选，碳核算输入；至少提供 electricityKwh 或 activities 之一才会执行 carbon_account。' },
      carbonMarket: { ...carbonMarketSchema, description: '可选，碳市场履约输入；verifiedEmissions 与 allowance 必须同时提供或同时省略。' },
      wastewater: arr('可选，污水排放监测项列表；每项调用一次 wastewater_discharge_check。', wastewaterSchema),
      noise: arr('可选，噪声测量项列表；每项调用一次 noise_emission_check。', noiseSchema),
      air: arr('可选，环境空气达标判定项列表；显式提供时逐项调用 air_quality_check，且不再从 AQI 自动派生空气达标判定。', airCheckSchema),
      aqi: { ...aqiSchema, description: '可选，AQI 输入；必须同时提供 so2、no2、co、o3、pm10、pm25 六项浓度。计算成功且未提供 air 时，自动派生逐项空气达标判定（日报：SO2/NO2/CO/PM10/PM2.5 为24小时、O3 为8小时；实时报：1小时，PM10/PM2.5 因无1小时限值会跳过并说明）。' },
      surfaceWater: arr('可选，地表水监测项列表；每项调用一次 surface_water_quality_check。', surfaceWaterSchema),
      groundwater: arr('可选，地下水监测项列表；每项调用一次 groundwater_quality_check。', groundwaterSchema),
      indoor: { ...indoorSchema, description: '可选，室内空气指标对象；至少填写一项指标，调用一次 indoor_air_check。' },
      wasteCodes: arr('可选，危险废物代码列表；每项调用一次 hazardous_waste_lookup。', str('危险废物代码')),
      wasteQueries: arr('可选，危险废物关键词列表；每项调用一次 hazardous_waste_lookup。', str('危险废物关键词')),
    }),
    output: {
      schema: { type: 'object' },
      render: (_args, result) => renderResult(result),
    },
    host: 'independent',
    execute: async (args, exec) => runMonitoring(ctx, args ?? {}, exec),
  };

  return [statusTool, projectTool, monitoringTool];
}

return { buildPipelineTools };
})();
global.EnvCore = { data: __data, engine: __engine, tools: __tools.tools, buildPipelineTools: __pipeline.buildPipelineTools };
})(typeof window !== 'undefined' ? window : globalThis);
