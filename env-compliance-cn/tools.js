import { InputError, carbonAccount, carbonMarketCompliance, eiaChecklist, permitChecklist, wasteChecklist, emergencyChecklist, airCheck, waterCheck, wastewaterCheck, noiseCheck, legalSearch, aqiCheck, indoorAirCheck, groundwaterCheck, hazardousWasteLookup } from './lib/engine.js';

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
  description: '在内置的多法域环境法规要点库中检索条文要点。默认法域为中国大陆（《生态环境法典》与《碳排放权交易管理暂行条例（2026年修订）》）；可用 jurisdiction 选择 US（美国）、EU（欧盟）、GB（英国）、JP（日本）、CA（加拿大）、AU（澳大利亚）或 INT（国际公约与自愿标准兜底）。可按关键词或自然语言短句检索，按相关度返回至多20条；非中国法域仅支持 source=all。内容为要点摘录，须以官方现行文本为准。',
  parameters: schema({
    query: str('检索关键词或问题，如“未批先建 罚款”“配额清缴”“危险废物 转移联单”，英文如 "CBAM reporting"、"waste permit"、"EIA"、"penalty"。'),
    jurisdiction: str('法域：CN（中国大陆，默认）、US、EU、GB、JP、CA、AU、INT（国际兜底）。', { enum: ['CN', 'US', 'EU', 'GB', 'JP', 'CA', 'AU', 'INT'] }),
    source: str('选择适用的法律来源（仅中国大陆法域支持 code/carbon；其他法域仅支持 all）：all（默认，全部现行法规）、code（仅生态环境法典）、carbon（仅碳排放权交易管理暂行条例）。', { enum: ['all', 'code', 'carbon'] }),
    limit: { type: 'integer', description: '返回条数上限，1–20，默认6。', minimum: 1, maximum: 20 },
  }, ['query']),
  output: {
    schema: { type: 'object' },
    render: (_args, r) => {
      const isZh = r.packLanguage === 'zh-CN';
      const sourceLabel = isZh
        ? ({ all: '最新环境法规（全部）', code: '生态环境法典', carbon: '碳排放权交易管理暂行条例（2026年修订）' }[r.source] || r.source)
        : ({ all: 'all laws in pack', code: 'code', carbon: 'carbon' }[r.source] || r.source);
      const packName = isZh ? (r.jurisdictionNameZh || r.jurisdictionName) : (r.jurisdictionName || r.jurisdiction);
      const lines = [`【${isZh ? '环境法规要点检索' : 'Environmental law key-point search'}】${isZh ? '查询' : 'Query'}：“${r.query}”｜${isZh ? '法域' : 'Jurisdiction'}：${packName} (${r.jurisdiction})｜${isZh ? '来源' : 'Source'}：${sourceLabel}｜${isZh ? '命中' : 'Matched'} ${r.totalMatched} ${isZh ? '条' : 'item(s)'}，${isZh ? '返回' : 'returned'} ${r.returned} ${isZh ? '条' : ''}（${isZh ? '库内共' : 'pack size'} ${r.availableEntries} ${isZh ? '条' : ''}）｜${isZh ? '基准' : 'As of'}：${r.asOf}`];
      r.results.forEach((e, i) => {
        const title = isZh ? (e.titleZh || e.title) : e.title;
        const law = isZh ? (e.lawZh || e.law) : e.law;
        const text = isZh ? (e.textZh || e.text) : e.text;
        lines.push(`\n${i + 1}. ${title}（${law} ${e.article}）[${e.id}]`);
        lines.push(text);
      });
      if (!r.results.length) lines.push(`\n${isZh ? (r.noteZh || r.note) : r.note}`);
      else lines.push(`\n${isZh ? '说明' : 'Note'}：${isZh ? (r.noteZh || r.note) : r.note}`);
      lines.push(isZh ? '官方来源：' : 'Official sources:');
      r.officialSources.forEach((s) => lines.push(`- ${isZh ? (s.nameZh || s.name) : s.name}${s.info ? '（' + s.info + '）' : ''} ${s.url ?? ''}`));
      lines.push(isZh ? (r.disclaimerZh || r.disclaimer) : r.disclaimer);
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

export const tools = [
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
