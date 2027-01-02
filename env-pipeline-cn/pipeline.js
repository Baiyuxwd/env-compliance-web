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
    const lawJurisdiction = args.lawJurisdiction ?? 'CN';
    await runToolStep(ctx, exec, steps, {
      id: `law-${index + 1}`,
      label: `法规要点检索：${query}`,
      tool: 'env_law_search',
      group: '法规依据',
      args: { query, source: lawJurisdiction === 'CN' ? (args.lawSource ?? 'all') : 'all', jurisdiction: lawJurisdiction },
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

export function buildPipelineTools(ctx) {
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
      lawJurisdiction: enumOf('法规检索适用的法域，默认 CN（中国大陆）；可选 US、EU、GB、JP、CA、AU、INT（国际兜底）。非 CN 法域仅使用 source=all。', ['CN', 'US', 'EU', 'GB', 'JP', 'CA', 'AU', 'INT']),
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
