/* 绿鉴 · 环境合规与监测工具台 —— 前端交互层
 * 所有计算均在浏览器本地完成：核心逻辑来自 env.bundle.js（window.EnvCore）。
 */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

  const core = window.EnvCore;
  if (!core || !core.data || !Array.isArray(core.tools) || typeof core.buildPipelineTools !== 'function') {
    document.body.innerHTML = '<div style="padding:60px 24px;text-align:center;font-family:system-ui"><h2>页面资源未能完整加载</h2><p style="color:#667">请确认 env.bundle.js 与 app.js 位于 env-web/assets 目录，并通过本地 HTTP 服务或 file:// 打开 index.html。</p></div>';
    return;
  }

  const DATA = core.data;
  const DISCLAIMER = DATA.DISCLAIMER || '本工具输出为初步合规辅助信息，不构成法律意见；请以官方现行有效文本及主管部门要求为准。';
  const TOOL_BY_NAME = new Map(core.tools.map((t) => [t.name, t]));

  /* ------------------------------ local runtime ------------------------------ */

  const baseTools = core.tools;
  const pipelineCtx = {
    tools: {
      get(name) { return TOOL_BY_NAME.get(name) || null; },
      getAll() { return baseTools.slice(); },
      async execute({ calls, signal }) {
        const results = [];
        for (const call of calls) {
          if (signal && signal.aborted) { const e = new Error('已取消'); e.name = 'AbortError'; throw e; }
          const tool = TOOL_BY_NAME.get(call.name);
          let args = {};
          try { args = call.arguments ? JSON.parse(call.arguments) : {}; } catch { args = {}; }
          let outcome;
          if (!tool) {
            outcome = { isError: true, content: [{ type: 'text', text: '工具 ' + call.name + ' 未注册' }], value: null };
          } else {
            try {
              const value = await tool.execute(args, { signal });
              const rendered = tool.output && typeof tool.output.render === 'function' ? tool.output.render(args, value) : [{ type: 'text', text: String(value) }];
              outcome = { isError: false, content: Array.isArray(rendered) ? rendered : [{ type: 'text', text: String(rendered) }], value };
            } catch (err) {
              outcome = { isError: true, content: [{ type: 'text', text: err && err.message ? err.message : String(err) }], value: null };
            }
          }
          results.push({ type: 'tool-result', id: call.id, result: outcome });
        }
        return { results };
      },
    },
  };
  const pipelineTools = core.buildPipelineTools(pipelineCtx);
  const PIPELINE_BY_NAME = new Map(pipelineTools.map((t) => [t.name, t]));

  /* ------------------------------ metadata ------------------------------ */

  const TOOL_META = {
    carbon_account: { group: '排放与碳市场', label: '碳排放核算', short: '活动数据 × 排放因子', blurb: '按外购电量与自定义活动数据，初步核算范围 1、2、3 温室气体排放及排放强度。' },
    carbon_market_compliance: { group: '排放与碳市场', label: '碳市场履约', short: '配额缺口与罚款区间', blurb: '评估重点排放单位的配额缺口风险，并按市场价测算逾期未改正的加重罚款区间。' },
    air_quality_check: { group: '空气与室内', label: '空气达标判定', short: 'GB 3095-2026', blurb: '按 GB 3095-2026 的一级/二级、过渡阶段/全面实施两套限值，对单项空气监测值作达标判定。' },
    air_quality_index: { group: '空气与室内', label: '空气质量指数 AQI', short: 'HJ 633-2026', blurb: '输入六项污染物浓度，计算 IAQI 与 AQI，识别级别、类别和首要污染物。' },
    indoor_air_check: { group: '空气与室内', label: '室内空气质量', short: 'GB/T 18883-2022', blurb: '对温湿度、新风量、甲醛、TVOC、PM2.5 等室内指标逐项判定；只评价已填写的指标。' },
    surface_water_quality_check: { group: '水与污水', label: '地表水质量评价', short: 'GB 3838-2002', blurb: '对 pH、溶解氧、COD、氨氮、总磷等指标作单指标类别判定与达标比较。' },
    groundwater_quality_check: { group: '水与污水', label: '地下水质量评价', short: 'GB/T 14848-2017', blurb: '对总硬度、硫酸盐、氨氮、硝酸盐、菌落总数等常用指标判定 I–V 类。' },
    wastewater_discharge_check: { group: '水与污水', label: '污水排放达标', short: 'GB 8978-1996', blurb: '按一级、二级、三级标准对常用水污染物排放浓度作达标判定并计算超标倍数。' },
    noise_emission_check: { group: '排放与风险', label: '厂界噪声评价', short: '功能区 · 昼夜限值', blurb: '按 GB 12348-2008 的 0–4 类声环境功能区与昼间/夜间限值，判定厂界噪声是否超标。' },
    hazardous_waste_lookup: { group: '合规管理', label: '危废代码查询', short: '2025 年版名录', blurb: '按危险废物代码或关键词（如废机油、漆渣、废活性炭）查询常见条目、危险特性与行业来源。' },
    eia_checklist: { group: '合规管理', label: '环评流程清单', short: '分类 · 编制 · 审批 · 验收', blurb: '生成建设项目环评办理流程清单，涵盖分类判定、公众参与、时限、重大变动、验收与法律责任。' },
    permit_checklist: { group: '合规管理', label: '排污许可清单', short: '重点 / 简化 / 登记', blurb: '按重点管理、简化管理、排污登记三类，梳理申请取证、监测、台账、执行报告与变更义务。' },
    solid_waste_checklist: { group: '合规管理', label: '固废与危废清单', short: '管理计划 · 联单 · 持证', blurb: '生成一般工业固废与危险废物的合规管理清单，提示常见罚则与委托处置核实要点。' },
    emergency_response_checklist: { group: '合规管理', label: '环境应急清单', short: '预案 · 备案 · 演练', blurb: '按一般、较大、重大风险等级，梳理环境应急预案编制、备案、物资队伍、演练与事后评估要求。' },
    env_law_search: { group: '法规与数据', label: '法规要点检索', short: '法典 · 碳条例要点库', blurb: '在内置法律法规要点库中检索《生态环境法典》与《碳排放权交易管理暂行条例》的相关条文要点。' },
  };

  const TOOL_GROUPS = [
    { name: '排放与碳市场', tools: ['carbon_account', 'carbon_market_compliance'] },
    { name: '空气与室内', tools: ['air_quality_check', 'air_quality_index', 'indoor_air_check'] },
    { name: '水与污水', tools: ['surface_water_quality_check', 'groundwater_quality_check', 'wastewater_discharge_check'] },
    { name: '排放与风险', tools: ['noise_emission_check'] },
    { name: '合规管理', tools: ['eia_checklist', 'permit_checklist', 'solid_waste_checklist', 'emergency_response_checklist', 'hazardous_waste_lookup'] },
    { name: '法规与数据', tools: ['env_law_search'] },
  ];

  const TOOL_FIELD_LABELS = {
    carbon_account: { region: '电网因子区域', electricityKwh: '外购电量（kWh）', revenue: '营业收入（万元）', activities: '自定义活动数据' },
    carbon_market_compliance: { verifiedEmissions: '核查确认排放量（tCO₂e）', allowance: '免费分配配额（tCO₂e）', marketPrice: '市场价（元/吨）', hasDataQualityIssues: '存在数据质量/台账/报告真实性问题线索？' },
    eia_checklist: { projectCategory: '环评类别', constructionNature: '项目性质', isSensitiveArea: '位于或邻近敏感区域？' },
    permit_checklist: { level: '排污许可管理类别' },
    solid_waste_checklist: { isHazardousWasteGenerator: '产生危险废物？', isHazardousWasteOperator: '从事危废收集/贮存/利用/处置经营？' },
    emergency_response_checklist: { riskLevel: '企业环境风险等级' },
    air_quality_check: { pollutant: '污染物', value: '监测浓度', standard: '标准级别', phase: '实施阶段', averagingPeriod: '平均时段' },
    surface_water_quality_check: { indicator: '指标', value: '监测值', standardClass: '目标水质类别' },
    groundwater_quality_check: { indicator: '指标', value: '监测值', targetClass: '目标水质类别' },
    wastewater_discharge_check: { pollutant: '污染物', value: '排放浓度', grade: '排放标准级别' },
    noise_emission_check: { value: '噪声测量值（dB(A)）', areaClass: '声环境功能区类别', period: '监测时段' },
    hazardous_waste_lookup: { code: '危险废物代码', query: '关键词' },
    air_quality_index: { mode: '报告类型', so2: 'SO₂（μg/m³）', no2: 'NO₂（μg/m³）', co: 'CO（mg/m³）', o3: 'O₃（μg/m³）', pm10: 'PM10（μg/m³）', pm25: 'PM2.5（μg/m³）' },
    indoor_air_check: { season: '季节' },
    env_law_search: { query: '检索关键词/问题', source: '适用法律', limit: '返回条数上限' },
  };

  const TOOL_PLACEHOLDERS = {
    carbon_account: { electricityKwh: '如 10000', revenue: '如 5000' },
    carbon_market_compliance: { verifiedEmissions: '如 9000', allowance: '如 8000', marketPrice: '如 90' },
    air_quality_check: { value: '如 40' },
    surface_water_quality_check: { value: '如 0.8' },
    groundwater_quality_check: { value: '如 0.1' },
    wastewater_discharge_check: { value: '如 80' },
    noise_emission_check: { value: '如 52' },
    hazardous_waste_lookup: { code: '如 900-214-08', query: '如 废机油' },
    air_quality_index: { so2: '如 20', no2: '如 30', co: '如 1', o3: '如 120', pm10: '如 70', pm25: '如 40' },
    env_law_search: { query: '如 未批先建 罚款', limit: '默认 6，最多 20' },
  };

  const INDOOR_KEYS = Object.keys(DATA.INDOOR_INDICATORS || {});
  INDOOR_KEYS.forEach((key) => {
    const ind = DATA.INDOOR_INDICATORS[key];
    if (!TOOL_FIELD_LABELS.indoor_air_check[key]) TOOL_FIELD_LABELS.indoor_air_check[key] = ind.name + '（' + ind.unit + '）';
  });
  const INDOOR_LABEL_OVERRIDE = {
    temperature: '温度（℃）', humidity: '相对湿度（%）', windSpeed: '风速（m/s）', freshAir: '新风量（m³/(h·人)）',
    ozone: '臭氧 O₃（mg/m³）', no2: '二氧化氮 NO₂（mg/m³）', so2: '二氧化硫 SO₂（mg/m³）', co2: '二氧化碳 CO₂（%）',
    co: '一氧化碳 CO（mg/m³）', ammonia: '氨（mg/m³）', formaldehyde: '甲醛（mg/m³）', benzene: '苯（mg/m³）',
    toluene: '甲苯（mg/m³）', xylene: '二甲苯（mg/m³）', tvoc: '总挥发性有机物 TVOC（mg/m³）', trichloroethylene: '三氯乙烯（mg/m³）',
    tetrachloroethylene: '四氯乙烯（mg/m³）', benzoAPyrene: '苯并[a]芘（ng/m³）', pm10: 'PM10（mg/m³）', pm25: 'PM2.5（mg/m³）',
    bacteria: '细菌总数（CFU/m³）', radon: '氡 ²²²Rn（Bq/m³）',
  };
  Object.keys(INDOOR_LABEL_OVERRIDE).forEach((k) => { TOOL_FIELD_LABELS.indoor_air_check[k] = INDOOR_LABEL_OVERRIDE[k]; });

  function indoorHint(key, prop) {
    const ind = DATA.INDOOR_INDICATORS[key];
    if (!ind) return prop && prop.description ? prop.description : '';
    if (ind.seasonal) {
      const s = ind.seasonal;
      const fmtSeason = (x) => x.min !== undefined && x.max !== undefined ? x.min + '–' + x.max : x.max !== undefined ? '≤' + x.max : '≥' + x.min;
      return ind.statistic + ' · 夏季 ' + fmtSeason(s['夏季']) + '，冬季 ' + fmtSeason(s['冬季']) + (ind.unit ? '（' + ind.unit + '）' : '');
    }
    const limit = ind.max !== undefined ? '≤ ' + ind.max : ind.min !== undefined ? '≥ ' + ind.min : '';
    return ind.statistic + ' · 要求 ' + limit + ' ' + ind.unit;
  }

  const INDOOR_PLACEHOLDER = {
    temperature: '夏 25 / 冬 20', humidity: '夏 55 / 冬 45', windSpeed: '如 0.15', freshAir: '如 35',
  };

  const TOOL_EXAMPLES = {
    carbon_account: { region: '全国', electricityKwh: 10000, revenue: 5000 },
    carbon_market_compliance: { verifiedEmissions: 9000, allowance: 8000, marketPrice: 90, hasDataQualityIssues: false },
    eia_checklist: { projectCategory: '报告表', constructionNature: '新建', isSensitiveArea: false },
    permit_checklist: { level: '简化管理' },
    solid_waste_checklist: { isHazardousWasteGenerator: true, isHazardousWasteOperator: false },
    emergency_response_checklist: { riskLevel: '一般' },
    air_quality_check: { pollutant: 'PM2.5', value: 40, standard: '二级', phase: '过渡阶段', averagingPeriod: '24小时' },
    surface_water_quality_check: { indicator: '氨氮', value: 0.8, standardClass: 'III' },
    groundwater_quality_check: { indicator: 'ammonia', value: 0.1, targetClass: 'III' },
    wastewater_discharge_check: { pollutant: 'COD', value: 80, grade: '一级' },
    noise_emission_check: { value: 52, areaClass: '2', period: 'day' },
    hazardous_waste_lookup: { query: '废机油' },
    air_quality_index: { mode: '日报', so2: 20, no2: 30, co: 1, o3: 120, pm10: 70, pm25: 40 },
    indoor_air_check: { season: '夏季', temperature: 25, humidity: 55, co2: 0.07, formaldehyde: 0.05, pm25: 0.03, tvoc: 0.4 },
    env_law_search: { query: '未批先建 罚款', source: 'all', limit: 6 },
  };

  const LAW_OPTIONS = [
    ['未批先建 罚款', '未批先建 · 罚款'],
    ['排污许可 管理', '排污许可 · 管理'],
    ['自行监测 台账', '自行监测 · 台账'],
    ['危险废物 转移联单', '危废 · 转移联单'],
    ['应急预案 备案', '应急预案 · 备案'],
    ['配额清缴', '碳市场 · 配额清缴'],
    ['数据质量 处罚', '碳数据质量 · 处罚'],
  ];

  const WASTE_KEYWORDS = [
    ['废机油', '废机油'], ['漆渣', '漆渣'], ['废活性炭', '废活性炭'],
    ['废铅蓄电池', '废铅蓄电池'], ['实验室废液', '实验室废液'], ['废荧光灯管', '废荧光灯管'],
  ];

  const LAW_SOURCE_OPTIONS = [
    ['code', '最新 · 生态环境法典（2026-08-15 施行）'],
    ['carbon', '最新 · 碳排放权交易管理暂行条例（2026 年修订）'],
  ];
  const LAW_SOURCE_FOR_TOOL_OPTIONS = [['all', '最新环境法规（默认，全部）']].concat(LAW_SOURCE_OPTIONS);

  const AVERAGING_BY_POLLUTANT = {
    SO2: ['年均', '24小时', '1小时'], NO2: ['年均', '24小时', '1小时'], CO: ['24小时', '1小时'],
    O3: ['1小时', '8小时'], PM10: ['年均', '24小时'], 'PM2.5': ['年均', '24小时'],
  };

  const AIR_POLLUTANT_OPTIONS = [['SO2', 'SO₂'], ['NO2', 'NO₂'], ['CO', 'CO'], ['O3', 'O₃'], ['PM10', 'PM10'], ['PM2.5', 'PM2.5']];

  /* ------------------------------ recent runs ------------------------------ */

  const RECENT_KEY = 'lvjian_recent_v1';
  const state = { view: 'overview', tool: null, runs: { project: 0, monitoring: 0, tool: 0 }, recent: [] };

  function loadRecent() {
    try {
      const raw = sessionStorage.getItem(RECENT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
    } catch { return []; }
  }
  function saveRecent() { try { sessionStorage.setItem(RECENT_KEY, JSON.stringify(state.recent)); } catch { /* 忽略禁用存储 */ } }
  function addRecent(entry) {
    state.recent = [entry].concat(state.recent.filter((r) => !(r.type === entry.type && r.tool === entry.tool && r.subtitle === entry.subtitle))).slice(0, 6);
    saveRecent();
    renderRecent();
  }

  /* ------------------------------ form primitives ------------------------------ */

  let fieldSeq = 0;
  const uid = () => 'lvf' + (++fieldSeq);

  function fieldHtml(def) {
    const id = uid();
    const required = !!def.required;
    const requiredMark = required ? ' <span class="req">*</span>' : '';
    const attr = def.attr || 'data-field';
    const attrValue = def.attrValue != null ? def.attrValue : def.name;
    const kind = def.type === 'select' || def.type === 'bool3' ? 'select' : def.type;
    const dataKind = def.type === 'bool3' ? 'bool3' : kind;
    const hintText = def.hint ? String(def.hint) : '';
    const hint = hintText ? '<span class="field-hint" title="' + esc(hintText) + '">' + esc(hintText) + '</span>' : '';
    const ignoreAttr = def.ignore ? ' data-ignore-enable="true"' : '';

    if (def.type === 'checks') {
      const options = (def.options || []).map(([value, label]) => {
        const checked = Array.isArray(def.default) && def.default.map(String).includes(String(value)) ? ' checked' : '';
        return '<label class="check-pill"><input type="checkbox" value="' + esc(value) + '"' + checked + '><span>' + esc(label) + '</span></label>';
      }).join('');
      return '<div class="field wide' + (def.extraClass ? ' ' + def.extraClass : '') + '"><span class="field-label">' + esc(def.label) + requiredMark + '</span><div class="check-grid" ' + attr + '="' + esc(attrValue) + '" data-kind="checks"' + ignoreAttr + '>' + options + '</div>' + hint + '</div>';
    }

    let control = '';
    if (def.type === 'select') {
      let options = def.options || [];
      if (def.placeholderEmpty) options = [['', def.placeholderEmpty !== true ? def.placeholderEmpty : '请选择…']].concat(options);
      const defaultValue = def.default !== undefined ? String(def.default) : (def.placeholderEmpty ? '' : (options[0] ? String(options[0][0]) : ''));
      control = '<select id="' + id + '" ' + attr + '="' + esc(attrValue) + '" data-kind="select"' + ignoreAttr + '>' +
        options.map(([v, l]) => '<option value="' + esc(v) + '"' + (String(v) === defaultValue ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select>';
    } else if (def.type === 'bool3') {
      const allowEmpty = def.allowEmpty !== false;
      const defaultValue = def.default !== undefined ? String(def.default) : '';
      const options = [];
      if (allowEmpty) options.push(['', def.emptyLabel || '未指定（使用默认）']);
      options.push(['true', '是'], ['false', '否']);
      control = '<select id="' + id + '" ' + attr + '="' + esc(attrValue) + '" data-kind="bool3"' + ignoreAttr + '>' +
        options.map(([v, l]) => '<option value="' + v + '"' + (v === defaultValue ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select>';
    } else if (def.type === 'number') {
      control = '<input id="' + id + '" type="number" step="' + esc(def.step || 'any') + '" ' + (def.min !== undefined ? 'min="' + def.min + '" ' : '') + attr + '="' + esc(attrValue) + '" data-kind="number" placeholder="' + esc(def.placeholder || '') + '"' + ignoreAttr + '>';
    } else {
      control = '<input id="' + id + '" type="text" ' + attr + '="' + esc(attrValue) + '" data-kind="text" placeholder="' + esc(def.placeholder || '') + '"' + ignoreAttr + '>';
    }

    return '<div class="field' + (def.wide ? ' wide' : '') + (def.extraClass ? ' ' + def.extraClass : '') + '"><label for="' + id + '">' + esc(def.label) + requiredMark + '</label>' + control + hint + '</div>';
  }

  function detailsSection(no, tone, title, subtitle, body, open) {
    return '<details class="form-section"' + (open === false ? '' : ' open') + '><summary><span class="sec-ico ' + (tone || '') + '">' + esc(no) + '</span><span class="sec-copy"><b>' + esc(title) + '</b><small>' + esc(subtitle) + '</small></span><span class="sec-count" data-sec-count></span><span class="sec-chev">⌄</span></summary><div class="sec-body">' + body + '</div></details>';
  }

  function enableBar(prefix, title, hint) {
    return '<div class="enable-bar"><label><input type="checkbox" data-enable="' + esc(prefix) + '"><span>' + esc(title) + '</span></label><small>' + esc(hint || '可选模块') + '</small></div>';
  }

  function rowsBlock(rowType, emptyText, addLabel, extraNote) {
    const def = ROW_DEFS[rowType];
    return (extraNote ? '<div class="inline-note">' + esc(extraNote) + '</div>' : '') +
      '<div class="rows-heading"><span>' + esc(def.title) + '</span><small>' + esc(def.hint || '') + '</small></div>' +
      '<div class="rows-wrap"><div class="empty-rows">' + esc(emptyText) + '</div><div class="rows-list" data-row-type="' + esc(rowType) + '" data-array="' + esc(rowType) + '"></div></div>' +
      '<button type="button" class="row-add" data-add-row="' + esc(rowType) + '"><i>＋</i>' + esc(addLabel) + '</button>';
  }

  function rowHtml(def) {
    return '<div class="row-item"><button type="button" class="row-remove" data-row-remove aria-label="删除这一行">×</button><div class="row-grid">' +
      def.fields.map((f) => fieldHtml(Object.assign({}, f, { attr: 'data-row-field', attrValue: f.name, wide: false }))).join('') +
      '</div></div>';
  }

  const ROW_DEFS = {
    carbonActivities: {
      title: '自定义活动数据', hint: '范围 1 / 2 / 3 的活动数据 × 排放因子', 
      fields: [
        { name: 'name', label: '活动名称', type: 'text', placeholder: '如 天然气燃烧', wide: false },
        { name: 'scope', label: '范围', type: 'select', options: [['scope1', '范围1'], ['scope2', '范围2'], ['scope3', '范围3']], default: 'scope1' },
        { name: 'amount', label: '活动数据量', type: 'number', placeholder: '如 1200', required: true },
        { name: 'unit', label: '单位', type: 'text', placeholder: 'm³ / t / L', required: true },
        { name: 'factor', label: '排放因子（可选）', type: 'number', placeholder: '可留空' },
        { name: 'factorUnit', label: '因子单位（可选）', type: 'text', placeholder: 'kgCO₂e/单位' },
        { name: 'factorSource', label: '因子来源（可选）', type: 'text', placeholder: '企业实测 / 标准' },
      ],
    },
    wastewater: {
      title: '污水监测项', hint: '污染物 · 浓度 · 执行级别',
      fields: [
        { name: 'pollutant', label: '污染物', type: 'select', options: [['pH', 'pH'], ['COD', 'COD'], ['BOD5', 'BOD₅'], ['SS', 'SS'], ['氨氮', '氨氮'], ['总磷', '总磷'], ['石油类', '石油类'], ['动植物油', '动植物油']], default: 'COD' },
        { name: 'value', label: '排放浓度（mg/L）', type: 'number', placeholder: '如 80', required: true },
        { name: 'grade', label: '标准级别', type: 'select', options: [['一级', '一级'], ['二级', '二级'], ['三级', '三级']], default: '一级' },
      ],
    },
    noise: {
      title: '噪声测量项', hint: '功能区 · 昼夜时段 · dB(A)',
      fields: [
        { name: 'areaClass', label: '声环境功能区', type: 'select', options: [['0', '0 类'], ['1', '1 类'], ['2', '2 类'], ['3', '3 类'], ['4', '4 类']], default: '2' },
        { name: 'period', label: '时段', type: 'select', options: [['day', '昼间'], ['night', '夜间']], default: 'day' },
        { name: 'value', label: '测量值 dB(A)', type: 'number', placeholder: '如 52', required: true },
      ],
    },
    air: {
      title: '显式空气监测项', hint: '提供后不再由 AQI 自动派生',
      fields: [
        { name: 'pollutant', label: '污染物', type: 'select', options: AIR_POLLUTANT_OPTIONS, default: 'PM2.5' },
        { name: 'value', label: '监测浓度', type: 'number', placeholder: '如 40', required: true },
        { name: 'standard', label: '标准级别', type: 'select', options: [['一级', '一级'], ['二级', '二级']], default: '二级' },
        { name: 'phase', label: '实施阶段', type: 'select', options: [['过渡阶段', '过渡阶段'], ['全面实施', '全面实施']], default: '过渡阶段' },
        { name: 'averagingPeriod', label: '平均时段', type: 'select', options: [['年均', '年均'], ['24小时', '24小时'], ['1小时', '1小时'], ['8小时', '8小时']], default: '24小时' },
      ],
    },
    surfaceWater: {
      title: '地表水监测项', hint: '指标 · 监测值 · 目标类别',
      fields: [
        { name: 'indicator', label: '指标', type: 'select', options: [['pH', 'pH'], ['溶解氧', '溶解氧'], ['高锰酸盐指数', '高锰酸盐指数'], ['COD', 'COD'], ['氨氮', '氨氮'], ['总磷', '总磷'], ['总磷(湖库)', '总磷(湖库)'], ['石油类', '石油类'], ['挥发酚', '挥发酚'], ['粪大肠菌群', '粪大肠菌群']], default: '氨氮' },
        { name: 'value', label: '监测值（mg/L）', type: 'number', placeholder: '如 0.8', required: true },
        { name: 'standardClass', label: '目标类别', type: 'select', options: [['I', 'I 类'], ['II', 'II 类'], ['III', 'III 类'], ['IV', 'IV 类'], ['V', 'V 类']], default: 'III' },
      ],
    },
    groundwater: {
      title: '地下水监测项', hint: '指标 · 监测值 · 目标类别（可选）',
      fields: [
        { name: 'indicator', label: '指标', type: 'select', options: Object.entries(DATA.GROUNDWATER_LIMITS || {}).map(([key, v]) => [key, v.name + '（' + v.unit + '）']), default: 'ammonia' },
        { name: 'value', label: '监测值', type: 'number', placeholder: '如 0.1', required: true },
        { name: 'targetClass', label: '目标类别', type: 'select', options: [['I', 'I 类'], ['II', 'II 类'], ['III', 'III 类'], ['IV', 'IV 类'], ['V', 'V 类']], default: 'III', allowEmpty: true },
      ],
    },
    wasteCode: {
      title: '危险废物代码', hint: '可选 · 如 900-214-08',
      fields: [{ name: 'code', label: '危废代码', type: 'text', placeholder: '如 900-214-08', wide: false }],
    },
  };

  function readValue(el) {
    const kind = el.dataset.kind;
    if (kind === 'checks') return $$('input[type="checkbox"]:checked', el).map((cb) => cb.value);
    if (kind === 'checkbox') return el.checked ? true : undefined;
    if (kind === 'bool3') { if (el.value === '') return undefined; return el.value === 'true'; }
    if (kind === 'number') {
      const raw = String(el.value == null ? '' : el.value).trim();
      if (raw === '') return undefined;
      const n = Number(raw);
      if (!Number.isFinite(n)) throw new Error('请输入有效数字');
      return n;
    }
    const raw = String(el.value == null ? '' : el.value).trim();
    return raw === '' ? undefined : raw;
  }

  function refreshAveraging(pollutantEl, averagingEl) {
    if (!pollutantEl || !averagingEl) return;
    const allowed = AVERAGING_BY_POLLUTANT[pollutantEl.value] || [];
    if (!allowed.length) return;
    const current = averagingEl.value;
    averagingEl.innerHTML = allowed.map((v) => '<option value="' + v + '">' + v + '</option>').join('');
    averagingEl.value = allowed.includes(current) ? current : allowed[0];
  }

  function addRowToList(list, prefill) {
    const def = ROW_DEFS[list.dataset.rowType];
    if (!def) return;
    const holder = document.createElement('div');
    holder.innerHTML = rowHtml(def);
    const row = holder.firstElementChild;
    list.appendChild(row);
    if (prefill && typeof prefill === 'object') {
      for (const f of def.fields) {
        const el = row.querySelector('[data-row-field="' + f.name + '"]');
        if (!el) continue;
        const v = prefill[f.name];
        if (v === undefined || v === null) continue;
        el.value = String(v);
      }
      if (list.dataset.rowType === 'air') {
        const p = row.querySelector('[data-row-field="pollutant"]');
        const a = row.querySelector('[data-row-field="averagingPeriod"]');
        refreshAveraging(p, a);
        if (prefill.averagingPeriod) a.value = prefill.averagingPeriod;
      }
    }
    syncRows(list.closest('form'));
    updateSectionCounts(list.closest('form'));
  }

  function syncRows(form) {
    if (!form) return;
    for (const list of $$('.rows-list', form)) {
      const wrap = list.closest('.rows-wrap');
      const empty = wrap ? $('.empty-rows', wrap) : null;
      if (empty) empty.classList.toggle('is-disabled', list.children.length > 0);
    }
  }

  function collectRowsFromList(list, label) {
    if (!list) return [];
    const def = ROW_DEFS[list.dataset.rowType];
    if (!def) return [];
    const rows = [];
    const rowEls = $$('.row-item', list);
    for (let i = 0; i < rowEls.length; i += 1) {
      const row = rowEls[i];
      const obj = {};
      const values = [];
      for (const f of def.fields) {
        const el = row.querySelector('[data-row-field="' + f.name + '"]');
        if (!el) continue;
        let v;
        try { v = readValue(el); } catch (err) {
          throw new Error(def.title + '第 ' + (i + 1) + ' 行「' + f.label + '」：' + err.message);
        }
        values.push(v);
        if (v !== undefined) obj[f.name] = v;
      }
      const allEmpty = values.every((v) => v === undefined || (Array.isArray(v) && v.length === 0));
      if (allEmpty) continue;
      for (const f of def.fields) {
        if (f.required && (obj[f.name] === undefined || obj[f.name] === '')) {
          throw new Error(def.title + '第 ' + (i + 1) + ' 行「' + f.label.replace(/（[^）]*）/g, '') + '」为必填项。');
        }
      }
      rows.push(obj);
    }
    return rows;
  }

  /* ------------------------------ project form ------------------------------ */

  const PROJECT_EXAMPLE = {
    'project.category': '报告表',
    'project.constructionNature': '新建',
    'project.isSensitiveArea': 'false',
    'p.permit.level': '简化管理',
    'p.hazardousWaste.operator': 'false',
    'p.hazardousWaste.queries': ['废机油', '废铅蓄电池', '废活性炭'],
    'p.risk.level': '一般',
    'p.carbon.region': '全国',
    'p.carbon.electricityKwh': 10000,
    'p.carbon.revenue': 5000,
    'p.carbonMarket.verifiedEmissions': 9000,
    'p.carbonMarket.allowance': 8000,
    'p.carbonMarket.marketPrice': 90,
    'p.carbonMarket.hasDataQualityIssues': 'false',
    'p.law.queries': ['未批先建 罚款', '配额清缴'],
    'p.law.sources': ['code', 'carbon'],
    _rows: { carbonActivities: [] },
  };

  function projectFormHtml() {
    const s1 = '<div class="form-grid">' +
      fieldHtml({ label: '环评类别', attrValue: 'project.category', type: 'select', required: true, placeholderEmpty: '请选择环评类别…', options: [['报告书', '报告书'], ['报告表', '报告表'], ['登记表', '登记表'], ['不纳入', '不纳入（名录外）']], default: '', hint: '按现行《建设项目环境影响评价分类管理名录》判定；2027-01-01 起施行新版名录。' }) +
      fieldHtml({ label: '项目性质', attrValue: 'project.constructionNature', type: 'select', options: [['新建', '新建'], ['改建', '改建'], ['扩建', '扩建'], ['技术改造', '技术改造']], default: '新建' }) +
      fieldHtml({ label: '涉及敏感区域？', attrValue: 'project.isSensitiveArea', type: 'bool3', default: 'false', allowEmpty: false, hint: '生态保护红线、自然保护地、饮用水水源保护区等。' }) +
      '</div>';
    const s2 = '<div class="form-grid">' +
      fieldHtml({ label: '排污许可管理类别', attrValue: 'p.permit.level', type: 'select', options: [['重点管理', '重点管理'], ['简化管理', '简化管理'], ['排污登记', '排污登记']], default: '简化管理', hint: '不提供则可跳过排污许可清单步骤。' }) +
      '</div>';
    const s3 = enableBar('p.hazardousWaste', '危废查询', '可选 · 命中后自动将固废清单的产生单位置为“是”') +
      '<div class="enable-group is-disabled" data-group="p.hazardousWaste">' +
      fieldHtml({ label: '是否从事危废经营活动？', attrValue: 'p.hazardousWaste.operator', type: 'bool3', default: 'false', allowEmpty: false, hint: '收集、贮存、利用、处置经营活动。' }) +
      fieldHtml({ label: '危废关键词（可多选）', attrValue: 'p.hazardousWaste.queries', type: 'checks', options: WASTE_KEYWORDS, hint: '每选一个关键词调用一次 hazardous_waste_lookup；未命中不代表不产生。' }) +
      rowsBlock('wasteCode', '可选：添加需要按代码精确查询的危废条目。', '添加危废代码') +
      '</div>';
    const s4 = '<div class="form-grid">' +
      fieldHtml({ label: '企业环境风险等级', attrValue: 'p.risk.level', type: 'select', options: [['一般', '一般'], ['较大', '较大'], ['重大', '重大']], default: '一般' }) +
      '</div>';
    const s5 = enableBar('p.carbon', '碳核算', '可选 · 外购电力 + 自定义活动') +
      '<div class="enable-group is-disabled" data-group="p.carbon">' +
      '<div class="form-grid">' +
      fieldHtml({ label: '电网因子区域', attrValue: 'p.carbon.region', type: 'select', options: [['全国', '全国'], ['华北', '华北'], ['东北', '东北'], ['华东', '华东'], ['华中', '华中'], ['西北', '西北'], ['南方', '南方']], default: '全国', ignore: true }) +
      fieldHtml({ label: '外购电量（kWh）', attrValue: 'p.carbon.electricityKwh', type: 'number', placeholder: '如 10000' }) +
      fieldHtml({ label: '营业收入（万元）', attrValue: 'p.carbon.revenue', type: 'number', placeholder: '如 5000' }) +
      '</div>' +
      rowsBlock('carbonActivities', '尚未添加自定义活动；外购电力快捷输入会单独核算。', '添加活动数据') +
      '</div>';
    const s6 = enableBar('p.carbonMarket', '碳市场履约', '可选 · 缺口与罚款区间测算') +
      '<div class="enable-group is-disabled" data-group="p.carbonMarket">' +
      '<div class="form-grid">' +
      fieldHtml({ label: '核查确认排放量（tCO₂e）', attrValue: 'p.carbonMarket.verifiedEmissions', type: 'number', placeholder: '如 9000' }) +
      fieldHtml({ label: '免费分配配额（tCO₂e）', attrValue: 'p.carbonMarket.allowance', type: 'number', placeholder: '如 8000' }) +
      fieldHtml({ label: '市场价（元/吨，可选）', attrValue: 'p.carbonMarket.marketPrice', type: 'number', placeholder: '如 90' }) +
      fieldHtml({ label: '存在数据质量/台账/报告真实性问题线索？', attrValue: 'p.carbonMarket.hasDataQualityIssues', type: 'bool3', allowEmpty: true, emptyLabel: '未指定（默认否）' }) +
      '</div>' +
      '<div class="inline-note">核查排放量与免费配额需同时填写；市场价留空则仅评估缺口，不测算罚款区间。</div>' +
      '</div>';
    const s7 = fieldHtml({ label: '适用法律（默认最新环境法规）', attrValue: 'p.law.sources', type: 'checks', options: LAW_SOURCE_OPTIONS, default: ['code', 'carbon'], hint: '默认选中两部现行有效的环境法律法规（均为最新版本）。只保留一部时，法规检索仅在该法范围内进行。' }) +
      fieldHtml({ label: '法规检索关键词（可多选）', attrValue: 'p.law.queries', type: 'checks', options: LAW_OPTIONS, hint: '每个关键词调用一次要点检索；仅作线索，须核对官方原文。' });
    return detailsSection('01', '', '项目画像', '决定环评分类与办理路径', s1) +
      detailsSection('02', '', '排污许可', '重点管理 · 简化管理 · 排污登记', s2) +
      detailsSection('03', 'amber', '固废与危废', '查询条目并生成固废/危废清单', s3) +
      detailsSection('04', '', '环境应急', '按风险等级生成应急管理清单', s4) +
      detailsSection('05', 'blue', '碳排放核算（可选）', '外购电力与自定义活动数据', s5, false) +
      detailsSection('06', 'amber', '碳市场履约（可选）', '配额缺口与逾期罚款区间', s6, false) +
      detailsSection('07', '', '法规检索（可选）', '生态环境法典与碳市场条例要点', s7, false);
  }

  function applyFormData(form, data) {
    for (const [path, val] of Object.entries(data)) {
      if (path === '_rows') continue;
      const el = form.querySelector('[data-field="' + path + '"]');
      if (!el) continue;
      if (el.dataset.kind === 'checks') {
        const vals = Array.isArray(val) ? val.map(String) : [];
        $$('input[type="checkbox"]', el).forEach((cb) => { cb.checked = vals.includes(cb.value); });
      } else if (el.dataset.kind === 'bool3') {
        el.value = val === undefined || val === null ? '' : String(val);
      } else if (el.dataset.kind === 'checkbox') {
        el.checked = !!val;
      } else if (val !== undefined && val !== null) {
        el.value = String(val);
      }
    }
  }

  function groupFilled(form, prefix) {
    const group = form.querySelector('.enable-group[data-group="' + prefix + '"]');
    if (!group) return false;
    for (const el of $$('[data-field]', group)) {
      if (el.dataset.ignoreEnable === 'true') continue;
      if (el.dataset.kind === 'checks') { if ($$('input[type="checkbox"]:checked', el).length) return true; }
      else if (el.dataset.kind === 'checkbox') { if (el.checked) return true; }
      else if (el.dataset.kind === 'bool3') { if (el.value !== '' && el.value !== 'false') return true; }
      else if (String(el.value || '').trim() !== '') return true;
    }
    for (const list of $$('.rows-list', group)) if (list.children.length) return true;
    return false;
  }

  function syncEnabledFromValues(form) {
    for (const cb of $$('[data-enable]', form)) {
      const prefix = cb.dataset.enable;
      const group = form.querySelector('.enable-group[data-group="' + prefix + '"]');
      const filled = groupFilled(form, prefix);
      cb.checked = filled;
      if (group) group.classList.toggle('is-disabled', !filled);
    }
  }

  function syncEnabled(form, prefix) {
    const checkboxes = prefix ? [form.querySelector('[data-enable="' + prefix + '"]')] : $$('[data-enable]', form);
    for (const cb of checkboxes) {
      if (!cb) continue;
      const group = form.querySelector('.enable-group[data-group="' + cb.dataset.enable + '"]');
      if (group) group.classList.toggle('is-disabled', !cb.checked);
    }
  }

  function updateSectionCounts(form) {
    if (!form) return;
    for (const details of $$('details.form-section', form)) {
      const body = $('.sec-body', details);
      if (!body) continue;
      let count = 0;
      for (const el of $$('[data-field]', body)) {
        if (el.closest('.is-disabled')) continue;
        if (el.dataset.kind === 'checks') count += $$('input[type="checkbox"]:checked', el).length;
        else if (el.dataset.kind === 'checkbox') { if (el.checked) count += 1; }
        else if (el.dataset.kind === 'bool3') { if (el.value !== '' && el.value !== 'false') count += 1; }
        else if (String(el.value || '').trim() !== '') count += 1;
      }
      for (const list of $$('.rows-list', body)) {
        if (list.closest('.is-disabled')) continue;
        count += list.children.length;
      }
      const badge = $('[data-sec-count]', details);
      if (badge) badge.textContent = count ? count + ' 项已填' : '待填写';
      if (form.id === 'project-form' || form.id === 'monitoring-form') {
        const total = $$('details.form-section', form);
        if (details === total[0]) {
          const sum = $$('details.form-section', form).reduce((acc, sec) => {
            const b = $('[data-sec-count]', sec);
            const m = b ? /(\d+)\s*项已填/.exec(b.textContent) : null;
            return acc + (m ? Number(m[1]) : 0);
          }, 0);
          const badgeTip = form.id === 'project-form' ? $('#project-filled') : $('#monitoring-filled');
          if (badgeTip) badgeTip.textContent = '已填 ' + sum + ' 项';
        }
      }
    }
  }

  function renderProjectForm() {
    const form = $('#project-form');
    if (!form) return;
    form.innerHTML = projectFormHtml();
    syncRows(form);
    updateSectionCounts(form);
  }

  function applyProjectData(data) {
    const form = $('#project-form');
    if (!form) return;
    form.innerHTML = projectFormHtml();
    applyFormData(form, data);
    syncEnabledFromValues(form);
    syncRows(form);
    updateSectionCounts(form);
  }

  function resetProjectForm() {
    renderProjectForm();
    showEmptyResult($('#project-result'), 'project');
  }

  function gatherProject(form) {
    const args = { project: {}, hazardousWaste: {}, lawQueries: [], wasteQueries: [], wasteCodes: [] };
    let lawSources = [];
    for (const el of $$('[data-field]', form)) {
      if (el.closest('.is-disabled')) continue;
      const path = el.dataset.field;
      let v;
      try { v = readValue(el); } catch (err) { throw new Error('字段「' + path + '」：' + err.message); }
      if (path === 'project.category' || path === 'project.constructionNature' || path === 'project.isSensitiveArea') {
        if (v !== undefined) args.project[path.slice('project.'.length)] = v;
      } else if (path === 'p.carbonMarket.verifiedEmissions' || path === 'p.carbonMarket.allowance' || path === 'p.carbonMarket.marketPrice' || path === 'p.carbonMarket.hasDataQualityIssues') {
        // 下方按模块复选框是否勾选后处理
      } else if (path.startsWith('p.carbonMarket.') || path.startsWith('p.carbon.')) {
        // 下方按模块复选框是否勾选后处理
      } else if (path.startsWith('p.hazardousWaste.queries')) {
        if (Array.isArray(v) && v.length) args.wasteQueries = v;
      } else if (path === 'p.hazardousWaste.operator') {
        args.hazardousWaste.operator = !!v;
      } else if (path === 'p.law.queries') {
        if (Array.isArray(v) && v.length) args.lawQueries = v;
      } else if (path === 'p.law.sources') {
        lawSources = Array.isArray(v) ? v : [];
      } else if (path === 'p.permit.level') {
        if (v !== undefined) args.permitLevel = v;
      } else if (path === 'p.risk.level') {
        if (v !== undefined) args.riskLevel = v;
      }
    }

    if (args.lawQueries.length) {
      if (!lawSources.length) throw new Error('已选择法规检索关键词，请至少选择一部适用法律。');
      args.lawSource = lawSources.length >= 2 ? 'all' : lawSources[0];
    }

    if (form.querySelector('[data-enable="p.hazardousWaste"]').checked) {
      args.hazardousWaste.generator = true;
      const codeRows = collectRowsFromList(form.querySelector('.rows-list[data-row-type="wasteCode"]'), 'wasteCode');
      args.wasteCodes = codeRows.map((r) => r.code).filter(Boolean);
    }

    if (form.querySelector('[data-enable="p.carbon"]').checked) {
      const carbon = {};
      const region = form.querySelector('[data-field="p.carbon.region"]').value;
      if (region) carbon.region = region;
      const kwh = readValue(form.querySelector('[data-field="p.carbon.electricityKwh"]'));
      if (kwh !== undefined) carbon.electricityKwh = kwh;
      const revenue = readValue(form.querySelector('[data-field="p.carbon.revenue"]'));
      if (revenue !== undefined) carbon.revenue = revenue;
      const acts = collectRowsFromList(form.querySelector('.rows-list[data-row-type="carbonActivities"]'), 'carbonActivities');
      if (acts.length) carbon.activities = acts;
      args.carbon = carbon;
    }

    if (form.querySelector('[data-enable="p.carbonMarket"]').checked) {
      const cm = {};
      const verified = readValue(form.querySelector('[data-field="p.carbonMarket.verifiedEmissions"]'));
      if (verified !== undefined) cm.verifiedEmissions = verified;
      const allowance = readValue(form.querySelector('[data-field="p.carbonMarket.allowance"]'));
      if (allowance !== undefined) cm.allowance = allowance;
      const price = readValue(form.querySelector('[data-field="p.carbonMarket.marketPrice"]'));
      if (price !== undefined) cm.marketPrice = price;
      const issues = readValue(form.querySelector('[data-field="p.carbonMarket.hasDataQualityIssues"]'));
      if (issues !== undefined) cm.hasDataQualityIssues = issues;
      args.carbonMarket = cm;
    }
    return args;
  }

  function validateProject(args) {
    if (!args.project.category) return '请先选择项目的环评类别（报告书、报告表、登记表或不纳入）。';
    if (args.carbon && args.carbon.electricityKwh === undefined && args.carbon.revenue === undefined && !(args.carbon.activities && args.carbon.activities.length)) {
      return '已启用碳核算，请至少填写外购电量、营业收入或一条自定义活动数据。';
    }
    if (args.carbonMarket) {
      if (args.carbonMarket.verifiedEmissions === undefined || args.carbonMarket.allowance === undefined) return '碳市场模块需同时填写“核查确认排放量”和“免费分配配额”。';
    }
    const hwEnabled = $('#project-form [data-enable="p.hazardousWaste"]').checked;
    if (hwEnabled && !args.wasteQueries.length && !args.wasteCodes.length) return '已勾选危废查询，请至少选择一个关键词或添加一条危废代码。';
    return null;
  }

  /* ------------------------------ monitoring form ------------------------------ */

  const MONITORING_EXAMPLE = {
    'm.carbon.region': '全国',
    'm.carbon.electricityKwh': 10000,
    'm.carbon.revenue': 5000,
    'm.carbonMarket.verifiedEmissions': 9000,
    'm.carbonMarket.allowance': 8000,
    'm.carbonMarket.marketPrice': 90,
    'm.carbonMarket.hasDataQualityIssues': 'false',
    'm.aqi.mode': '日报', 'm.aqi.so2': 20, 'm.aqi.no2': 30, 'm.aqi.co': 1, 'm.aqi.o3': 120, 'm.aqi.pm10': 70, 'm.aqi.pm25': 40,
    'm.indoor.season': '夏季', 'm.indoor.temperature': 25, 'm.indoor.humidity': 55, 'm.indoor.co2': 0.07, 'm.indoor.formaldehyde': 0.05, 'm.indoor.pm25': 0.03, 'm.indoor.tvoc': 0.4,
    'm.hazardousWaste.queries': ['废活性炭'],
    _rows: {
      wastewater: [{ pollutant: 'COD', value: 80, grade: '一级' }],
      noise: [{ areaClass: '2', period: 'night', value: 52 }],
      surfaceWater: [{ indicator: '氨氮', value: 0.8, standardClass: 'III' }],
      groundwater: [{ indicator: 'ammonia', value: 0.1, targetClass: 'III' }],
    },
  };

  function indoorFieldsHtml(attr, prefix, extra) {
    const out = [];
    out.push(fieldHtml({ label: TOOL_FIELD_LABELS.indoor_air_check.season, attr, attrValue: prefix + 'season', type: 'select', options: [['夏季', '夏季'], ['冬季', '冬季']], default: '夏季', hint: '仅影响温度、湿度、风速的判定限值。', ignore: true }));
    for (const key of INDOOR_KEYS) {
      const ind = DATA.INDOOR_INDICATORS[key];
      const propDesc = indoorHint(key, ind);
      out.push(fieldHtml({ label: TOOL_FIELD_LABELS.indoor_air_check[key] || (ind.name + '（' + ind.unit + '）'), attr, attrValue: prefix + key, type: 'number', placeholder: INDOOR_PLACEHOLDER[key] || '如 ' + (ind.max !== undefined ? ind.max / 2 : '数值'), hint: propDesc, extraClass: extra }));
    }
    return out.join('');
  }

  function monitoringFormHtml() {
    const s1 = enableBar('m.carbon', '碳核算', '可选 · 外购电力 + 自定义活动') +
      '<div class="enable-group is-disabled" data-group="m.carbon">' +
      '<div class="form-grid">' +
      fieldHtml({ label: '电网因子区域', attrValue: 'm.carbon.region', type: 'select', options: [['全国', '全国'], ['华北', '华北'], ['东北', '东北'], ['华东', '华东'], ['华中', '华中'], ['西北', '西北'], ['南方', '南方']], default: '全国', ignore: true }) +
      fieldHtml({ label: '外购电量（kWh）', attrValue: 'm.carbon.electricityKwh', type: 'number', placeholder: '如 10000' }) +
      fieldHtml({ label: '营业收入（万元）', attrValue: 'm.carbon.revenue', type: 'number', placeholder: '如 5000' }) +
      '</div>' +
      rowsBlock('carbonActivities', '尚未添加自定义活动；外购电力快捷输入会单独核算。', '添加活动数据') +
      '</div>';

    const s2 = enableBar('m.carbonMarket', '碳市场履约', '可选 · 核查排放量与免费配额同时填写') +
      '<div class="enable-group is-disabled" data-group="m.carbonMarket">' +
      '<div class="form-grid">' +
      fieldHtml({ label: '核查确认排放量（tCO₂e）', attrValue: 'm.carbonMarket.verifiedEmissions', type: 'number', placeholder: '如 9000' }) +
      fieldHtml({ label: '免费分配配额（tCO₂e）', attrValue: 'm.carbonMarket.allowance', type: 'number', placeholder: '如 8000' }) +
      fieldHtml({ label: '市场价（元/吨，可选）', attrValue: 'm.carbonMarket.marketPrice', type: 'number', placeholder: '如 90' }) +
      fieldHtml({ label: '存在数据质量/台账/报告真实性问题线索？', attrValue: 'm.carbonMarket.hasDataQualityIssues', type: 'bool3', allowEmpty: true, emptyLabel: '未指定（默认否）' }) +
      '</div></div>';

    const s3 = enableBar('m.wastewater', '污水排放', '可选 · GB 8978-1996 一级/二级/三级') +
      '<div class="enable-group is-disabled" data-group="m.wastewater">' +
      rowsBlock('wastewater', '尚未添加污水监测项；每行一个污染物。', '添加污水监测项', 'pH 请直接填数值（如 7.2）；浓度单位除 pH 外为 mg/L。') +
      '</div>';

    const s4 = enableBar('m.noise', '厂界噪声', '可选 · GB 12348-2008') +
      '<div class="enable-group is-disabled" data-group="m.noise">' +
      rowsBlock('noise', '尚未添加噪声测量项；每行一个测点。', '添加噪声测点') +
      '</div>';

    const aqiFields = ['so2', 'no2', 'co', 'o3', 'pm10', 'pm25'].map((k) => fieldHtml({ label: TOOL_FIELD_LABELS.air_quality_index[k], attrValue: 'm.aqi.' + k, type: 'number', placeholder: TOOL_PLACEHOLDERS.air_quality_index[k] })).join('');
    const s5 = enableBar('m.aqi', 'AQI 自动计算与空气派生', '可选 · HJ 633-2026；六项齐全后自动计算') +
      '<div class="enable-group is-disabled" data-group="m.aqi">' +
      '<div class="form-grid">' +
      fieldHtml({ label: '报告类型', attrValue: 'm.aqi.mode', type: 'select', options: [['日报', '日报'], ['实时报', '实时报']], default: '日报', ignore: true, hint: '日报：PM 与 SO₂/NO₂/CO 取 24 小时平均，O₃ 取日最大 8 小时平均。' }) +
      aqiFields +
      '</div>' +
      '<div class="inline-note">六项浓度需全部填写；计算成功且未启用显式空气项时，会自动派生六项 air_quality_check 判定（实时报跳过 PM10、PM2.5）。</div>' +
      '</div>' +
      enableBar('m.air', '显式空气达标判定', '可选 · 提供后不再由 AQI 自动派生') +
      '<div class="enable-group is-disabled" data-group="m.air">' +
      rowsBlock('air', '尚未添加显式空气监测项。', '添加空气监测项', 'CO 请选 24小时/1小时；O₃ 请选 1小时/8小时；PM 请选 年均/24小时。') +
      '</div>';

    const s6 = enableBar('m.surfaceWater', '地表水质量', '可选 · GB 3838-2002') +
      '<div class="enable-group is-disabled" data-group="m.surfaceWater">' +
      rowsBlock('surfaceWater', '尚未添加地表水监测项。', '添加地表水指标') +
      '</div>' +
      '<div style="height:10px"></div>' +
      enableBar('m.groundwater', '地下水质量', '可选 · GB/T 14848-2017') +
      '<div class="enable-group is-disabled" data-group="m.groundwater">' +
      rowsBlock('groundwater', '尚未添加地下水监测项。', '添加地下水指标') +
      '</div>';

    const s7 = enableBar('m.indoor', '室内空气质量', '可选 · GB/T 18883-2022') +
      '<div class="enable-group is-disabled" data-group="m.indoor">' +
      '<div class="inline-note">只填需要评价的指标；未填写不代表合格。季节仅影响温度、湿度、风速的限值。</div>' +
      '<div class="form-grid">' + indoorFieldsHtml('data-field', 'm.indoor.') + '</div>' +
      '</div>';

    const s8 = enableBar('m.hazardousWaste', '危废查询', '可选 · 2025 年版名录常见条目') +
      '<div class="enable-group is-disabled" data-group="m.hazardousWaste">' +
      fieldHtml({ label: '危废关键词（可多选）', attrValue: 'm.hazardousWaste.queries', type: 'checks', options: WASTE_KEYWORDS, hint: '每选一个关键词调用一次 hazardous_waste_lookup。' }) +
      rowsBlock('wasteCode', '可选：添加需要按代码精确查询的危废条目。', '添加危废代码') +
      '</div>';

    return detailsSection('01', 'blue', '碳核算（可选）', '外购电力与自定义活动数据', s1, false) +
      detailsSection('02', 'amber', '碳市场履约（可选）', '配额缺口与逾期罚款区间', s2, false) +
      detailsSection('03', '', '污水排放', '污染物浓度与执行级别', s3, false) +
      detailsSection('04', 'amber', '厂界噪声', '功能区与昼夜时段', s4, false) +
      detailsSection('05', 'blue', '空气与 AQI', '六项浓度、报告类型与派生判定', s5) +
      detailsSection('06', 'blue', '水环境', '地表水与地下水', s6, false) +
      detailsSection('07', '', '室内空气质量', '22 项物理、化学、生物与放射性指标', s7, false) +
      detailsSection('08', 'amber', '危废查询', '常见危废关键词与代码', s8, false);
  }

  function renderMonitoringForm() {
    const form = $('#monitoring-form');
    if (!form) return;
    form.innerHTML = monitoringFormHtml();
    syncRows(form);
    updateSectionCounts(form);
  }

  function applyMonitoringData(data) {
    const form = $('#monitoring-form');
    if (!form) return;
    form.innerHTML = monitoringFormHtml();
    applyFormData(form, data);
    const rows = data._rows || {};
    for (const [rowType, items] of Object.entries(rows)) {
      const list = form.querySelector('.rows-list[data-row-type="' + rowType + '"]');
      if (!list || !Array.isArray(items)) continue;
      for (const item of items) addRowToList(list, item);
    }
    syncEnabledFromValues(form);
    syncRows(form);
    updateSectionCounts(form);
  }

  function resetMonitoringForm() {
    renderMonitoringForm();
    showEmptyResult($('#monitoring-result'), 'monitoring');
  }

  function enabled(prefix) {
    const cb = document.querySelector('[data-enable="' + prefix + '"]');
    return !!(cb && cb.checked);
  }

  function fieldIn(form, path) {
    const el = form.querySelector('[data-field="' + path + '"]');
    if (!el) return undefined;
    try { return readValue(el); } catch (err) { throw new Error('字段「' + path + '」：' + err.message); }
  }

  function gatherMonitoring(form) {
    const args = {};
    if (enabled('m.carbon')) {
      const carbon = {};
      const region = form.querySelector('[data-field="m.carbon.region"]').value;
      if (region) carbon.region = region;
      const kwh = fieldIn(form, 'm.carbon.electricityKwh');
      if (kwh !== undefined) carbon.electricityKwh = kwh;
      const revenue = fieldIn(form, 'm.carbon.revenue');
      if (revenue !== undefined) carbon.revenue = revenue;
      const acts = collectRowsFromList(form.querySelector('[data-group="m.carbon"] .rows-list[data-row-type="carbonActivities"]'), 'carbonActivities');
      if (acts.length) carbon.activities = acts;
      args.carbon = carbon;
    }
    if (enabled('m.carbonMarket')) {
      const cm = {};
      const verified = fieldIn(form, 'm.carbonMarket.verifiedEmissions');
      if (verified !== undefined) cm.verifiedEmissions = verified;
      const allowance = fieldIn(form, 'm.carbonMarket.allowance');
      if (allowance !== undefined) cm.allowance = allowance;
      const price = fieldIn(form, 'm.carbonMarket.marketPrice');
      if (price !== undefined) cm.marketPrice = price;
      const issues = fieldIn(form, 'm.carbonMarket.hasDataQualityIssues');
      if (issues !== undefined) cm.hasDataQualityIssues = issues;
      args.carbonMarket = cm;
    }
    if (enabled('m.wastewater')) args.wastewater = collectRowsFromList(form.querySelector('[data-group="m.wastewater"] .rows-list'), 'wastewater');
    if (enabled('m.noise')) args.noise = collectRowsFromList(form.querySelector('[data-group="m.noise"] .rows-list'), 'noise');
    if (enabled('m.aqi')) {
      const aqi = {};
      const mode = form.querySelector('[data-field="m.aqi.mode"]').value;
      if (mode) aqi.mode = mode;
      for (const k of ['so2', 'no2', 'co', 'o3', 'pm10', 'pm25']) {
        const v = fieldIn(form, 'm.aqi.' + k);
        if (v !== undefined) aqi[k] = v;
      }
      args.aqi = aqi;
    }
    if (enabled('m.air')) args.air = collectRowsFromList(form.querySelector('[data-group="m.air"] .rows-list'), 'air');
    if (enabled('m.surfaceWater')) args.surfaceWater = collectRowsFromList(form.querySelector('[data-group="m.surfaceWater"] .rows-list'), 'surfaceWater');
    if (enabled('m.groundwater')) args.groundwater = collectRowsFromList(form.querySelector('[data-group="m.groundwater"] .rows-list'), 'groundwater');
    if (enabled('m.indoor')) {
      const indoor = {};
      const season = form.querySelector('[data-field="m.indoor.season"]').value;
      if (season) indoor.season = season;
      for (const k of INDOOR_KEYS) {
        const v = fieldIn(form, 'm.indoor.' + k);
        if (v !== undefined) indoor[k] = v;
      }
      args.indoor = indoor;
    }
    if (enabled('m.hazardousWaste')) {
      const chips = form.querySelector('[data-field="m.hazardousWaste.queries"]');
      args.wasteQueries = chips ? readValue(chips) : [];
      const codeRows = collectRowsFromList(form.querySelector('[data-group="m.hazardousWaste"] .rows-list[data-row-type="wasteCode"]'), 'wasteCode');
      args.wasteCodes = codeRows.map((r) => r.code).filter(Boolean);
    }
    return args;
  }

  function validateMonitoring(args) {
    if (!Object.keys(args).length) return '请至少启用一个评价模块（碳核算、碳市场、污水、噪声、空气、水环境、室内或危废查询）。';
    if (args.carbon && args.carbon.electricityKwh === undefined && args.carbon.revenue === undefined && !(args.carbon.activities && args.carbon.activities.length)) {
      return '已启用碳核算，请至少填写外购电量、营业收入或一条自定义活动数据。';
    }
    if (args.carbonMarket) {
      if (args.carbonMarket.verifiedEmissions === undefined || args.carbonMarket.allowance === undefined) return '碳市场模块需同时填写“核查确认排放量”和“免费分配配额”。';
    }
    const enabledChecks = [
      ['m.wastewater', '污水排放', () => !args.wastewater || !args.wastewater.length],
      ['m.noise', '厂界噪声', () => !args.noise || !args.noise.length],
      ['m.air', '显式空气达标判定', () => !args.air || !args.air.length],
      ['m.surfaceWater', '地表水质量', () => !args.surfaceWater || !args.surfaceWater.length],
      ['m.groundwater', '地下水质量', () => !args.groundwater || !args.groundwater.length],
    ];
    for (const [prefix, label, check] of enabledChecks) {
      if (enabled(prefix) && check()) return '已启用“' + label + '”，请至少添加一行完整的监测数据。';
    }
    if (enabled('m.aqi')) {
      const aqi = args.aqi || {};
      const missing = ['so2', 'no2', 'co', 'o3', 'pm10', 'pm25'].filter((k) => aqi[k] === undefined);
      if (missing.length) return 'AQI 六项浓度需全部填写；当前缺少：' + missing.join('、') + '。';
    }
    if (enabled('m.indoor') && INDOOR_KEYS.every((k) => !(args.indoor && args.indoor[k] !== undefined))) {
      return '已启用室内空气质量，请至少填写一项指标（如温度、甲醛、PM2.5、CO₂ 等）。';
    }
    if (enabled('m.hazardousWaste') && !(args.wasteQueries || []).length && !(args.wasteCodes || []).length) {
      return '已勾选危废查询，请至少选择一个关键词或添加一条危废代码。';
    }
    return null;
  }

  /* ------------------------------ tool forms ------------------------------ */

  function orderedToolProps(tool) {
    const props = tool.parameters && tool.parameters.properties ? Object.entries(tool.parameters.properties) : [];
    if (tool.name === 'indoor_air_check') {
      const keys = ['season'].concat(INDOOR_KEYS, ['freshAir', 'ozone', 'tvoc', 'trichloroethylene', 'tetrachloroethylene', 'benzoAPyrene', 'pm10', 'pm25', 'bacteria', 'radon']);
      const seen = new Set();
      const ordered = [];
      for (const k of keys) { if (props.some(([n]) => n === k) && !seen.has(k)) { seen.add(k); ordered.push(props.find(([n]) => n === k)); } }
      for (const entry of props) if (!seen.has(entry[0])) ordered.push(entry);
      return ordered;
    }
    return props;
  }

  function toolFieldDef(tool, key, prop) {
    const requiredArr = (tool.parameters && tool.parameters.required) || [];
    const required = requiredArr.includes(key);
    const label = (TOOL_FIELD_LABELS[tool.name] && TOOL_FIELD_LABELS[tool.name][key]) || key;
    const placeholder = (TOOL_PLACEHOLDERS[tool.name] && TOOL_PLACEHOLDERS[tool.name][key]) || '';
    const ignore = (tool.name === 'air_quality_check' && key === 'averagingPeriod') || false;
    const def = { label, attr: 'data-tool-field', attrValue: key, required, hint: prop.description || '', placeholder, failLabel: label };

    if (prop.type === 'boolean') {
      return Object.assign(def, { type: 'bool3', allowEmpty: true, emptyLabel: '未指定（使用默认）' });
    }
    if (prop.type === 'number' || prop.type === 'integer') {
      return Object.assign(def, { type: 'number', step: prop.type === 'integer' ? '1' : 'any', ignore: false });
    }

    let options = null;
    if (prop.enum) options = prop.enum.map((v) => [v, labelForEnum(tool.name, key, v)]);
    if (tool.name === 'groundwater_quality_check' && key === 'indicator') {
      options = Object.entries(DATA.GROUNDWATER_LIMITS || {}).map(([k, v]) => [k, v.name + '（' + v.unit + '）']);
    }
    if (tool.name === 'indoor_air_check' && key === 'season') options = [['夏季', '夏季'], ['冬季', '冬季']];
    if (tool.name === 'env_law_search' && key === 'source') {
      return Object.assign(def, { type: 'select', options: LAW_SOURCE_FOR_TOOL_OPTIONS, default: 'all', required, ignore: false });
    }
    if (tool.name === 'air_quality_check' && key === 'pollutant') options = AIR_POLLUTANT_OPTIONS;
    if (tool.name === 'air_quality_check' && key === 'averagingPeriod') options = ['年均', '24小时', '1小时', '8小时'].map((v) => [v, v]);
    if (options) {
      if (required) {
        const first = options[0] ? options[0][0] : '';
        return Object.assign(def, { type: 'select', options, default: first, required, ignore });
      }
      return Object.assign(def, { type: 'select', options, default: '', placeholderEmpty: '不指定（使用默认）', ignore });
    }
    return Object.assign(def, { type: 'string' });
  }

  function labelForEnum(toolName, key, v) {
    if (toolName === 'noise_emission_check' && key === 'period') return v === 'day' ? '昼间' : '夜间';
    if (toolName === 'noise_emission_check' && key === 'areaClass') return v + ' 类';
    if (toolName === 'env_law_search' && key === 'source') {
      const map = { all: '最新环境法规（默认，全部）', code: '生态环境法典（2026-08-15 施行）', carbon: '碳排放权交易管理暂行条例（2026 年修订）' };
      return map[v] || v;
    }
    if (toolName === 'groundwater_quality_check' && key === 'targetClass') return v + ' 类';
    if (toolName === 'surface_water_quality_check' && key === 'standardClass') return v + ' 类';
    return v;
  }

  function toolFieldHtml(tool, key, prop) {
    const def = toolFieldDef(tool, key, prop);
    if (tool.name === 'indoor_air_check' && key !== 'season') {
      const ind = DATA.INDOOR_INDICATORS[key];
      def.hint = indoorHint(key, prop) || def.hint;
      def.placeholder = INDOOR_PLACEHOLDER[key] || ('如 ' + (ind && ind.max !== undefined ? ind.max / 2 : '数值'));
    }
    return fieldHtml(def);
  }

  function toolArrayBlock(tool, key, prop) {
    if (key === 'activities') {
      return '<div class="rows-heading"><span>自定义活动数据</span><small>最多 500 项 · 范围、数量、单位必填</small></div>' +
        '<div class="rows-wrap"><div class="empty-rows">尚未添加自定义活动；外购电力快捷输入会单独核算。</div><div class="rows-list" data-row-type="carbonActivities" data-array="activities"></div></div>' +
        '<button type="button" class="row-add" data-add-row="carbonActivities"><i>＋</i>添加活动数据</button>';
    }
    return '<div class="inline-note">该参数为结构化列表，请在工具参数中按说明传入。</div>';
  }

  function toolFormHtml(tool) {
    const entries = orderedToolProps(tool);
    const fields = entries.filter(([, p]) => p.type !== 'array').map(([k, p]) => toolFieldHtml(tool, k, p)).join('');
    const arrays = entries.filter(([, p]) => p.type === 'array').map(([k, p]) => toolArrayBlock(tool, k, p)).join('');
    return '<div class="tool-section-note"><i></i><span>参数来自工具定义；未填写的可选参数将使用工具默认值。</span></div>' +
      '<div class="form-grid">' + fields + '</div>' + arrays +
      '<div class="run-bar">' +
      '<button type="button" class="btn btn-quiet" id="tool-example">填入示例</button>' +
      '<button type="button" class="btn btn-quiet" id="tool-clear">清空</button>' +
      '<button type="submit" class="btn btn-primary btn-run" id="tool-run"><span class="run-label">运行此工具</span><span class="run-arrow">→</span></button>' +
      '</div>';
  }

  function renderToolForm(tool) {
    const form = $('#tool-form');
    if (!form) return;
    form.innerHTML = toolFormHtml(tool);
    syncRows(form);
    if (tool.name === 'air_quality_check') {
      const p = form.querySelector('[data-tool-field="pollutant"]');
      const a = form.querySelector('[data-tool-field="averagingPeriod"]');
      if (p && a) refreshAveraging(p, a);
    }
  }

  function gatherToolForm(form) {
    const tool = TOOL_BY_NAME.get(state.tool);
    if (!tool) throw new Error('未选择工具');
    const args = {};
    for (const el of $$('[data-tool-field]', form)) {
      const key = el.dataset.toolField;
      let v;
      try { v = readValue(el); } catch (err) { throw new Error('参数「' + ((TOOL_FIELD_LABELS[tool.name] && TOOL_FIELD_LABELS[tool.name][key]) || key) + '」：' + err.message); }
      if (v !== undefined) args[key] = v;
    }
    for (const list of $$('.rows-list[data-array]', form)) {
      const rows = collectRowsFromList(list, list.dataset.array);
      if (rows.length) args[list.dataset.array] = rows;
    }
    const required = (tool.parameters && tool.parameters.required) || [];
    for (const key of required) {
      if (args[key] === undefined) throw new Error('请填写必填参数「' + ((TOOL_FIELD_LABELS[tool.name] && TOOL_FIELD_LABELS[tool.name][key]) || key) + '」。');
    }
    return args;
  }

  function fillToolForm(tool, prefill) {
    const form = $('#tool-form');
    if (!form || !prefill) return;
    const props = (tool.parameters && tool.parameters.properties) || {};
    for (const [key, val] of Object.entries(prefill)) {
      const prop = props[key];
      if (!prop || val === undefined || val === null) continue;
      if (prop.type === 'array') {
        const list = form.querySelector('.rows-list[data-array="' + key + '"]');
        if (list && Array.isArray(val)) for (const item of val) addRowToList(list, item);
        continue;
      }
      const el = form.querySelector('[data-tool-field="' + key + '"]');
      if (!el) continue;
      if (el.dataset.kind === 'bool3') el.value = String(!!val);
      else el.value = String(val);
      if (tool.name === 'air_quality_check' && key === 'pollutant') {
        const a = form.querySelector('[data-tool-field="averagingPeriod"]');
        refreshAveraging(el, a);
      }
    }
    if (tool.name === 'air_quality_check' && prefill.averagingPeriod) {
      const a = form.querySelector('[data-tool-field="averagingPeriod"]');
      if (a) a.value = String(prefill.averagingPeriod);
      const p = form.querySelector('[data-tool-field="pollutant"]');
      if (p && a) { refreshAveraging(p, a); a.value = String(prefill.averagingPeriod); }
    }
  }

  function renderToolNav() {
    const nav = $('#tool-nav');
    if (!nav) return;
    let html = '';
    for (const group of TOOL_GROUPS) {
      const toolsInGroup = group.tools.filter((name) => TOOL_BY_NAME.has(name));
      if (!toolsInGroup.length) continue;
      html += '<div class="tool-group"><div class="tool-group-title"><span>' + esc(group.name) + '</span><small>' + pad2(toolsInGroup.length) + '</small></div>';
      for (const name of toolsInGroup) {
        const meta = TOOL_META[name] || { label: name, short: '' };
        const idx = String(core.tools.findIndex((t) => t.name === name) + 1).padStart(2, '0');
        html += '<button type="button" class="tool-link' + (state.tool === name ? ' is-active' : '') + '" data-tool="' + esc(name) + '"><span class="tool-num">' + idx + '</span><span class="tool-link-copy"><b>' + esc(meta.label) + '</b><small>' + esc(meta.short) + '</small></span></button>';
      }
      html += '</div>';
    }
    nav.innerHTML = html;
  }

  function openTool(toolName, prefill) {
    const tool = TOOL_BY_NAME.get(toolName);
    if (!tool) return;
    state.tool = toolName;
    const meta = TOOL_META[toolName] || { label: toolName, group: '', blurb: '' };
    const idx = pad2(core.tools.findIndex((t) => t.name === toolName) + 1);
    const workspace = $('#tool-workspace');
    if (!workspace) return;
    workspace.innerHTML = '<div class="tool-head"><div><span class="eyebrow">工具 ' + idx + ' · ' + esc(meta.group) + '</span><h2>' + esc(meta.label) + '</h2><p>' + esc(tool.description || meta.blurb) + '</p></div><span class="tool-code">' + esc(tool.name) + '</span></div>' +
      '<div class="tool-form-area"><form id="tool-form" class="toolform" autocomplete="off" novalidate>' + toolFormHtml(tool) + '</form></div>' +
      '<div class="tool-result-area"><div id="tool-result" class="result-panel tool-result-panel" data-result-host aria-live="polite">' +
      '<div class="result-empty" style="min-height:260px"><div class="empty-art">' + EMPTY_ICON + '</div><h3>填写参数后运行，结果将在这里展开</h3><p>所有计算都在本地浏览器内完成；不会上传任何数据。</p></div></div></div>';
    syncRows($('#tool-form'));
    if (prefill) fillToolForm(tool, prefill);
    renderToolNav();
  }

  /* ------------------------------ result rendering ------------------------------ */

  const EMPTY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';

  function formatText(text) {
    const src = String(text == null ? '' : text).replace(/\r\n/g, '\n');
    if (!src.trim()) return '<div class="txt-line is-muted">（无输出内容）</div>';
    return src.split('\n').map((line) => {
      const t = line.trim();
      if (!t) return '<div class="txt-gap"></div>';
      if (/^【.*】$/.test(t)) return '<div class="txt-heading">' + esc(t) + '</div>';
      let cls = 'txt-line';
      if (/^(\d+[.、)]|[-•·]|[（(]\d+[)）]|\[[A-Z]+\])/.test(t)) cls += ' is-list';
      const bad = /不达标|不合格|超标|未通过|超过标准|拒绝|失败|违法|罚款/.test(t);
      const good = /未超标|达标|合格|未检出|符合|通过|无风险|无缺口/.test(t);
      if (bad) cls += ' is-bad';
      else if (good) cls += ' is-good';
      else if (/提示|注意|建议|风险|预警|须|需|应当|不得/.test(t)) cls += ' is-warn';
      return '<div class="' + cls + '">' + esc(t) + '</div>';
    }).join('');
  }

  const STATUS_LABEL = { ok: '成功', failed: '失败', skipped: '跳过', unavailable: '工具缺失' };

  function showEmptyResult(panel, kind) {
    if (!panel) return;
    const cfg = kind === 'project'
      ? { title: '项目合规路径将在这里展开', desc: '填写左侧项目画像与各模块信息，或点击“载入示例”，一次运行 8 类工具。', chips: ['环评分类', '排污许可', '固废危废', '应急预案', '碳核算', '法规检索'] }
      : { title: '监测评价报告将在这里生成', desc: '启用碳核算、空气、水、噪声或室内评价模块，或载入示例体验完整编排。', chips: ['碳核算', 'AQI', '废水噪声', '地表水/地下水', '室内空气', '危废查询'] };
    panel.innerHTML = '<div class="result-empty"><div class="empty-art">' + EMPTY_ICON + '</div><h3>' + cfg.title + '</h3><p>' + cfg.desc + '</p><div class="empty-flow">' + cfg.chips.map((c) => '<span>' + c + '</span>').join('') + '</div></div>';
    panel._copyText = '';
    panel._filename = '';
  }

  function showLoading(panel, title, sub) {
    if (!panel) return;
    panel.innerHTML = '<div class="loading-state"><span class="spinner"></span><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div>';
  }

  function showError(panel, message) {
    if (!panel) return;
    panel.innerHTML = '<div class="error-state"><div class="error-badge">!</div><h3>无法完成本次计算</h3><p>' + esc(message || '发生未知错误，请检查输入后重试。') + '</p></div>';
    panel._copyText = '';
    panel._filename = '';
  }

  function stepCardHtml(s) {
    const status = STATUS_LABEL[s.status] || s.status || '未知';
    let body;
    if (s.status === 'ok') {
      body = '<div class="step-text">' + formatText(s.text) + '</div>' + (s.args ? '<details class="step-args"><summary>查看调用参数</summary><pre>' + esc(JSON.stringify(s.args, null, 2)) + '</pre></details>' : '');
    } else if (s.status === 'failed') {
      body = '<div class="step-error">' + esc(s.error || '未知错误') + '</div>' + (s.args ? '<details class="step-args"><summary>查看调用参数</summary><pre>' + esc(JSON.stringify(s.args, null, 2)) + '</pre></details>' : '');
    } else {
      body = '<div class="step-text">' + esc(s.reason || s.error || '此步骤未执行。') + '</div>';
    }
    return '<article class="step-card status-' + esc(s.status) + '">' +
      '<div class="step-head"><span class="step-index">' + pad2(s.index) + '</span>' +
      '<div class="step-title"><h4>' + esc(s.label) + '</h4><div class="step-meta">' + (s.tool ? '<span>' + esc(s.tool) + '</span>' : '') + (s.group ? '<span class="group">' + esc(s.group) + '</span>' : '') + '</div></div>' +
      '<span class="step-chip ' + esc(s.status) + '">' + esc(status) + '</span></div>' +
      '<div class="step-content">' + body + '</div></article>';
  }

  function formatClock() {
    return new Date().toLocaleTimeString('zh-CN', { hour12: false });
  }
  function formatDateTime() {
    return new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  }
  function dateStamp() {
    const d = new Date();
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
  }
  function safeFileName(name) {
    return String(name || '绿鉴报告').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-');
  }

  function buildPipelineText(result, opts) {
    const c = result.counts || {};
    const lines = ['【' + opts.title + '】', '状态：' + (result.ok ? '流程完成' : '部分完成'), '成功 ' + (c.ok || 0) + ' / ' + (c.total || 0) + ' 步｜失败 ' + (c.failed || 0) + '｜跳过 ' + (c.skipped || 0) + '｜缺失 ' + (c.unavailable || 0), '生成时间：' + formatDateTime(), ''];
    for (const s of result.steps || []) {
      lines.push('── ' + pad2(s.index) + '. ' + s.label + '［' + (STATUS_LABEL[s.status] || s.status) + '］' + (s.tool ? ' · ' + s.tool : '') + ' ──');
      if (s.status === 'ok') lines.push(s.text || '');
      else if (s.status === 'failed') lines.push('错误：' + (s.error || '未知错误'));
      else lines.push(s.reason || '此步骤未执行。');
      if (s.args) lines.push('参数：' + JSON.stringify(s.args));
      lines.push('');
    }
    if (result.notes && result.notes.length) {
      lines.push('编排说明：');
      result.notes.forEach((n) => lines.push('· ' + n));
      lines.push('');
    }
    lines.push(result.disclaimer || DISCLAIMER);
    return lines.join('\n');
  }

  function renderPipelineResult(panel, result, opts) {
    const c = result.counts || { total: 0, ok: 0, failed: 0, skipped: 0, unavailable: 0 };
    const missing = result.missingTools && result.missingTools.length
      ? '<div class="inline-note"><span>缺失工具</span><span>' + esc(result.missingTools.join('、')) + '；对应步骤已标记为缺失，不影响其他步骤。</span></div>' : '';
    const cards = (result.steps || []).map(stepCardHtml).join('');
    const notes = result.notes && result.notes.length
      ? '<div class="result-notes"><b>编排说明</b><ul>' + result.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul></div>' : '';
    panel._allOpen = false;
    panel.innerHTML = '<div class="result-head"><div><div class="result-kicker"><span>' + esc(opts.kicker || 'WORKFLOW') + '</span><span class="status-pill ' + (result.ok ? 'ok' : 'warn') + '">' + (result.ok ? '流程完成' : '部分完成') + '</span></div>' +
      '<h3>' + esc(opts.title) + '</h3><p>' + esc(opts.subtitle || '') + ' · ' + esc(formatClock()) + '</p></div>' +
      '<div class="result-seal' + (result.ok ? '' : ' warn') + '"><b>' + pad2(c.ok || 0) + '</b><small>步成功</small></div></div>' +
      '<div class="result-stats"><div class="rstat"><b>' + (c.total || 0) + '</b><span>步骤总数</span></div><div class="rstat ok"><b>' + (c.ok || 0) + '</b><span>成功</span></div><div class="rstat bad"><b>' + (c.failed || 0) + '</b><span>失败</span></div><div class="rstat skip"><b>' + ((c.skipped || 0) + (c.unavailable || 0)) + '</b><span>跳过 / 缺失</span></div></div>' +
      missing +
      '<div class="result-toolbar"><button type="button" class="chip-btn" data-action="copy-result">复制报告</button><button type="button" class="chip-btn" data-action="download-result">下载 TXT</button><button type="button" class="chip-btn" data-action="toggle-all">展开参数</button></div>' +
      '<div class="steps-wrap">' + cards + '</div>' + notes +
      '<div class="result-disclaimer">' + esc(result.disclaimer || DISCLAIMER) + '</div>';
    panel._copyText = buildPipelineText(result, opts);
    panel._filename = safeFileName('绿鉴-' + opts.title + '-' + dateStamp() + '.txt');
  }

  function renderSingleToolResult(panel, tool, args, value, text, ms) {
    const meta = TOOL_META[tool.name] || { label: tool.name, group: '工具' };
    const idx = pad2(core.tools.findIndex((t) => t.name === tool.name) + 1);
    const duration = ms < 10 ? '<10 ms' : Math.round(ms) + ' ms';
    panel._allOpen = false;
    panel.innerHTML = '<div class="result-head"><div><div class="result-kicker"><span>TOOL ' + idx + '</span><span class="status-pill ok">计算完成</span></div><h3>' + esc(meta.label) + '</h3><p>' + esc(meta.short || '') + ' · 本地计算 ' + duration + '</p></div>' +
      '<div class="result-seal"><b>' + idx + '</b><small>TOOL</small></div></div>' +
      '<div class="result-toolbar"><button type="button" class="chip-btn" data-action="copy-result">复制结果</button><button type="button" class="chip-btn" data-action="download-result">下载 TXT</button><button type="button" class="chip-btn" data-action="toggle-all">展开参数</button></div>' +
      '<div class="steps-wrap single-result"><article class="step-card status-ok"><div class="step-content" style="padding-top:11px"><div class="step-text">' + formatText(text) + '</div>' +
      '<details class="step-args"><summary>查看调用参数</summary><pre>' + esc(JSON.stringify(args, null, 2)) + '</pre></details></div></article></div>' +
      '<div class="result-disclaimer">' + esc(DISCLAIMER) + '</div>';
    panel._copyText = text + '\n\n—— ' + meta.label + ' · ' + formatDateTime() + '\n' + DISCLAIMER;
    panel._filename = safeFileName('绿鉴-' + meta.label + '-' + dateStamp() + '.txt');
  }

  /* ------------------------------ run actions ------------------------------ */

  function setBusy(buttonSel, busy) {
    const btn = $(buttonSel);
    if (!btn) return;
    const label = btn.querySelector('.run-label, .btn-label');
    if (busy) {
      if (label) { btn.dataset.originalLabel = label.textContent; label.textContent = '正在运行…'; }
      btn.classList.add('is-loading');
      btn.disabled = true;
    } else {
      if (label && btn.dataset.originalLabel) label.textContent = btn.dataset.originalLabel;
      btn.classList.remove('is-loading');
      btn.disabled = false;
    }
  }

  async function runProject() {
    const form = $('#project-form');
    const panel = $('#project-result');
    if (!form || !panel) return;
    let args;
    try {
      args = gatherProject(form);
      const err = validateProject(args);
      if (err) throw new Error(err);
    } catch (error) {
      showError(panel, error && error.message ? error.message : String(error));
      toast(error && error.message ? error.message : '输入有误', true);
      return;
    }
    const token = ++state.runs.project;
    setBusy('#project-run', true);
    showLoading(panel, '正在运行项目合规流水线', '依次调用环评、排污许可、固废危废、环境应急、碳核算与法规检索工具…');
    await nextFrame();
    const start = performance.now();
    try {
      const result = await PIPELINE_BY_NAME.get('env_project_pipeline').execute(args, { signal: new AbortController().signal });
      if (token !== state.runs.project) return;
      renderPipelineResult(panel, result, { kicker: 'PROJECT WORKFLOW', title: '项目环境合规梳理', subtitle: args.project.category + ' · ' + (args.project.constructionNature || '新建') + (args.permitLevel ? ' · ' + args.permitLevel : '') });
      addRecent({ type: 'project', title: '项目环境合规梳理', subtitle: args.project.category + (args.permitLevel ? ' · ' + args.permitLevel : ''), steps: result.counts.ok + '/' + result.counts.total + ' 步', warn: !result.ok, time: Date.now(), args });
      toast(result.ok ? '项目合规流水线已运行完成' : '流水线已运行完成，但有步骤未成功，请查看结果', !result.ok);
    } catch (error) {
      if (token !== state.runs.project) return;
      showError(panel, error && error.message ? error.message : String(error));
      toast('运行失败，请查看结果', true);
    } finally {
      if (token === state.runs.project) setBusy('#project-run', false);
    }
  }

  async function runMonitoring() {
    const form = $('#monitoring-form');
    const panel = $('#monitoring-result');
    if (!form || !panel) return;
    let args;
    try {
      args = gatherMonitoring(form);
      const err = validateMonitoring(args);
      if (err) throw new Error(err);
    } catch (error) {
      showError(panel, error && error.message ? error.message : String(error));
      toast(error && error.message ? error.message : '输入有误', true);
      return;
    }
    const token = ++state.runs.monitoring;
    setBusy('#monitoring-run', true);
    showLoading(panel, '正在运行监测与碳核算流水线', '依次调用碳核算、碳市场、污水、噪声、空气、水环境、室内空气与危废工具…');
    await nextFrame();
    try {
      const result = await PIPELINE_BY_NAME.get('env_monitoring_pipeline').execute(args, { signal: new AbortController().signal });
      if (token !== state.runs.monitoring) return;
      renderPipelineResult(panel, result, { kicker: 'MONITORING WORKFLOW', title: '环境监测与碳核算评价', subtitle: '多介质监测与碳核算 · ' + result.counts.total + ' 步' });
      const active = [];
      if (args.carbon) active.push('碳核算'); if (args.wastewater) active.push('污水'); if (args.noise) active.push('噪声'); if (args.aqi) active.push('AQI'); if (args.surfaceWater) active.push('地表水'); if (args.groundwater) active.push('地下水'); if (args.indoor) active.push('室内空气');
      addRecent({ type: 'monitoring', title: '环境监测与碳核算评价', subtitle: active.slice(0, 3).join(' / ') + (active.length > 3 ? ' 等' : ''), steps: result.counts.ok + '/' + result.counts.total + ' 步', warn: !result.ok, time: Date.now(), args });
      toast(result.ok ? '监测与碳核算流水线已运行完成' : '流水线已运行完成，但有步骤未成功，请查看结果', !result.ok);
    } catch (error) {
      if (token !== state.runs.monitoring) return;
      showError(panel, error && error.message ? error.message : String(error));
      toast('运行失败，请查看结果', true);
    } finally {
      if (token === state.runs.monitoring) setBusy('#monitoring-run', false);
    }
  }

  async function runTool(tool) {
    const form = $('#tool-form');
    const panel = $('#tool-result');
    if (!form || !panel || !tool) return;
    let args;
    try { args = gatherToolForm(form); } catch (error) { showError(panel, error && error.message ? error.message : String(error)); toast(error && error.message ? error.message : '参数有误', true); return; }
    const token = ++state.runs.tool;
    setBusy('#tool-run', true);
    showLoading(panel, '正在本地计算', '调用 ' + tool.name + ' …');
    await nextFrame();
    const start = performance.now();
    try {
      const value = await tool.execute(args, { signal: new AbortController().signal });
      if (token !== state.runs.tool) return;
      const rendered = tool.output && typeof tool.output.render === 'function' ? tool.output.render(args, value) : [{ type: 'text', text: JSON.stringify(value, null, 2) }];
      const text = (Array.isArray(rendered) ? rendered : [{ type: 'text', text: String(rendered) }]).filter((b) => b && b.type === 'text').map((b) => b.text).join('\n');
      renderSingleToolResult(panel, tool, args, value, text, performance.now() - start);
      const meta = TOOL_META[tool.name] || { label: tool.name };
      addRecent({ type: 'tool', tool: tool.name, title: meta.label, subtitle: previewArgs(tool, args), steps: '单工具', warn: false, time: Date.now(), args });
      toast('计算完成');
    } catch (error) {
      if (token !== state.runs.tool) return;
      showError(panel, error && error.message ? error.message : String(error));
      toast(error && error.message ? error.message : '计算失败', true);
    } finally {
      if (token === state.runs.tool) setBusy('#tool-run', false);
    }
  }

  function previewArgs(tool, args) {
    const keys = Object.keys(args).filter((k) => args[k] !== undefined && typeof args[k] !== 'object');
    if (!keys.length) return '已运行';
    const k = keys[0];
    const label = (TOOL_FIELD_LABELS[tool.name] && TOOL_FIELD_LABELS[tool.name][k]) || k;
    let v = String(args[k]);
    if (v.length > 16) v = v.slice(0, 16) + '…';
    return label + '：' + v;
  }

  /* ------------------------------ standards & recent ------------------------------ */

  function renderStandards() {
    const grid = $('#standards-grid');
    if (!grid) return;
    const S = DATA.SOURCES || {};
    const link = (key, text) => S[key] ? '<a class="standard-link" href="' + esc(S[key].url) + '" target="_blank" rel="noopener">' + esc(text || '查看官方来源') + ' →</a>' : '';
    const cards = [
      { tag: '法律', tone: '', status: '2026-08-15 施行', title: '中华人民共和国生态环境法典', code: '2026-03-12 通过', desc: '整合污染防治、生态保护、绿色低碳发展等制度，是环境合规的基础性法律依据。', url: S.code && S.code.url },
      { tag: '行政法规', tone: 'amber', status: '2026 年修订', title: '碳排放权交易管理暂行条例', code: '国务院令（2026年修订）', desc: '强化重点排放单位清缴义务、数据质量责任与逾期未改正的加重罚款规则。', url: S.carbonRegulation && S.carbonRegulation.url },
      { tag: '部门规章', tone: 'blue', status: '2025-01-01 施行', title: '国家危险废物名录（2025年版）', code: '五部门令第36号', desc: '危废代码、类别与豁免管理的基础依据；本工具仅摘录常见条目，查不到不等于不产生。', url: S.hazardousWaste2025 && S.hazardousWaste2025.url },
      { tag: '国家标准', tone: '', status: '2026-03-01 实施', title: 'GB 3095-2026 环境空气质量标准', code: '过渡阶段 / 全面实施', desc: '设置两阶段限值；未指定阶段时按过渡阶段判定，2031-01-01 起全面实施。', url: S.air2026 && S.air2026.url },
      { tag: '行业标准', tone: 'amber', status: '2026-03-01 实施', title: 'HJ 633-2026 环境空气质量指数（AQI）技术规定', code: '日报 / 实时报', desc: '浓度经 GB/T 8170 修约后线性插值，IAQI 与 AQI 一律向上进位取整。', url: S.aqi2026 && S.aqi2026.url },
      { tag: '国家标准', tone: '', status: '2023-02-01 实施', title: 'GB/T 18883-2022 室内空气质量标准', code: '推荐性国家标准', desc: '覆盖温度、湿度、风速、新风量、甲醛、TVOC、PM2.5、氡等指标；工程验收另按 GB 50325。', url: S.indoor2022 && S.indoor2022.url },
      { tag: '国家标准', tone: '', status: '2018-05-01 实施', title: 'GB/T 14848-2017 地下水质量标准', code: 'I–V 类', desc: '现行有效版本；2024 年发布的征求意见稿尚未替代 2017 版。', url: S.groundwater2017 && S.groundwater2017.url },
      { tag: '国家标准', tone: '', status: '现行有效', title: 'GB 3838-2002 地表水环境质量标准', code: 'I–V 类', desc: '按 pH、溶解氧、COD、氨氮、总磷等指标进行单指标类别判定。', url: S.standards && S.standards.url, linkText: '在标准库核对' },
      { tag: '国家标准', tone: '', status: '现行有效', title: 'GB 8978-1996 污水综合排放标准', code: '一级 / 二级 / 三级', desc: '综合性排污单位初步排查依据；行业标准、地方标准或排污许可证更严的从其规定。', url: S.standards && S.standards.url, linkText: '在标准库核对' },
      { tag: '国家标准', tone: '', status: '现行有效', title: 'GB 12348-2008 工业企业厂界环境噪声排放标准', code: '0–4 类声环境功能区', desc: '按功能区类别与昼间/夜间时段判定厂界噪声排放是否超标。', url: S.noiseStandard && S.noiseStandard.url },
      { tag: '数据', tone: 'blue', status: '2023 年全国及区域', title: '2023 年电力二氧化碳排放因子', code: '生态环境部、国家统计局', desc: '内置全国与六大区域电网因子，用于范围 2 外购电力排放核算。', url: S.gridFactor2023 && S.gridFactor2023.url },
      { tag: '入口', tone: 'blue', status: '持续更新', title: '生态环境部 · 法规与标准', code: '官方标准库', desc: '可查询现行有效的法律、行政法规、部门规章、国家标准、行业标准及征求意见稿；建议以官方原文核对。', url: S.standards && S.standards.url, linkText: '打开官方标准库' },
    ];
    grid.innerHTML = cards.map((c) => '<article class="standard-card"><div class="standard-top"><span class="standard-tag ' + c.tone + '">' + esc(c.tag) + '</span><span class="standard-status">' + esc(c.status) + '</span></div><h3>' + esc(c.title) + '</h3><div class="std-code">' + esc(c.code) + '</div><p>' + esc(c.desc) + '</p>' + (c.url ? '<a class="standard-link" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.linkText || '查看官方来源') + ' →</a>' : '') + '</article>').join('');
  }

  function renderRecent() {
    const el = $('#recent-list');
    if (!el) return;
    if (!state.recent.length) {
      el.innerHTML = '<div class="recent-empty">还没有运行记录。运行一次示例后，摘要会出现在这里（仅保存在当前会话）。</div>';
      return;
    }
    el.innerHTML = state.recent.map((r, i) => '<div class="recent-item"><span class="recent-dot' + (r.warn ? ' warn' : '') + '"></span><div class="recent-main"><b>' + esc(r.title) + '</b><small>' + esc(r.subtitle || '') + ' · ' + esc(formatRecentTime(r.time)) + '</small></div><span class="recent-steps">' + esc(r.steps || '') + '</span><button class="text-btn" type="button" data-recent="' + i + '">' + (r.type === 'tool' ? '打开工具' : '载入示例') + ' →</button></div>').join('');
  }

  function formatRecentTime(ts) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  }

  /* ------------------------------ clipboard / download / toast ------------------------------ */

  let toastTimer = null;
  function toast(message, isError) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('is-error', !!isError);
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch { /* 继续尝试兼容方案 */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch { return false; }
  }

  function downloadHostText(host) {
    if (!host || !host._copyText) { toast('暂无可下载的内容', true); return; }
    try {
      const blob = new Blob([host._copyText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = host._filename || '绿鉴报告.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast('报告已开始下载');
    } catch (error) {
      toast('下载失败，请使用复制功能', true);
    }
  }

  /* ------------------------------ navigation & examples ------------------------------ */

  const VIEWS = ['overview', 'project', 'monitoring', 'tools', 'standards'];

  function navigate(view) {
    if (!VIEWS.includes(view)) return;
    state.view = view;
    $$('.view').forEach((el) => el.classList.toggle('is-active', el.id === 'view-' + view));
    $$('[data-view]:not(.view)').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.view === view));
    if (location.hash !== '#' + view) {
      try { history.replaceState(null, '', '#' + view); } catch { location.hash = view; }
    }
    const sidebar = $('.sidebar');
    const scrim = $('#sidebar-scrim');
    if (sidebar) sidebar.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function loadProjectExample() {
    applyProjectData(PROJECT_EXAMPLE);
    toast('示例已载入，点击“运行项目合规流水线”查看结果');
  }
  function loadMonitoringExample() {
    applyMonitoringData(MONITORING_EXAMPLE);
    toast('示例已载入，点击“运行监测与碳核算流水线”查看结果');
  }
  function loadToolExample() {
    const tool = TOOL_BY_NAME.get(state.tool);
    if (!tool) return;
    renderToolForm(tool);
    const example = TOOL_EXAMPLES[tool.name];
    if (example) fillToolForm(tool, example);
    syncRows($('#tool-form'));
    toast('示例参数已填入，点击“运行此工具”查看结果');
  }

  async function copyHostText(host) {
    if (!host || !host._copyText) { toast('暂无可复制的内容', true); return; }
    const ok = await copyText(host._copyText);
    toast(ok ? '已复制到剪贴板' : '复制失败，请手动选择文本复制', !ok);
  }

  function toggleAllDetails(panel) {
    if (!panel) return;
    const details = $$('.step-args', panel);
    panel._allOpen = !panel._allOpen;
    details.forEach((d) => { d.open = !!panel._allOpen; });
    const btn = $('[data-action="toggle-all"]', panel);
    if (btn) btn.textContent = panel._allOpen ? '收起参数' : '展开参数';
  }

  /* ------------------------------ events ------------------------------ */

  document.addEventListener('click', async (event) => {
    const target = event.target;

    const actionBtn = target.closest('[data-action]');
    if (actionBtn) {
      const host = actionBtn.closest('.result-panel, .tool-workspace .result-panel') || actionBtn.closest('.result-panel');
      const action = actionBtn.dataset.action;
      if (action === 'copy-result') { await copyHostText(host); return; }
      if (action === 'download-result') { downloadHostText(host); return; }
      if (action === 'toggle-all') { toggleAllDetails(host); return; }
    }

    const viewBtn = target.closest('button[data-view], a[data-view]');
    if (viewBtn) { event.preventDefault(); navigate(viewBtn.dataset.view); return; }

    const gotoBtn = target.closest('[data-goto]');
    if (gotoBtn) { event.preventDefault(); navigate(gotoBtn.dataset.goto); return; }

    const scenarioBtn = target.closest('[data-scenario]');
    if (scenarioBtn) {
      event.preventDefault();
      const kind = scenarioBtn.dataset.scenario;
      navigate(kind);
      if (kind === 'project') { applyProjectData(PROJECT_EXAMPLE); await runProject(); }
      else if (kind === 'monitoring') { applyMonitoringData(MONITORING_EXAMPLE); await runMonitoring(); }
      return;
    }

    const shortcut = target.closest('[data-tool-shortcut]');
    if (shortcut) {
      const name = shortcut.dataset.toolShortcut;
      const tool = TOOL_BY_NAME.get(name);
      if (!tool) return;
      openTool(name, TOOL_EXAMPLES[name] || null);
      navigate('tools');
      await runTool(tool);
      return;
    }

    const toolBtn = target.closest('[data-tool]');
    if (toolBtn) { openTool(toolBtn.dataset.tool); return; }

    const addBtn = target.closest('[data-add-row]');
    if (addBtn) {
      const form = addBtn.closest('form');
      const rowType = addBtn.dataset.addRow;
      const list = form ? form.querySelector('.rows-list[data-row-type="' + rowType + '"]') : null;
      if (list) { addRowToList(list, null); }
      return;
    }

    const removeBtn = target.closest('[data-row-remove]');
    if (removeBtn) {
      const row = removeBtn.closest('.row-item');
      const form = removeBtn.closest('form');
      if (row) row.remove();
      syncRows(form);
      updateSectionCounts(form);
      return;
    }

    const recentBtn = target.closest('[data-recent]');
    if (recentBtn) {
      const item = state.recent[Number(recentBtn.dataset.recent)];
      if (!item) return;
      if (item.type === 'project') {
        applyProjectData(Object.assign({}, PROJECT_EXAMPLE, item.args || {}));
        navigate('project');
        toast('已按最近一次项目参数载入，可点击运行复算');
      } else if (item.type === 'monitoring') {
        applyMonitoringData(item.args && Object.keys(item.args).length ? recentToMonitoringData(item.args) : MONITORING_EXAMPLE);
        navigate('monitoring');
        toast('已按最近一次监测参数载入，可点击运行复算');
      } else if (item.type === 'tool' && item.tool) {
        openTool(item.tool, item.args || null);
        navigate('tools');
      }
      return;
    }

    const menuBtn = target.closest('#menu-toggle');
    if (menuBtn) {
      const sidebar = $('.sidebar');
      const scrim = $('#sidebar-scrim');
      if (sidebar) sidebar.classList.toggle('is-open');
      if (scrim) scrim.classList.toggle('is-show');
      return;
    }

    const scrimEl = target.closest('#sidebar-scrim');
    if (scrimEl) {
      const sidebar = $('.sidebar');
      if (sidebar) sidebar.classList.remove('is-open');
      scrimEl.classList.remove('is-show');
      return;
    }

    if (target.closest('#project-example')) { loadProjectExample(); return; }
    if (target.closest('#project-reset')) { resetProjectForm(); toast('项目表单已清空'); return; }
    if (target.closest('#monitoring-example')) { loadMonitoringExample(); return; }
    if (target.closest('#monitoring-reset')) { resetMonitoringForm(); toast('监测表单已清空'); return; }
    if (target.closest('#tool-example')) { loadToolExample(); return; }
    if (target.closest('#tool-clear')) { const tool = TOOL_BY_NAME.get(state.tool); if (tool) openTool(tool.name, null); return; }
    if (target.closest('#clear-history')) { state.recent = []; saveRecent(); renderRecent(); toast('最近运行记录已清除'); return; }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    if (form.id === 'project-form') { event.preventDefault(); runProject(); }
    else if (form.id === 'monitoring-form') { event.preventDefault(); runMonitoring(); }
    else if (form.id === 'tool-form') { event.preventDefault(); const tool = TOOL_BY_NAME.get(state.tool); if (tool) runTool(tool); }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    const form = target.closest('form');
    if (!form) return;

    if (target.matches('[data-enable]')) {
      syncEnabled(form);
      updateSectionCounts(form);
      return;
    }
    if (target.matches('[data-tool-field="pollutant"]')) {
      const averaging = form.querySelector('[data-tool-field="averagingPeriod"]');
      refreshAveraging(target, averaging);
    }
    if (target.matches('[data-row-field="pollutant"]')) {
      const row = target.closest('.row-item');
      if (row) refreshAveraging(target, row.querySelector('[data-row-field="averagingPeriod"]'));
    }
    if (form.id === 'project-form' || form.id === 'monitoring-form') updateSectionCounts(form);
  });

  document.addEventListener('input', (event) => {
    const form = event.target.closest('form');
    if (form && (form.id === 'project-form' || form.id === 'monitoring-form')) updateSectionCounts(form);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const sidebar = $('.sidebar');
      const scrim = $('#sidebar-scrim');
      if (sidebar) sidebar.classList.remove('is-open');
      if (scrim) scrim.classList.remove('is-show');
    }
  });

  function recentToMonitoringData(args) {
    const data = { _rows: {} };
    if (args.carbon) {
      if (args.carbon.region) data['m.carbon.region'] = args.carbon.region;
      if (args.carbon.electricityKwh !== undefined) data['m.carbon.electricityKwh'] = args.carbon.electricityKwh;
      if (args.carbon.revenue !== undefined) data['m.carbon.revenue'] = args.carbon.revenue;
      if (args.carbon.activities && args.carbon.activities.length) data._rows.carbonActivities = args.carbon.activities;
    }
    if (args.carbonMarket) {
      if (args.carbonMarket.verifiedEmissions !== undefined) data['m.carbonMarket.verifiedEmissions'] = args.carbonMarket.verifiedEmissions;
      if (args.carbonMarket.allowance !== undefined) data['m.carbonMarket.allowance'] = args.carbonMarket.allowance;
      if (args.carbonMarket.marketPrice !== undefined) data['m.carbonMarket.marketPrice'] = args.carbonMarket.marketPrice;
      if (args.carbonMarket.hasDataQualityIssues !== undefined) data['m.carbonMarket.hasDataQualityIssues'] = String(args.carbonMarket.hasDataQualityIssues);
    }
    if (args.wastewater) data._rows.wastewater = args.wastewater;
    if (args.noise) data._rows.noise = args.noise;
    if (args.air) data._rows.air = args.air;
    if (args.surfaceWater) data._rows.surfaceWater = args.surfaceWater;
    if (args.groundwater) data._rows.groundwater = args.groundwater;
    if (args.aqi) { data['m.aqi.mode'] = args.aqi.mode || '日报'; ['so2', 'no2', 'co', 'o3', 'pm10', 'pm25'].forEach((k) => { if (args.aqi[k] !== undefined) data['m.aqi.' + k] = args.aqi[k]; }); }
    if (args.indoor) { data['m.indoor.season'] = args.indoor.season || '夏季'; INDOOR_KEYS.forEach((k) => { if (args.indoor[k] !== undefined) data['m.indoor.' + k] = args.indoor[k]; }); }
    if (args.wasteQueries) data['m.hazardousWaste.queries'] = args.wasteQueries;
    if (args.wasteCodes && args.wasteCodes.length) data._rows.wasteCode = args.wasteCodes.map((c) => ({ code: typeof c === 'string' ? c : c.code }));
    return data;
  }

  /* ------------------------------ init ------------------------------ */

  function init() {
    state.recent = loadRecent();
    const asOf = document.querySelector('[data-data-asof]');
    if (asOf && DATA.DATA_AS_OF) asOf.textContent = String(DATA.DATA_AS_OF).replace('-', '.');

    renderProjectForm();
    renderMonitoringForm();
    renderStandards();
    showEmptyResult($('#project-result'), 'project');
    showEmptyResult($('#monitoring-result'), 'monitoring');
    renderRecent();

    const defaultTool = TOOL_BY_NAME.has('hazardous_waste_lookup') ? 'hazardous_waste_lookup' : core.tools[0].name;
    openTool(defaultTool, null);

    const hashView = (location.hash || '').replace('#', '');
    if (VIEWS.includes(hashView) && hashView !== 'overview') navigate(hashView);
    else navigate('overview');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
