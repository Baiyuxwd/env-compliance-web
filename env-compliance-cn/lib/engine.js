import {
  AIR_LIMITS, AIR_META, SURFACE_WATER_LIMITS, SURFACE_WATER_META,
  WASTEWATER_LIMITS, WASTEWATER_META, NOISE_AREAS, NOISE_META,
  GRID_FACTORS, LAW_ENTRIES, SOURCES, CODE_INFO, DISCLAIMER,
  AIR_STANDARDS, AQI_BREAKPOINTS, AQI_IAQI, AQI_META, AQI_LEVELS,
  INDOOR_META, INDOOR_INDICATORS, GROUNDWATER_META, GROUNDWATER_CLASSES,
  GROUNDWATER_LIMITS, HAZARDOUS_WASTE_META, HAZARDOUS_WASTE,
} from './data.js';
import {
  LAW_PACKS, DEFAULT_JURISDICTION, JURISDICTIONS, normalizeJurisdiction,
} from './laws.js';

export class InputError extends Error {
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

/* 十进制字面量（允许科学计数法、正负号），拒绝 0x10 / Infinity / 1,000 等 Number() 的宽松写法。 */
const DECIMAL_LITERAL = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
/* 单项输入绝对值上限：保证 downstream 的乘加、round(×1e6) 始终落在有限双精度范围内，不会溢出成 Infinity。 */
const MAX_MAGNITUDE = 1e12;

function requireNumber(v, label, { allowZero = false } = {}) {
  let n = v;
  if (typeof v === 'string') {
    const s = v.trim();
    if (!DECIMAL_LITERAL.test(s)) throw new InputError(`${label}必须为有限数字`);
    n = Number(s);
  }
  if (typeof n !== 'number' || !Number.isFinite(n)) throw new InputError(`${label}必须为有限数字`);
  if (n < 0 || (!allowZero && n === 0)) throw new InputError(`${label}必须${allowZero ? '大于或等于0' : '大于0'}`);
  if (n > MAX_MAGNITUDE) throw new InputError(`${label}超出可计算范围（不得大于 1e12）`);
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

export function carbonAccount(args) {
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
    const hasCustomFactor = raw.factor !== undefined && raw.factor !== null && raw.factor !== '';
    const customFactorUnit = raw.factorUnit === undefined || raw.factorUnit === null ? '' : String(raw.factorUnit).trim();
    if (hasCustomFactor) {
      factor = requireNumber(raw.factor, `${label}.factor`);
      if (customFactorUnit !== '') {
        factorUnit = customFactorUnit;
      } else if (scope === 'scope2' && unit.toLowerCase() === 'kwh') {
        // 自定义电力排放因子必须显式给出单位，否则 kg / t 口径会被静默按 kg 处理，造成 1000 倍误差。
        throw new InputError(`${label}：自定义电力排放因子时必须同时提供 factorUnit（kgCO2/kWh 或 tCO2/kWh）`);
      } else {
        factorUnit = 'kgCO2e/单位';
      }
      factorSource = raw.factorSource ? String(raw.factorSource) : '用户提供';
    } else if (scope === 'scope2' && unit.toLowerCase() === 'kwh') {
      factor = region.value;
      factorUnit = 'kgCO2/kWh';
      factorSource = `内置电网因子（${region.name}，${GRID_FACTORS.year}年）`;
    } else {
      throw new InputError(`${label}：非外购电力（kWh）的活动必须提供排放因子 factor 及其单位 factorUnit`);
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
  let intensity = null;
  if (revenue !== undefined) {
    const rawIntensity = total / revenue;
    // 营收是唯一由用户输入作除数的量：极小正数（如 1e-300）会让强度溢出为 Infinity。
    if (!Number.isFinite(rawIntensity)) throw new InputError('revenue（营业收入，万元）过小，排放强度超出可计算范围');
    intensity = { value: round(rawIntensity, 4), unit: 'tCO2e/万元营业收入', revenueWanYuan: revenue };
  }
  return {
    ok: true,
    totalTCO2e: round(total, 4),
    totalTonnesCO2e: round(total, 4),
    byScope: {
      scope1: round(byScope.scope1, 4),
      scope2: round(byScope.scope2, 4),
      scope3: round(byScope.scope3, 4),
    },
    intensity,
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

export function carbonMarketCompliance(args) {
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

export function eiaChecklist(args) {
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

export function permitChecklist(args) {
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

export function wasteChecklist(args) {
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

export function emergencyChecklist(args) {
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

export function airCheck(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  const pollutant = pickAirPollutant(args.pollutant);
  const value = requireNumber(args.value, 'value（监测浓度）', { allowZero: true });
  const standard = args.standard === undefined || args.standard === null || args.standard === '' ? '二级' : String(args.standard).trim();
  if (!['一级', '二级'].includes(standard)) throw new InputError('standard 仅支持：一级 或 二级');
  const phase = args.phase === undefined || args.phase === null || args.phase === '' ? '过渡阶段' : String(args.phase).trim();
  if (!Object.prototype.hasOwnProperty.call(AIR_STANDARDS, phase)) throw new InputError(`phase 仅支持：${Object.keys(AIR_STANDARDS).join('、')}（收到：${phase}）`);
  const average = args.averagingPeriod === undefined || args.averagingPeriod === null || args.averagingPeriod === '' ? '年均' : String(args.averagingPeriod).trim();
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

export function waterCheck(args) {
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

export function wastewaterCheck(args) {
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

export function noiseCheck(args) {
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

/* 检索热路径：每条要点的小写索引串只构建一次；相同查询走 LRU 记忆化。 */
const LAW_HAY = new WeakMap();
const LAW_MEMO = new Map();
const LAW_MEMO_MAX = 64;

function lawHay(entry) {
  let hay = LAW_HAY.get(entry);
  if (hay === undefined) {
    hay = `${entry.id} ${entry.title} ${entry.titleZh || ''} ${entry.topic} ${entry.topicZh || ''} ${entry.text} ${entry.textZh || ''} ${entry.article} ${entry.law} ${entry.lawZh || ''} ${entry.source}`.toLowerCase();
    LAW_HAY.set(entry, hay);
  }
  return hay;
}

export function legalSearch(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  if (typeof args.query !== 'string') throw new InputError('query 必须为字符串（检索关键词或问题）');
  const query = args.query.trim();
  if (!query) throw new InputError('query 不能为空');
  const source = args.source === undefined || args.source === null || args.source === '' ? 'all' : String(args.source).trim();
  const jurisdictionRaw = args.jurisdiction === undefined || args.jurisdiction === null || args.jurisdiction === '' ? DEFAULT_JURISDICTION : args.jurisdiction;
  const jurisdiction = normalizeJurisdiction(jurisdictionRaw);
  if (!jurisdiction || !LAW_PACKS[jurisdiction]) {
    throw new InputError('jurisdiction 仅支持：' + Object.keys(LAW_PACKS).join('、'));
  }
  const pack = LAW_PACKS[jurisdiction];
  const isCN = jurisdiction === 'CN';
  if (!['all', 'code', 'carbon'].includes(source)) throw new InputError('source 仅支持：all、code、carbon');
  if (!isCN && source !== 'all') throw new InputError('source=code / carbon 仅适用于中国大陆法规库；其他法域请使用 source=all（或不传）');
  // 只接受数字或纯整数字符串，避免 limit: true（Number(true)===1）之类的隐式转换蒙混过关。
  const rawLimit = args.limit === undefined || args.limit === null || args.limit === '' ? 6
    : typeof args.limit === 'number' ? args.limit
      : typeof args.limit === 'string' && /^\s*\d+\s*$/.test(args.limit) ? Number(args.limit) : NaN;
  if (!Number.isInteger(rawLimit) || rawLimit < 1 || rawLimit > 20) throw new InputError('limit 必须为 1–20 的整数');
  const limit = rawLimit;

  const memoKey = `${jurisdiction}\u0000${source}\u0000${limit}\u0000${query}`;
  const cached = LAW_MEMO.get(memoKey);
  if (cached !== undefined) {
    // 刷新 LRU 顺序；返回浅拷贝，避免调用方修改污染缓存。
    LAW_MEMO.delete(memoKey);
    LAW_MEMO.set(memoKey, cached);
    return { ...cached, results: cached.results.map((r) => ({ ...r })) };
  }

  const pool = isCN
    ? pack.entries.filter((e) => source === 'all' || (source === 'code' ? e.source === 'code' : e.source === 'carbon'))
    : pack.entries;
  const rawTokens = query.split(/[\s,，。；;、/]+/).filter(Boolean);
  const tokens = rawTokens.map((t) => t.toLowerCase());
  const bigrams = [];
  for (const t of tokens) {
    for (let i = 0; i < t.length - 1; i += 1) bigrams.push(t.slice(i, i + 2));
  }
  const scored = [];
  for (let idx = 0; idx < pool.length; idx += 1) {
    const entry = pool[idx];
    const hay = lawHay(entry);
    let score = 0;
    for (let t = 0; t < tokens.length; t += 1) {
      const token = tokens[t];
      if (hay.includes(token)) score += Math.max(2, Math.min(token.length, 8));
    }
    if (score === 0) {
      for (let b = 0; b < bigrams.length; b += 1) {
        const bg = bigrams[b];
        if (bg.length === 2 && hay.includes(bg)) score += 1;
      }
    }
    if (score > 0) scored.push({ entry, score, idx });
  }
  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  const results = scored.slice(0, limit).map(({ entry, score }) => ({
    id: entry.id,
    law: entry.law,
    lawZh: entry.lawZh || entry.law,
    article: entry.article,
    title: entry.title,
    titleZh: entry.titleZh || entry.title,
    topic: entry.topic,
    topicZh: entry.topicZh || entry.topic,
    text: entry.text,
    textZh: entry.textZh || entry.text,
    source: entry.source,
    score,
  }));
  const jurisdictionMeta = JURISDICTIONS.find((j) => j.code === jurisdiction) || { name: pack.name, nameZh: pack.nameZh };
  const officialSources = pack.sources.map((s) => ({
    name: s.title,
    nameZh: s.titleZh,
    ...(isCN && s.id === 'code' ? { info: `${CODE_INFO.adopted}通过，${CODE_INFO.effective}施行` } : {}),
    url: s.url,
  }));
  const result = {
    ok: true,
    query, source, totalMatched: scored.length,
    returned: results.length,
    results,
    availableEntries: pool.length,
    jurisdiction,
    jurisdictionName: jurisdictionMeta.name,
    jurisdictionNameZh: jurisdictionMeta.nameZh,
    packLanguage: pack.language,
    asOf: pack.asOf,
    note: results.length === 0
      ? (isCN
        ? '要点库未命中。请尝试更短的关键词（如“未批先建”“配额清缴”“自行监测”“危险废物”），或提供 source=code / carbon 限定来源。'
        : `No matching key points in the ${pack.name} pack. Try broader terms (for example "permit", "carbon", "waste", "EIA", "penalty") or switch jurisdiction.`)
      : (isCN ? pack.noteZh : pack.note),
    noteZh: results.length === 0
      ? (isCN
        ? '要点库未命中。请尝试更短的关键词（如“未批先建”“配额清缴”“自行监测”“危险废物”），或提供 source=code / carbon 限定来源。'
        : `未在${pack.nameZh}法规库中命中。请尝试更宽泛的英文关键词，或切换法域。`)
      : pack.noteZh,
    officialSources,
    disclaimer: isCN ? pack.disclaimerZh : pack.disclaimer,
    disclaimerZh: pack.disclaimerZh,
  };
  if (LAW_MEMO.size >= LAW_MEMO_MAX) LAW_MEMO.delete(LAW_MEMO.keys().next().value);
  LAW_MEMO.set(memoKey, result);
  return { ...result, results: result.results.map((r) => ({ ...r })) };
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

export function aqiCheck(args) {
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

export function indoorAirCheck(args) {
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

export function groundwaterCheck(args) {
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

/* 危废关键词/代码检索热路径：小写字段与危险特性名称按条目预计算一次。 */
const HW_INDEX = new WeakMap();
const HW_MEMO = new Map();
const HW_MEMO_MAX = 64;

function hwEntry(entry) {
  let cached = HW_INDEX.get(entry);
  if (cached === undefined) {
    cached = {
      code: entry.code.toLowerCase(),
      alias: entry.aliases.toLowerCase(),
      cat: entry.category.toLowerCase(),
      desc: entry.description.toLowerCase(),
      decorated: {
        ...entry,
        hazardNames: entry.hazards.split('/').map((h) => `${h}（${HAZARDOUS_WASTE_META.legend[h] || '未标注'}）`),
      },
    };
    HW_INDEX.set(entry, cached);
  }
  return cached;
}

export function hazardousWasteLookup(args) {
  if (!isObj(args)) throw new InputError('参数必须为对象');
  if (args.code !== undefined && args.code !== null && typeof args.code !== 'string') throw new InputError('code 必须为字符串（如“900-214-08”）');
  if (args.query !== undefined && args.query !== null && typeof args.query !== 'string') throw new InputError('query 必须为字符串关键词（如“废机油”）');
  let code = args.code === undefined || args.code === null ? '' : args.code.trim();
  const query = args.query === undefined || args.query === null ? '' : args.query.trim();
  if (!code && !query) throw new InputError('请提供 code（危险废物代码）或 query（关键词），至少一个。');
  code = code.replace(/\s+/g, '');

  const memoKey = `${code}\u0000${query}`;
  const cached = HW_MEMO.get(memoKey);
  if (cached !== undefined) {
    HW_MEMO.delete(memoKey);
    HW_MEMO.set(memoKey, cached);
    return { ...cached, matches: cached.matches.map((m) => ({ ...m, hazardNames: m.hazardNames.slice() })) };
  }

  let matches = [];
  let matchedBy = null;
  if (code) {
    const wanted = code.toLowerCase();
    const hit = HAZARDOUS_WASTE.find((e) => e.code.toLowerCase() === wanted);
    if (hit) { matches = [hwEntry(hit).decorated]; matchedBy = 'code'; }
  }
  if (matches.length === 0) {
    const q = (query || code).toLowerCase();
    const tokens = q.split(/[\s,，。；;、/]+/).filter(Boolean);
    const scored = [];
    for (let idx = 0; idx < HAZARDOUS_WASTE.length; idx += 1) {
      const item = hwEntry(HAZARDOUS_WASTE[idx]);
      let score = 0;
      for (let t = 0; t < tokens.length; t += 1) {
        const token = tokens[t];
        if (item.code === token) score += 100;
        else if (item.code.includes(token)) score += 15;
        if (item.alias.includes(token)) score += 10;
        if (item.cat.includes(token)) score += 5;
        if (item.desc.includes(token)) score += 3;
      }
      if (score > 0) scored.push({ item, score, idx });
    }
    scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
    if (scored.length > 0) {
      matches = scored.slice(0, 10).map((x) => x.item.decorated);
      matchedBy = 'query';
    }
  }
  const notes = [];
  if (code && matchedBy !== 'code') notes.push(`未在要点库中找到代码 ${code}。本库仅摘录常见条目；请核对《国家危险废物名录（2025年版）》完整文本，检索不到不能作为“不属于危险废物”的依据。`);
  if (matches.length === 0) notes.push('未命中。可换用更短关键词（如“废机油”“漆渣”“废活性炭”“废铅蓄电池”），或直接查阅《国家危险废物名录（2025年版）》；检索不到不等于不属于危险废物。');
  else notes.push('结果为关键词/代码初筛，最终危险废物类别、代码及是否适用豁免管理，须结合产生行业、具体工艺、物质特性和名录原文确认。');
  const result = {
    ok: true, standard: HAZARDOUS_WASTE_META.standard, effective: HAZARDOUS_WASTE_META.effective,
    queriedCode: code || null, query: query || null, matchedBy,
    total: matches.length, matches,
    legend: HAZARDOUS_WASTE_META.legend,
    note: `${HAZARDOUS_WASTE_META.note} ${notes.join(' ')}`,
    disclaimer: DISCLAIMER,
  };
  if (HW_MEMO.size >= HW_MEMO_MAX) HW_MEMO.delete(HW_MEMO.keys().next().value);
  HW_MEMO.set(memoKey, result);
  return result;
}
