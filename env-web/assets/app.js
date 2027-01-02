/* 清源 · 环境合规与监测工具台 —— 前端交互层
 * 所有计算均在浏览器本地完成：核心逻辑来自 env.bundle.js（window.EnvCore）。
 */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const nextFrame = () => new Promise((resolve) => {
    const run = () => setTimeout(resolve, 0);
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run); else run();
  });

  const core = window.EnvCore;
  if (!core || !core.data || !Array.isArray(core.tools) || typeof core.buildPipelineTools !== 'function') {
    document.body.innerHTML = '<div style="padding:60px 24px;text-align:center;font-family:system-ui"><h2>页面资源未能完整加载</h2><p style="color:#667">请确认 env.bundle.js 与 app.js 位于 env-web/assets 目录，并通过本地 HTTP 服务或 file:// 打开 index.html。</p></div>';
    return;
  }

  const DATA = core.data;
  const DISCLAIMER = DATA.DISCLAIMER || '本工具输出为初步合规辅助信息，不构成法律意见；请以官方现行有效文本及主管部门要求为准。';
  const JURISDICTION_NOTE_ZH = '技术判定与项目合规模块依据中国大陆现行法规和标准（GB、HJ 等）；法规检索与法域法规库已按当地筛选。非中国大陆法域下，除法规检索外的合规结果仅供参考，不构成当地法律意见。';
  const TOOL_BY_NAME = new Map(core.tools.map((t) => [t.name, t]));
  const I18N = window.EnvLang || null;

  function currentLang() {
    return I18N ? I18N.getLanguage() : 'zh';
  }

  function currentJurisdiction() {
    return I18N ? I18N.getJurisdiction() : 'CN';
  }

  function pickLang(zh, en, ja) {
    const l = currentLang();
    return l === 'en' ? en : l === 'ja' ? ja : zh;
  }

  /** 把一段报告文本按当前界面语言转换；未提供目标语言翻译器时回退到英文，再回退原文。结果按 (lang, text) 缓存。 */
  const reportTextCache = new Map();
  const REPORT_CACHE_MAX = 120;
  function localizeReportText(text) {
    if (!text || currentLang() === 'zh') return text;
    const l = currentLang();
    const key = l + '\u0000' + text;
    const hit = reportTextCache.get(key);
    if (hit !== undefined) return hit;
    const tr = window.ReportI18n || {};
    let out = text;
    try {
      if (l === 'ja' && typeof tr.translateReportToJapanese === 'function') out = tr.translateReportToJapanese(text);
      else if (typeof tr.translateReportToEnglish === 'function') out = tr.translateReportToEnglish(text);
      else if (typeof tr.translateReportToJapanese === 'function') out = tr.translateReportToJapanese(text);
    } catch (err) {
      out = text;
    }
    if (tr && (typeof tr.translateReportToEnglish === 'function' || typeof tr.translateReportToJapanese === 'function')) {
      if (reportTextCache.size >= REPORT_CACHE_MAX) reportTextCache.clear();
      reportTextCache.set(key, out);
    }
    return out;
  }

  /* 日本語UI・日本法域では、内蔵の日本法令パックを日本語の要約で表示する。 */
  function renderJapaneseJpLaw(r) {
    const ja = window.JP_LAW_JA || { entries: {}, sources: {} };
    const lines = ['【環境法令要点検索】クエリ：「' + r.query + '」｜法域：日本 (JP)｜出所：現地法令パック（全法令）｜該当 ' + r.totalMatched + ' 件、表示 ' + r.returned + ' 件（収録 ' + r.availableEntries + ' 件）｜基準：' + r.asOf];
    r.results.forEach((e, i) => {
      const j = (ja.entries && ja.entries[e.id]) || {};
      const title = j.title || e.title;
      const law = j.law || e.law;
      const article = j.article || e.article;
      const text = j.text || e.text;
      lines.push('\n' + (i + 1) + '. ' + title + '（' + law + ' ' + article + '）[' + e.id + ']');
      lines.push(text);
    });
    if (!r.results.length) lines.push('\n' + (ja.noHit || r.note));
    else lines.push('\n説明：' + (ja.note || r.note));
    lines.push('公式出典：');
    const pack = lawPack('JP');
    const sourceIdByUrl = new Map(((pack && pack.sources) || []).map((s) => [s.url, s.id]));
    r.officialSources.forEach((s) => {
      const sid = sourceIdByUrl.get(s.url);
      const jpName = sid && ja.sources ? ja.sources[sid] : '';
      lines.push('- ' + (jpName || s.name) + ' ' + (s.url || ''));
    });
    lines.push(ja.disclaimer || r.disclaimer);
    return lines.join('\n');
  }

  (function decorateLawTool() {
    const lawTool = TOOL_BY_NAME.get('env_law_search');
    if (!lawTool || !lawTool.output || typeof lawTool.output.render !== 'function') return;
    const originalRender = lawTool.output.render;
    const wrapped = Object.assign({}, lawTool, {
      output: Object.assign({}, lawTool.output, {
        render(args, r) {
          if (currentLang() === 'ja' && r && r.jurisdiction === 'JP' && window.JP_LAW_JA) {
            return [{ type: 'text', text: renderJapaneseJpLaw(r) }];
          }
          return originalRender(args, r);
        },
      }),
    });
    TOOL_BY_NAME.set('env_law_search', wrapped);
  })();

  function lawPack(jur) {
    return (core.laws && core.laws.LAW_PACKS && core.laws.LAW_PACKS[jur]) || null;
  }

  function lawSourceLabel(s) {
    if (currentLang() === 'zh') return s.titleZh || s.title;
    if (currentLang() === 'ja' && s.id && window.JP_LAW_JA && window.JP_LAW_JA.sources && window.JP_LAW_JA.sources[s.id]) return window.JP_LAW_JA.sources[s.id];
    return s.title;
  }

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

  /* 各法域“当地最新法规”检索主题：CN 使用中文主题；其他法域的要点库为英文，检索词用英文。 */
  const LAW_QUERY_BY_JUR = {
    US: ['air permit', 'water discharge', 'waste', 'emergency', 'eia', 'drinking water', 'climate'],
    EU: ['carbon market', 'CBAM', 'industrial emissions', 'waste', 'water', 'air', 'eia'],
    GB: ['climate', 'permit', 'waste', 'water', 'land', 'carbon market'],
    JP: ['climate', 'air', 'water', 'waste', 'eia'],
    CA: ['impact assessment', 'carbon', 'water', 'species', 'emergency'],
    AU: ['eia', 'carbon', 'waste', 'water', 'climate'],
    INT: ['climate', 'waste', 'ozone', 'biodiversity', 'management', 'inventory', 'carbon'],
  };

  function lawQueryOptions(jur) {
    if (jur === 'CN') return LAW_OPTIONS;
    return (LAW_QUERY_BY_JUR[jur] || LAW_QUERY_BY_JUR.INT).map((q) => [q, q]);
  }

  function lawSectionMeta(jur) {
    if (jur === 'CN') {
      return {
        title: pickLang('法规检索（可选）', 'Legal search (optional)', '法令検索（任意）'),
        subtitle: pickLang('生态环境法典与碳市场条例要点', 'Eco-Environment Code & carbon market rules', '生態環境法典・炭素市場条例の要点'),
      };
    }
    const name = I18N ? I18N.jurisdictionName(jur) : jur;
    return {
      title: pickLang('当地最新法规检索（可选）', 'Latest local legal search (optional)', '現地最新法令の検索（任意）'),
      subtitle: pickLang(name + ' · 当地最新法规要点库', name + ' · latest local law pack', name + '・現地最新法令パック'),
    };
  }

  function lawPackNote(jur) {
    const pack = lawPack(jur);
    if (!pack) return '';
    const name = I18N ? I18N.jurisdictionName(jur) : jur;
    const n = pack.entries.length;
    const asOf = pack.asOf || '2026-12';
    if (jur === 'CN') {
      return pickLang(
        '当前法域：' + name + '。默认使用《生态环境法典》（2026-08-15 施行）与《碳排放权交易管理暂行条例（2026 年修订）》要点库，共 ' + n + ' 条，基准 ' + asOf + '。',
        'Current jurisdiction: ' + name + '. Using the key-point packs of the Eco-Environment Code (in force 15 Aug 2026) and the Carbon Emissions Trading Regulation (2026 revision), ' + n + ' entries, as of ' + asOf + '.',
        '現在の法域：' + name + '。『生態環境法典』（2026年8月15日施行）と『炭素排出権取引管理条例（2026年改正）』の要点パック（全' + n + '件、基準 ' + asOf + '）を使用します。'
      );
    }
    return pickLang(
      '当前法域：' + name + '。已筛选当地最新法规要点库（' + n + ' 条，基准 ' + asOf + '），检索仅在该法域内进行。',
      'Current jurisdiction: ' + name + '. Filtered to the latest local law pack (' + n + ' key points, as of ' + asOf + '); searches are limited to this jurisdiction.',
      '現在の法域：' + name + '。現地の最新法令パック（要点' + n + '件、基準 ' + asOf + '）に絞り込み、この法域内のみを検索します。'
    );
  }

  function lawSourceLabel(v, jur) {
    if (jur !== 'CN') return pickLang('全部当地法规', 'All local laws', '現地の全法令');
    if (v === 'code') return pickLang('生态环境法典（2026-08-15 施行）', 'Eco-Environment Code (in force 15 Aug 2026)', '生態環境法典（2026年8月15日施行）');
    if (v === 'carbon') return pickLang('碳排放权交易管理暂行条例（2026 年修订）', 'Carbon Emissions Trading Regulation (2026 revision)', '炭素排出権取引管理条例（2026年改正）');
    return pickLang('最新环境法规（默认，全部）', 'Latest environmental laws (default, all)', '最新環境法令（既定・すべて）');
  }

  function lawOfficialLinks(jur) {
    const pack = lawPack(jur);
    if (!pack || !Array.isArray(pack.sources) || !pack.sources.length) return '';
    const nameOf = (s) => lawSourceLabel(s);
    return '<div class="law-official-links"><b>' + esc(pickLang('官方核验入口', 'Official sources', '公式情報')) + '</b>' +
      pack.sources.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(nameOf(s)) + ' ↗</a>').join('') + '</div>';
  }

  function lawProjectFieldsHtml(jur) {
    const isCN = jur === 'CN';
    const sourceField = isCN
      ? fieldHtml({
        label: pickLang('适用法律（默认最新环境法规）', 'Applicable laws (latest by default)', '適用法令（既定で最新）'),
        attrValue: 'p.law.sources', type: 'checks', options: [
          ['code', pickLang('最新 · 生态环境法典（2026-08-15 施行）', 'Latest · Eco-Environment Code (in force 15 Aug 2026)', '最新・生態環境法典（2026年8月15日施行）')],
          ['carbon', pickLang('最新 · 碳排放权交易管理暂行条例（2026 年修订）', 'Latest · Carbon Emissions Trading Regulation (2026 revision)', '最新・炭素排出権取引管理条例（2026年改正）')],
        ], default: ['code', 'carbon'],
        hint: pickLang('默认选中两部现行有效的环境法律法规（均为最新版本）。只保留一部时，法规检索仅在该法范围内进行。', 'Both currently effective laws are selected by default (latest versions). Keep only one to narrow the search to that law.', '現行の2法令（いずれも最新版）を既定で選択しています。1つだけにすると、その法令内のみを検索します。'),
      })
      : '<div class="law-foreign-note" data-law-pack-note>' + esc(lawPackNote(jur)) + '</div>';
    const queryField = fieldHtml({
      label: pickLang('法规检索关键词（可多选）', 'Legal search topics (multi-select)', '法令検索キーワード（複数選択可）'),
      attrValue: 'p.law.queries', type: 'checks', options: lawQueryOptions(jur),
      hint: isCN
        ? pickLang('每个关键词调用一次要点检索；仅作线索，须核对官方原文。', 'Each topic runs one key-point search; verify against official texts.', 'キーワードごとに要点検索を1回実行します。必ず公式原文で確認してください。')
        : pickLang('英文主题对应本机内置的当地法规要点库；每个主题调用一次检索，仅作线索。', 'English topics map to the built-in local law pack; each topic runs one search and is a starting point only.', '英語のキーワードは内蔵の現地法令パックに対応します。各キーワードで1回検索し、手がかりとしてご利用ください。'),
    });
    const customField = fieldHtml({
      label: pickLang('自定义检索词（可选）', 'Custom search term (optional)', 'カスタム検索語（任意）'),
      attrValue: 'p.law.customQuery', type: 'text',
      placeholder: isCN ? pickLang('如 未批先建 罚款', 'e.g. permit penalty', '例：無許可着工 罰則') : pickLang('输入英文检索词，如 eia penalty', 'e.g. eia penalty', '英語で入力（例：eia penalty）'),
      hint: pickLang('会与上方选中的关键词/主题一并检索；无需重复填写。', 'Searched together with the topics above; no need to duplicate.', '上で選択したテーマと合わせて検索します。重複入力は不要です。'),
    });
    return sourceField + queryField + customField + (isCN ? '' : lawOfficialLinks(jur));
  }

  function projectLawSection(jur) {
    const meta = lawSectionMeta(jur);
    return detailsSection('07', '', meta.title, meta.subtitle, lawProjectFieldsHtml(jur), false, 'project-law-section');
  }

  const AVERAGING_BY_POLLUTANT = {
    SO2: ['年均', '24小时', '1小时'], NO2: ['年均', '24小时', '1小时'], CO: ['24小时', '1小时'],
    O3: ['1小时', '8小时'], PM10: ['年均', '24小时'], 'PM2.5': ['年均', '24小时'],
  };

  const AIR_POLLUTANT_OPTIONS = [['SO2', 'SO₂'], ['NO2', 'NO₂'], ['CO', 'CO'], ['O3', 'O₃'], ['PM10', 'PM10'], ['PM2.5', 'PM2.5']];

  /* ------------------------------ recent runs ------------------------------ */

  const RECENT_KEY = 'lvjian_recent_v1';
  const state = { view: 'overview', tool: null, runs: { project: 0, monitoring: 0, tool: 0 }, recent: [], last: { project: null, monitoring: null, tool: null } };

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

  function detailsSection(no, tone, title, subtitle, body, open, id) {
    return '<details class="form-section"' + (id ? ' id="' + esc(id) + '"' : '') + (open === false ? '' : ' open') + '><summary><span class="sec-ico ' + (tone || '') + '">' + esc(no) + '</span><span class="sec-copy"><b>' + esc(title) + '</b><small>' + esc(subtitle) + '</small></span><span class="sec-count" data-sec-count></span><span class="sec-chev">⌄</span></summary><div class="sec-body">' + body + '</div></details>';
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

  /* 碳核算、碳市场字段在项目/监测两张表单中结构一致，仅字段前缀（p./m.）不同。 */
  const CARBON_REGION_OPTIONS = ['全国', '华北', '东北', '华东', '华中', '西北', '南方'].map((v) => [v, v]);
  const CARBON_MARKET_KEYS = ['verifiedEmissions', 'allowance', 'marketPrice', 'hasDataQualityIssues'];

  function carbonFieldsHtml(prefix) {
    return '<div class="form-grid">' +
      fieldHtml({ label: '电网因子区域', attrValue: prefix + 'carbon.region', type: 'select', options: CARBON_REGION_OPTIONS, default: '全国', ignore: true }) +
      fieldHtml({ label: '外购电量（kWh）', attrValue: prefix + 'carbon.electricityKwh', type: 'number', placeholder: '如 10000' }) +
      fieldHtml({ label: '营业收入（万元）', attrValue: prefix + 'carbon.revenue', type: 'number', placeholder: '如 5000' }) +
      '</div>' +
      rowsBlock('carbonActivities', '尚未添加自定义活动；外购电力快捷输入会单独核算。', '添加活动数据');
  }

  function carbonMarketFieldsHtml(prefix, note) {
    return '<div class="form-grid">' +
      fieldHtml({ label: '核查确认排放量（tCO₂e）', attrValue: prefix + 'carbonMarket.verifiedEmissions', type: 'number', placeholder: '如 9000' }) +
      fieldHtml({ label: '免费分配配额（tCO₂e）', attrValue: prefix + 'carbonMarket.allowance', type: 'number', placeholder: '如 8000' }) +
      fieldHtml({ label: '市场价（元/吨，可选）', attrValue: prefix + 'carbonMarket.marketPrice', type: 'number', placeholder: '如 90' }) +
      fieldHtml({ label: '存在数据质量/台账/报告真实性问题线索？', attrValue: prefix + 'carbonMarket.hasDataQualityIssues', type: 'bool3', allowEmpty: true, emptyLabel: '未指定（默认否）' }) +
      '</div>' +
      (note ? '<div class="inline-note">' + esc(note) + '</div>' : '');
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
      '<div class="enable-group is-disabled" data-group="p.carbon">' + carbonFieldsHtml('p.') + '</div>';
    const s6 = enableBar('p.carbonMarket', '碳市场履约', '可选 · 缺口与罚款区间测算') +
      '<div class="enable-group is-disabled" data-group="p.carbonMarket">' +
      carbonMarketFieldsHtml('p.', '核查排放量与免费配额需同时填写；市场价留空则仅评估缺口，不测算罚款区间。') +
      '</div>';
    const lawJur = currentJurisdiction();
    const s7 = lawProjectFieldsHtml(lawJur);
    const meta7 = lawSectionMeta(lawJur);
    return detailsSection('01', '', '项目画像', '决定环评分类与办理路径', s1) +
      detailsSection('02', '', '排污许可', '重点管理 · 简化管理 · 排污登记', s2) +
      detailsSection('03', 'amber', '固废与危废', '查询条目并生成固废/危废清单', s3) +
      detailsSection('04', '', '环境应急', '按风险等级生成应急管理清单', s4) +
      detailsSection('05', 'blue', '碳排放核算（可选）', '外购电力与自定义活动数据', s5, false) +
      detailsSection('06', 'amber', '碳市场履约（可选）', '配额缺口与逾期罚款区间', s6, false) +
      detailsSection('07', '', meta7.title, meta7.subtitle, s7, false, 'project-law-section');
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

  function fieldCount(el) {
    if (el.closest('.is-disabled')) return 0;
    const kind = el.dataset.kind;
    if (kind === 'checks') return $$('input[type="checkbox"]:checked', el).length;
    if (kind === 'checkbox') return el.checked ? 1 : 0;
    if (kind === 'bool3') return el.value !== '' && el.value !== 'false' ? 1 : 0;
    return String(el.value || '').trim() !== '' ? 1 : 0;
  }

  function updateSectionCounts(form) {
    if (!form) return;
    const sections = $$('details.form-section', form);
    let sum = 0;
    for (const details of sections) {
      const body = $('.sec-body', details);
      if (!body) continue;
      let count = 0;
      for (const el of $$('[data-field]', body)) count += fieldCount(el);
      for (const list of $$('.rows-list', body)) {
        if (!list.closest('.is-disabled')) count += list.children.length;
      }
      sum += count;
      const badge = $('[data-sec-count]', details);
      if (badge) {
        const next = count ? count + ' 项已填' : '待填写';
        if (badge.textContent !== next) badge.textContent = next;
      }
    }
    const tipId = form.id === 'project-form' ? '#project-filled' : form.id === 'monitoring-form' ? '#monitoring-filled' : '';
    const badgeTip = tipId ? $(tipId) : null;
    if (badgeTip) {
      const next = '已填 ' + sum + ' 项';
      if (badgeTip.textContent !== next) badgeTip.textContent = next;
    }
  }

  function renderProjectForm() {
    const form = $('#project-form');
    if (!form) return;
    form.innerHTML = projectFormHtml();
    syncRows(form);
    updateSectionCounts(form);
  }

  function applyRows(form, rows) {
    for (const [rowType, items] of Object.entries(rows || {})) {
      const list = form.querySelector('.rows-list[data-row-type="' + rowType + '"]');
      if (!list || !Array.isArray(items)) continue;
      for (const item of items) addRowToList(list, item);
    }
  }

  function fillForm(form, html, data) {
    if (!form) return;
    form.innerHTML = html;
    applyFormData(form, data);
    applyRows(form, data && data._rows);
    syncEnabledFromValues(form);
    syncRows(form);
    updateSectionCounts(form);
  }

  function applyProjectData(data) {
    fillForm($('#project-form'), projectFormHtml(), data);
  }

  function resetProjectForm() {
    renderProjectForm();
    showEmptyResult($('#project-result'), 'project');
  }

  /* 碳核算 / 碳市场收集：项目表单（p.）与监测表单（m.）共用同一字段结构。 */
  function gatherCarbon(form, prefix) {
    const carbon = {};
    const regionEl = form.querySelector('[data-field="' + prefix + 'carbon.region"]');
    if (regionEl && regionEl.value) carbon.region = regionEl.value;
    const kwh = fieldIn(form, prefix + 'carbon.electricityKwh');
    if (kwh !== undefined) carbon.electricityKwh = kwh;
    const revenue = fieldIn(form, prefix + 'carbon.revenue');
    if (revenue !== undefined) carbon.revenue = revenue;
    const acts = collectRowsFromList(form.querySelector('.rows-list[data-row-type="carbonActivities"]'), 'carbonActivities');
    if (acts.length) carbon.activities = acts;
    return carbon;
  }

  function gatherCarbonMarket(form, prefix) {
    const cm = {};
    for (const key of CARBON_MARKET_KEYS) {
      const v = fieldIn(form, prefix + 'carbonMarket.' + key);
      if (v !== undefined) cm[key] = v;
    }
    return cm;
  }

  function gatherProject(form) {
    const args = { project: {}, hazardousWaste: {}, lawQueries: [], wasteQueries: [], wasteCodes: [] };
    let lawSources = [];
    let lawCustomQuery = '';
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
      } else if (path === 'p.law.customQuery') {
        lawCustomQuery = typeof v === 'string' ? v.trim() : '';
      } else if (path === 'p.permit.level') {
        if (v !== undefined) args.permitLevel = v;
      } else if (path === 'p.risk.level') {
        if (v !== undefined) args.riskLevel = v;
      }
    }

    if (lawCustomQuery) args.lawQueries.push(lawCustomQuery);
    args.lawJurisdiction = currentJurisdiction();
    if (args.lawQueries.length) {
      if (args.lawJurisdiction === 'CN') {
        if (!lawSources.length) throw new Error(pickLang('已选择法规检索关键词，请至少选择一部适用法律。', 'Please select at least one applicable law for the legal search topics.', '法令検索キーワードを選択した場合は、適用法令を1つ以上選択してください。'));
        args.lawSource = lawSources.length >= 2 ? 'all' : lawSources[0];
      } else {
        args.lawSource = 'all';
      }
    }

    if (form.querySelector('[data-enable="p.hazardousWaste"]').checked) {
      args.hazardousWaste.generator = true;
      const codeRows = collectRowsFromList(form.querySelector('.rows-list[data-row-type="wasteCode"]'), 'wasteCode');
      args.wasteCodes = codeRows.map((r) => r.code).filter(Boolean);
    }

    if (form.querySelector('[data-enable="p.carbon"]').checked) args.carbon = gatherCarbon(form, 'p.');
    if (form.querySelector('[data-enable="p.carbonMarket"]').checked) args.carbonMarket = gatherCarbonMarket(form, 'p.');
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
    // 仅勾选“从事危废经营活动”时也构成有效的危废模块输入，不强制再选关键词或代码。
    if (hwEnabled && args.hazardousWaste.operator !== true && !args.wasteQueries.length && !args.wasteCodes.length) return '已勾选危废查询，请至少选择一个关键词或添加一条危废代码。';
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
      '<div class="enable-group is-disabled" data-group="m.carbon">' + carbonFieldsHtml('m.') + '</div>';

    const s2 = enableBar('m.carbonMarket', '碳市场履约', '可选 · 核查排放量与免费配额同时填写') +
      '<div class="enable-group is-disabled" data-group="m.carbonMarket">' + carbonMarketFieldsHtml('m.') + '</div>';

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
    fillForm($('#monitoring-form'), monitoringFormHtml(), data);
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
    if (enabled('m.carbonMarket')) args.carbonMarket = gatherCarbonMarket(form, 'm.');
    if (enabled('m.carbon')) args.carbon = gatherCarbon(form, 'm.');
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
    if (tool.name === 'env_law_search' && key === 'jurisdiction') {
      def.hint = pickLang('默认选中当前法域，只检索当地最新法规；可在此临时切换到其他法域对比。', 'Defaults to the current jurisdiction and searches only its latest local laws; switch here temporarily to compare another jurisdiction.', '既定では現在の法域のみ、最新の現地法令を検索します。ここで一時的に別の法域へ切替できます。');
      def.default = currentJurisdiction();
    }
    if (tool.name === 'env_law_search' && key === 'source') {
      def.hint = pickLang('默认“全部”即最新环境法规；可只查《生态环境法典》或《碳排放权交易管理暂行条例（2026 年修订）》。', 'Default "all" covers the latest environmental laws; narrow it to the Eco-Environment Code or the 2026 Carbon Regulation.', '既定の「すべて」は最新環境法令全体です。生態環境法典または2026年改正炭素条例に絞り込めます。');
    }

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
    if (tool.name === 'env_law_search' && key === 'jurisdiction') {
      return Object.assign(def, { type: 'select', options, default: currentJurisdiction(), required: false });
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
    if (toolName === 'env_law_search' && key === 'jurisdiction') {
      return I18N ? I18N.jurisdictionName(v) : v;
    }
    if (toolName === 'env_law_search' && key === 'source') {
      return lawSourceLabel(v, currentJurisdiction());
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
    syncLawToolForm(form);
  }

  /* 法域联动：env_law_search 的 source 仅在 CN 可选；其他法域固定为 all（当地最新法规）。 */
  function syncLawToolForm(form) {
    if (!form) return;
    const jSel = form.querySelector('[data-tool-field="jurisdiction"]');
    if (!jSel) return;
    const j = jSel.value || currentJurisdiction();
    const sSel = form.querySelector('[data-tool-field="source"]');
    if (!sSel) return;
    const prev = sSel.value || 'all';
    const opts = j === 'CN'
      ? [['all', lawSourceLabel('all', 'CN')], ['code', lawSourceLabel('code', 'CN')], ['carbon', lawSourceLabel('carbon', 'CN')]]
      : [['all', lawSourceLabel('all', j)]];
    sSel.innerHTML = '';
    for (const [val, label] of opts) {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = label;
      sSel.appendChild(o);
    }
    if (j === 'CN') {
      sSel.disabled = false;
      sSel.value = ['all', 'code', 'carbon'].includes(prev) ? prev : 'all';
    } else {
      sSel.disabled = true;
      sSel.value = 'all';
    }
    const field = sSel.closest('.field');
    if (field) {
      let note = field.querySelector('[data-law-source-note]');
      if (!note) {
        note = document.createElement('div');
        note.className = 'inline-note';
        note.dataset.lawSourceNote = '1';
        field.appendChild(note);
      }
      note.hidden = j === 'CN';
      note.textContent = j === 'CN' ? '' : pickLang('非中国大陆法域仅检索本机内置的当地最新法规要点库（source 固定为 all）。', 'For non-CN jurisdictions only the built-in latest local law pack is searched (source is fixed to all).', '中国大陸以外の法域では、内蔵の現地最新法令パックのみを検索します（source は all 固定）。');
    }
  }

  function toolExample(toolName) {
    const tool = TOOL_BY_NAME.get(toolName);
    if (!tool) return null;
    if (toolName === 'env_law_search') {
      const j = currentJurisdiction();
      const props = (tool.parameters && tool.parameters.properties) || {};
      const example = { query: j === 'CN' ? '未批先建 罚款' : (lawQueryOptions(j)[0] || ['environment'])[0], source: 'all' };
      const limit = props.limit || {};
      example.limit = limit.default !== undefined ? limit.default : 6;
      return example;
    }
    return TOOL_EXAMPLES[toolName] || null;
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
      if (el.dataset.kind === 'bool3') el.value = val === true || val === 'true' ? 'true' : 'false';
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
    syncLawToolForm(form);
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
    syncLawToolForm($('#tool-form'));
    if (prefill) fillToolForm(tool, prefill);
    renderToolNav();
  }

  /* ------------------------------ result rendering ------------------------------ */

  const EMPTY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';

  function uiT(text) {
    return I18N ? I18N.t(String(text == null ? '' : text)) : String(text == null ? '' : text);
  }

  function statusLabel(status) {
    const map = {
      ok: pickLang('成功', 'Success', '成功'),
      failed: pickLang('失败', 'Failed', '失敗'),
      skipped: pickLang('跳过', 'Skipped', 'スキップ'),
      unavailable: pickLang('工具缺失', 'Tool missing', 'ツール未登録'),
    };
    return map[status] || status || pickLang('未知', 'Unknown', '不明');
  }

  function formatText(text) {
    const src = String(text == null ? '' : text).replace(/\r\n/g, '\n');
    if (!src.trim()) return '<div class="txt-line is-muted">（无输出内容）</div>';
    return src.split('\n').map((line) => {
      const t = line.trim();
      if (!t) return '<div class="txt-gap"></div>';
      if (/^【.*】$/.test(t)) return '<div class="txt-heading">' + esc(t) + '</div>';
      let cls = 'txt-line';
      if (/^(\d+[.、)]|[-•·]|[（(]\d+[)）]|\[[A-Z]+\])/.test(t)) cls += ' is-list';
      // 否定表达先剔除再判“坏”，避免“未超标/未超过限值”被 /超标/ 误判；同时“不符合/不合格/不达标”优先判坏。
      const forBad = t.replace(/未超标|未超过|未超出|未检出|不超过|不超标|不大于/g, '');
      const bad = /不达标|不合格|不符合|未达标|未通过|未符合|超标|超过标准|超出限值|超过限值|拒绝|失败|违法|罚款|不適合|超過|違反|失敗|\b(non-?compliant|not compliant|discrepan|exceed(?:s|ed)?|fail(?:ed|ure)?|violation|penalt(?:y|ies)|over limit|unqualified|rejected)\b/i.test(forBad);
      const good = /未超标|未超过|未超出|未检出|持平|达标|合格|符合|通过|无风险|无缺口|适合|適合|\b(compliant|pass(?:ed|es)?|qualified|within limit|no risk|no shortfall|meets?)\b/i.test(t);
      if (bad) cls += ' is-bad';
      else if (good) cls += ' is-good';
      else if (/提示|注意|建议|风险|预警|须|需|应当|不得|推奨|注意|リスク|要確認|\b(note|caution|advice|recommend(?:ed|ation)?|risk|warning|should|must|require(?:d|s)?)\b/i.test(t)) cls += ' is-warn';
      return '<div class="' + cls + '">' + esc(t) + '</div>';
    }).join('');
  }

  function pipelineOpts(kind, args, result) {
    const tv = (v) => (v === undefined || v === null || v === '' ? '' : uiT(String(v)));
    if (kind === 'project') {
      const p = (args && args.project) || {};
      const sub = [tv(p.category), tv(p.constructionNature || '新建'), args && args.permitLevel ? tv(args.permitLevel) : ''].filter(Boolean).join(' · ');
      return {
        kicker: 'PROJECT WORKFLOW',
        title: pickLang('项目环境合规梳理', 'Project environmental compliance review', 'プロジェクト環境コンプライアンス整理'),
        subtitle: sub,
      };
    }
    const n = (result && result.counts && result.counts.total) || 0;
    return {
      kicker: 'MONITORING WORKFLOW',
      title: pickLang('环境监测与碳核算评价', 'Environmental monitoring & carbon accounting assessment', '環境モニタリング・炭素会計評価'),
      subtitle: pickLang('多介质监测与碳核算 · ' + n + ' 步', 'Multi-media monitoring & carbon accounting · ' + n + ' steps', '多媒体モニタリング・炭素会計 · ' + n + ' ステップ'),
    };
  }

  function showEmptyResult(panel, kind) {
    if (!panel) return;
    panel.removeAttribute('data-i18n-skip');
    const cfg = kind === 'project'
      ? { title: '项目合规路径将在这里展开', desc: '填写左侧项目画像与各模块信息，或点击“载入示例”，一次运行 8 类工具。', chips: ['环评分类', '排污许可', '固废危废', '应急预案', '碳核算', '法规检索'] }
      : { title: '监测评价报告将在这里生成', desc: '启用碳核算、空气、水、噪声或室内评价模块，或载入示例体验完整编排。', chips: ['碳核算', 'AQI', '废水噪声', '地表水/地下水', '室内空气', '危废查询'] };
    panel.innerHTML = '<div class="result-empty"><div class="empty-art">' + EMPTY_ICON + '</div><h3>' + cfg.title + '</h3><p>' + cfg.desc + '</p><div class="empty-flow">' + cfg.chips.map((c) => '<span>' + c + '</span>').join('') + '</div></div>';
    panel._copyText = '';
    panel._filename = '';
  }

  function showLoading(panel, title, sub) {
    if (!panel) return;
    panel.removeAttribute('data-i18n-skip');
    panel.innerHTML = '<div class="loading-state"><span class="spinner"></span><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div>';
  }

  function showError(panel, message) {
    if (!panel) return;
    panel.removeAttribute('data-i18n-skip');
    panel.innerHTML = '<div class="error-state"><div class="error-badge">!</div><h3>无法完成本次计算</h3><p>' + esc(message || '发生未知错误，请检查输入后重试。') + '</p></div>';
    panel._copyText = '';
    panel._filename = '';
  }

  function stepCardHtml(s) {
    const status = statusLabel(s.status);
    const label = uiT(s.label || '');
    const group = s.group ? uiT(s.group) : '';
    let body;
    if (s.status === 'ok') {
      body = '<div class="step-text">' + formatText(localizeReportText(s.text)) + '</div>' + (s.args ? '<details class="step-args"><summary>' + esc(pickLang('查看调用参数', 'View call arguments', '呼び出し引数を表示')) + '</summary><pre>' + esc(JSON.stringify(s.args, null, 2)) + '</pre></details>' : '');
    } else if (s.status === 'failed') {
      body = '<div class="step-error">' + esc(localizeReportText(uiT(s.error || '未知错误'))) + '</div>' + (s.args ? '<details class="step-args"><summary>' + esc(pickLang('查看调用参数', 'View call arguments', '呼び出し引数を表示')) + '</summary><pre>' + esc(JSON.stringify(s.args, null, 2)) + '</pre></details>' : '');
    } else {
      body = '<div class="step-text">' + esc(localizeReportText(uiT(s.reason || s.error || '此步骤未执行。'))) + '</div>';
    }
    return '<article class="step-card status-' + esc(s.status) + '">' +
      '<div class="step-head"><span class="step-index">' + pad2(s.index) + '</span>' +
      '<div class="step-title"><h4>' + esc(label) + '</h4><div class="step-meta">' + (s.tool ? '<span>' + esc(s.tool) + '</span>' : '') + (group ? '<span class="group">' + esc(group) + '</span>' : '') + '</div></div>' +
      '<span class="step-chip ' + esc(s.status) + '">' + esc(status) + '</span></div>' +
      '<div class="step-content">' + body + '</div></article>';
  }

  function formatClock() {
    return new Date().toLocaleTimeString(currentLang() === 'zh' ? 'zh-CN' : currentLang() === 'ja' ? 'ja-JP' : 'en-US', { hour12: false });
  }
  function formatDateTime() {
    return new Date().toLocaleString(currentLang() === 'zh' ? 'zh-CN' : currentLang() === 'ja' ? 'ja-JP' : 'en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  }
  function dateStamp() {
    const d = new Date();
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
  }
  function safeFileName(name) {
    return String(name || '清源报告').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-');
  }

  function buildPipelineText(result, opts) {
    const c = result.counts || {};
    const lines = ['【' + opts.title + '】', pickLang('状态：', 'Status: ', 'ステータス：') + (result.ok ? pickLang('流程完成', 'Complete', '完了') : pickLang('部分完成', 'Partially completed', '一部完了')), pickLang('成功 ', 'Success ', '成功 ') + (c.ok || 0) + ' / ' + (c.total || 0) + pickLang(' 步｜失败 ', ' steps | Failed ', ' ステップ｜失敗 ') + (c.failed || 0) + pickLang('｜跳过 ', ' | Skipped ', '｜スキップ ') + (c.skipped || 0) + pickLang('｜缺失 ', ' | Missing ', '｜未登録 ') + (c.unavailable || 0), pickLang('生成时间：', 'Generated: ', '生成日時：') + formatDateTime(), ''];
    for (const s of result.steps || []) {
      lines.push('── ' + pad2(s.index) + '. ' + uiT(s.label || '') + '［' + statusLabel(s.status) + '］' + (s.tool ? ' · ' + s.tool : '') + ' ──');
      if (s.status === 'ok') lines.push(localizeReportText(s.text) || '');
      else if (s.status === 'failed') lines.push(pickLang('错误：', 'Error: ', 'エラー：') + localizeReportText(uiT(s.error || '未知错误')));
      else lines.push(localizeReportText(uiT(s.reason || '此步骤未执行。')));
      if (s.args) lines.push(pickLang('参数：', 'Arguments: ', '引数：') + JSON.stringify(s.args));
      lines.push('');
    }
    if (result.notes && result.notes.length) {
      lines.push(pickLang('编排说明：', 'Orchestration notes:', 'オーケストレーション説明：'));
      result.notes.forEach((n) => lines.push('· ' + localizeReportText(uiT(n))));
      lines.push('');
    }
    lines.push(localizeReportText(result.disclaimer || DISCLAIMER));
    return lines.join('\n');
  }

  function renderPipelineResult(panel, result, opts) {
    const c = result.counts || { total: 0, ok: 0, failed: 0, skipped: 0, unavailable: 0 };
    const missing = result.missingTools && result.missingTools.length
      ? '<div class="inline-note"><span>' + esc(pickLang('缺失工具', 'Missing tools', '未登録ツール')) + '</span><span>' + esc(result.missingTools.join('、')) + pickLang('；对应步骤已标记为缺失，不影响其他步骤。', '; those steps are marked missing and do not affect the remaining steps.', '。該当ステップは未登録として扱われ、他のステップには影響しません。') + '</span></div>' : '';
    const cards = (result.steps || []).map(stepCardHtml).join('');
    const notes = result.notes && result.notes.length
      ? '<div class="result-notes"><b>' + esc(pickLang('编排说明', 'Orchestration notes', 'オーケストレーション説明')) + '</b><ul>' + result.notes.map((n) => '<li>' + esc(localizeReportText(uiT(n))) + '</li>').join('') + '</ul></div>' : '';
    const okLabel = result.ok ? pickLang('流程完成', 'Complete', '完了') : pickLang('部分完成', 'Partially completed', '一部完了');
    const localizedDisclaimer = localizeReportText(result.disclaimer || DISCLAIMER);
    panel._allOpen = false;
    panel.innerHTML = '<div class="result-head"><div><div class="result-kicker"><span>' + esc(opts.kicker || 'WORKFLOW') + '</span><span class="status-pill ' + (result.ok ? 'ok' : 'warn') + '">' + esc(okLabel) + '</span></div>' +
      '<h3>' + esc(opts.title) + '</h3><p>' + esc(opts.subtitle || '') + ' · ' + esc(formatClock()) + '</p></div>' +
      '<div class="result-seal' + (result.ok ? '' : ' warn') + '"><b>' + pad2(c.ok || 0) + '</b><small>' + esc(pickLang('步成功', 'steps OK', 'ステップ成功')) + '</small></div></div>' +
      '<div class="result-stats"><div class="rstat"><b>' + (c.total || 0) + '</b><span>' + esc(pickLang('步骤总数', 'Total steps', '総ステップ')) + '</span></div><div class="rstat ok"><b>' + (c.ok || 0) + '</b><span>' + esc(pickLang('成功', 'Success', '成功')) + '</span></div><div class="rstat bad"><b>' + (c.failed || 0) + '</b><span>' + esc(pickLang('失败', 'Failed', '失敗')) + '</span></div><div class="rstat skip"><b>' + ((c.skipped || 0) + (c.unavailable || 0)) + '</b><span>' + esc(pickLang('跳过 / 缺失', 'Skipped / Missing', 'スキップ / 未登録')) + '</span></div></div>' +
      missing +
      '<div class="result-toolbar"><button type="button" class="chip-btn" data-action="copy-result">' + esc(pickLang('复制报告', 'Copy report', 'レポートをコピー')) + '</button><button type="button" class="chip-btn" data-action="download-result">' + esc(pickLang('下载 TXT', 'Download TXT', 'TXTをダウンロード')) + '</button><button type="button" class="chip-btn" data-action="toggle-all">' + esc(pickLang('展开参数', 'Show arguments', '引数を表示')) + '</button></div>' +
      '<div class="steps-wrap">' + cards + '</div>' + notes +
      '<div class="result-disclaimer">' + esc(localizedDisclaimer) + '</div>';
    panel._copyText = buildPipelineText(result, opts);
    panel._filename = safeFileName(pickLang('清源-', 'ClearSource-', '清源-') + opts.title + '-' + dateStamp() + '.txt');
    panel.setAttribute('data-i18n-skip', '1'); // 内容已按当前语言本地化，避免 MutationObserver 重复遍历
  }

  function renderSingleToolResult(panel, tool, args, value, text, ms) {
    const meta = TOOL_META[tool.name] || { label: tool.name, group: '工具' };
    const idx = pad2(core.tools.findIndex((t) => t.name === tool.name) + 1);
    const duration = ms < 10 ? '<10 ms' : Math.round(ms) + ' ms';
    const displayLabel = uiT(meta.label);
    const displayShort = uiT(meta.short || '');
    const displayText = localizeReportText(text);
    const localizedDisclaimer = localizeReportText(DISCLAIMER);
    const copyLabel = pickLang('查看调用参数', 'View call arguments', '呼び出し引数を表示');
    panel._allOpen = false;
    panel.innerHTML = '<div class="result-head"><div><div class="result-kicker"><span>TOOL ' + idx + '</span><span class="status-pill ok">' + esc(pickLang('计算完成', 'Calculation complete', '計算完了')) + '</span></div><h3>' + esc(displayLabel) + '</h3><p>' + esc(displayShort) + ' · ' + esc(pickLang('本地计算 ', 'Local calculation ', 'ローカル計算 ')) + duration + '</p></div>' +
      '<div class="result-seal"><b>' + idx + '</b><small>TOOL</small></div></div>' +
      '<div class="result-toolbar"><button type="button" class="chip-btn" data-action="copy-result">' + esc(pickLang('复制结果', 'Copy result', '結果をコピー')) + '</button><button type="button" class="chip-btn" data-action="download-result">' + esc(pickLang('下载 TXT', 'Download TXT', 'TXTをダウンロード')) + '</button><button type="button" class="chip-btn" data-action="toggle-all">' + esc(pickLang('展开参数', 'Show arguments', '引数を表示')) + '</button></div>' +
      '<div class="steps-wrap single-result"><article class="step-card status-ok"><div class="step-content" style="padding-top:11px"><div class="step-text">' + formatText(displayText) + '</div>' +
      '<details class="step-args"><summary>' + esc(copyLabel) + '</summary><pre>' + esc(JSON.stringify(args, null, 2)) + '</pre></details></div></article></div>' +
      '<div class="result-disclaimer">' + esc(localizedDisclaimer) + '</div>';
    panel._copyText = displayText + '\n\n—— ' + displayLabel + ' · ' + formatDateTime() + '\n' + localizedDisclaimer;
    panel._filename = safeFileName(pickLang('清源-', 'ClearSource-', '清源-') + displayLabel + '-' + dateStamp() + '.txt');
    panel.setAttribute('data-i18n-skip', '1'); // 内容已按当前语言本地化，避免 MutationObserver 重复遍历
  }

  /* ------------------------------ run actions ------------------------------ */

  function setBusy(buttonSel, busy) {
    const btn = $(buttonSel);
    if (!btn) return;
    const label = btn.querySelector('.run-label, .btn-label');
    if (busy) {
      if (label) { btn.dataset.originalLabel = label.textContent; label.textContent = pickLang('正在运行…', 'Running…', '実行中…'); }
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
    showLoading(panel, pickLang('正在运行项目合规流水线', 'Running the project compliance workflow', 'プロジェクト環境コンプライアンスを実行中'), pickLang('依次调用环评、排污许可、固废危废、环境应急、碳核算与法规检索工具…', 'Calling the EIA, permit, waste, emergency, carbon and legal research tools in sequence…', '環境アセスメント、排出許可、廃棄物、環境緊急対応、炭素会計、法令検索ツールを順に呼び出します…'));
    await nextFrame();
    const start = performance.now();
    try {
      const result = await PIPELINE_BY_NAME.get('env_project_pipeline').execute(args, { signal: new AbortController().signal });
      if (token !== state.runs.project) return;
      const opts = pipelineOpts('project', args, result);
      state.last.project = { kind: 'project', args, result };
      renderPipelineResult(panel, result, opts);
      addRecent({ type: 'project', title: opts.title, subtitle: opts.subtitle, steps: result.counts.ok + '/' + result.counts.total + ' ' + pickLang('步', 'steps', 'ステップ'), warn: !result.ok, time: Date.now(), args });
      toast(result.ok ? pickLang('项目合规流水线已运行完成', 'The project compliance workflow has completed', 'プロジェクト環境コンプライアンスの実行が完了しました') : pickLang('流水线已运行完成，但有步骤未成功，请查看结果', 'The workflow completed, but some steps were not successful. Please review the results.', 'ワークフローは完了しましたが、一部のステップが成功しませんでした。結果をご確認ください。'), !result.ok);
    } catch (error) {
      if (token !== state.runs.project) return;
      showError(panel, error && error.message ? error.message : String(error));
      toast(pickLang('运行失败，请查看结果', 'Run failed. Please review the results.', '実行に失敗しました。結果をご確認ください。'), true);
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
    showLoading(panel, pickLang('正在运行监测与碳核算流水线', 'Running the monitoring and carbon accounting workflow', 'モニタリング・炭素会計ワークフローを実行中'), pickLang('依次调用碳核算、碳市场、污水、噪声、空气、水环境、室内空气与危废工具…', 'Calling the carbon, carbon market, wastewater, noise, air, water, indoor air and hazardous waste tools in sequence…', '炭素会計、炭素市場、排水、騒音、大気、水環境、室内空気、有害廃棄物ツールを順に呼び出します…'));
    await nextFrame();
    try {
      const result = await PIPELINE_BY_NAME.get('env_monitoring_pipeline').execute(args, { signal: new AbortController().signal });
      if (token !== state.runs.monitoring) return;
      const opts = pipelineOpts('monitoring', args, result);
      state.last.monitoring = { kind: 'monitoring', args, result };
      renderPipelineResult(panel, result, opts);
      const active = [];
      if (args.carbon) active.push(pickLang('碳核算', 'Carbon accounting', '炭素会計')); if (args.wastewater) active.push(pickLang('污水', 'Wastewater', '排水')); if (args.noise) active.push(pickLang('噪声', 'Noise', '騒音')); if (args.aqi) active.push('AQI'); if (args.surfaceWater) active.push(pickLang('地表水', 'Surface water', '地表水')); if (args.groundwater) active.push(pickLang('地下水', 'Groundwater', '地下水')); if (args.indoor) active.push(pickLang('室内空气', 'Indoor air', '室内空気'));
      addRecent({ type: 'monitoring', title: opts.title, subtitle: active.slice(0, 3).join(' / ') + (active.length > 3 ? pickLang(' 等', ' etc.', ' など') : ''), steps: result.counts.ok + '/' + result.counts.total + ' ' + pickLang('步', 'steps', 'ステップ'), warn: !result.ok, time: Date.now(), args });
      toast(result.ok ? pickLang('监测与碳核算流水线已运行完成', 'The monitoring and carbon accounting workflow has completed', 'モニタリング・炭素会計ワークフローの実行が完了しました') : pickLang('流水线已运行完成，但有步骤未成功，请查看结果', 'The workflow completed, but some steps were not successful. Please review the results.', 'ワークフローは完了しましたが、一部のステップが成功しませんでした。結果をご確認ください。'), !result.ok);
    } catch (error) {
      if (token !== state.runs.monitoring) return;
      showError(panel, error && error.message ? error.message : String(error));
      toast(pickLang('运行失败，请查看结果', 'Run failed. Please review the results.', '実行に失敗しました。結果をご確認ください。'), true);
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
    showLoading(panel, pickLang('正在本地计算', 'Calculating locally', 'ローカルで計算中'), pickLang('调用 ', 'Calling ', '呼び出し中: ') + tool.name + ' …');
    await nextFrame();
    const start = performance.now();
    try {
      const value = await tool.execute(args, { signal: new AbortController().signal });
      if (token !== state.runs.tool) return;
      const rendered = tool.output && typeof tool.output.render === 'function' ? tool.output.render(args, value) : [{ type: 'text', text: JSON.stringify(value, null, 2) }];
      const text = (Array.isArray(rendered) ? rendered : [{ type: 'text', text: String(rendered) }]).filter((b) => b && b.type === 'text').map((b) => b.text).join('\n');
      const elapsed = performance.now() - start;
      renderSingleToolResult(panel, tool, args, value, text, elapsed);
      state.last.tool = { tool, args, value, text, ms: elapsed };
      const meta = TOOL_META[tool.name] || { label: tool.name };
      addRecent({ type: 'tool', tool: tool.name, title: uiT(meta.label), subtitle: previewArgs(tool, args), steps: pickLang('单工具', 'Single tool', '単一ツール'), warn: false, time: Date.now(), args });
      toast(pickLang('计算完成', 'Calculation complete', '計算完了'));
    } catch (error) {
      if (token !== state.runs.tool) return;
      showError(panel, error && error.message ? error.message : String(error));
      toast(error && error.message ? error.message : pickLang('计算失败', 'Calculation failed', '計算に失敗しました'), true);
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

  function lawPackCard(jur) {
    const pack = lawPack(jur);
    if (!pack) return '';
    const name = I18N ? I18N.jurisdictionName(jur) : jur;
    const sourceLinks = (pack.sources || []).slice(0, 4).map((s) => {
      const label = lawSourceLabel(s);
      return '<a class="standard-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(label) + ' ↗</a>';
    }).join('');
    return '<article class="standard-card law-pack-card" data-law-pack="' + esc(jur) + '">' +
      '<div class="standard-top"><span class="standard-tag blue">' + esc(pickLang('当地法规库', 'Local law pack', '現地法令パック')) + '</span><span class="standard-status">' + esc(pack.asOf || '2026-12') + '</span></div>' +
      '<h3>' + esc(name + ' · ' + pickLang('最新环境法规要点', 'latest environmental law key points', '最新環境法令の要点')) + '</h3>' +
      '<div class="std-code">' + esc(pack.entries.length + pickLang(' 条要点', ' key points', ' 件の要点')) + '</div>' +
      '<p>' + esc(lawPackNote(jur)) + '</p>' +
      (sourceLinks ? '<div class="law-official-links">' + sourceLinks + '</div>' : '') + '</article>';
  }

  function renderStandards() {
    const grid = $('#standards-grid');
    if (!grid) return;
    const jur = currentJurisdiction();
    const packCard = lawPackCard(jur);
    const foreignNote = jur === 'CN' ? '' : '<div class="inline-note" style="grid-column:1/-1">' + esc(pickLang('以下为中国技术标准与数据卡片（内置展示）；当前法域的技术标准适用性请以当地官方要求为准。', 'The cards below are Chinese technical standards and data (built-in); applicability to the current jurisdiction should follow local official requirements.', '以下のカードは中国の技術基準・データ（内蔵）です。現在の法域での適用可否は現地の公式要件に従ってください。')) + '</div>';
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
    grid.innerHTML = packCard + foreignNote + cards.map((c) => '<article class="standard-card"><div class="standard-top"><span class="standard-tag ' + c.tone + '">' + esc(c.tag) + '</span><span class="standard-status">' + esc(c.status) + '</span></div><h3>' + esc(c.title) + '</h3><div class="std-code">' + esc(c.code) + '</div><p>' + esc(c.desc) + '</p>' + (c.url ? '<a class="standard-link" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.linkText || '查看官方来源') + ' →</a>' : '') + '</article>').join('');
    if (I18N) I18N.localizeRoot(grid);
  }

  function syncJurisdictionNote() {
    const note = $('#jurisdiction-note');
    if (!note) return;
    const foreign = currentJurisdiction() !== 'CN';
    note.hidden = !foreign;
    if (foreign && !note.textContent.trim()) note.textContent = JURISDICTION_NOTE_ZH;
  }

  function renderRecent() {
    const el = $('#recent-list');
    if (!el) return;
    if (!state.recent.length) {
      el.innerHTML = '<div class="recent-empty">' + esc(pickLang('还没有运行记录。运行一次示例后，摘要会出现在这里（仅保存在当前会话）。', 'No runs yet. Run an example and its summary will appear here (kept for this session only).', '実行履歴はまだありません。サンプルを実行すると、ここに概要が表示されます（このセッション内のみ保存）。')) + '</div>';
      return;
    }
    el.innerHTML = state.recent.map((r, i) => {
      const meta = r.type === 'tool' ? (TOOL_META[r.tool] || { label: r.title }) : null;
      const title = r.type === 'project' ? pickLang('项目环境合规梳理', 'Project environmental compliance review', 'プロジェクト環境コンプライアンス整理')
        : r.type === 'monitoring' ? pickLang('环境监测与碳核算评价', 'Environmental monitoring & carbon accounting assessment', '環境モニタリング・炭素会計評価')
        : uiT(meta ? meta.label : r.title);
      const action = r.type === 'tool' ? pickLang('打开工具', 'Open tool', 'ツールを開く') : pickLang('载入示例', 'Load example', '例を読み込む');
      return '<div class="recent-item"><span class="recent-dot' + (r.warn ? ' warn' : '') + '"></span><div class="recent-main"><b>' + esc(title) + '</b><small>' + esc(localizeReportText(uiT(r.subtitle || ''))) + ' · ' + esc(formatRecentTime(r.time)) + '</small></div><span class="recent-steps">' + esc(r.steps || '') + '</span><button class="text-btn" type="button" data-recent="' + i + '">' + esc(action) + ' →</button></div>';
    }).join('');
  }

  function formatRecentTime(ts) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString(currentLang() === 'zh' ? 'zh-CN' : currentLang() === 'ja' ? 'ja-JP' : 'en-US', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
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
      a.download = host._filename || pickLang('清源报告.txt', 'ClearSource-Report.txt', '清源レポート.txt');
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

  function projectExampleForCurrentJurisdiction() {
    const jur = currentJurisdiction();
    if (jur === 'CN') return PROJECT_EXAMPLE;
    const topics = (LAW_QUERY_BY_JUR[jur] || LAW_QUERY_BY_JUR.INT || []).slice(0, 2);
    const adapted = Object.assign({}, PROJECT_EXAMPLE, { 'p.law.queries': topics });
    delete adapted['p.law.sources'];
    return adapted;
  }

  function loadProjectExample() {
    applyProjectData(projectExampleForCurrentJurisdiction());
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
    const example = toolExample(tool.name);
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
      if (kind === 'project') { applyProjectData(projectExampleForCurrentJurisdiction()); await runProject(); }
      else if (kind === 'monitoring') { applyMonitoringData(MONITORING_EXAMPLE); await runMonitoring(); }
      return;
    }

    const shortcut = target.closest('[data-tool-shortcut]');
    if (shortcut) {
      const name = shortcut.dataset.toolShortcut;
      const tool = TOOL_BY_NAME.get(name);
      if (!tool) return;
      openTool(name, toolExample(name));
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
        applyProjectData(projectArgsToFormData(item.args));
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

  /* 把流水线参数中的碳核算 / 碳市场部分回填为表单字段值（p. 或 m. 前缀）。 */
  function carbonArgsToFormData(args, prefix, data) {
    const c = args.carbon || {};
    if (c.region) data[prefix + 'carbon.region'] = c.region;
    if (c.electricityKwh !== undefined) data[prefix + 'carbon.electricityKwh'] = c.electricityKwh;
    if (c.revenue !== undefined) data[prefix + 'carbon.revenue'] = c.revenue;
    if (Array.isArray(c.activities) && c.activities.length) data._rows.carbonActivities = c.activities;
    const m = args.carbonMarket || {};
    for (const key of CARBON_MARKET_KEYS) {
      if (m[key] === undefined) continue;
      data[prefix + 'carbonMarket.' + key] = key === 'hasDataQualityIssues' ? String(!!m[key]) : m[key];
    }
  }

  function projectArgsToFormData(args) {
    const a = args || {};
    const data = { _rows: {} };
    const p = a.project || {};
    if (p.category) data['project.category'] = p.category;
    if (p.constructionNature) data['project.constructionNature'] = p.constructionNature;
    if (p.isSensitiveArea !== undefined) data['project.isSensitiveArea'] = String(p.isSensitiveArea);
    if (a.permitLevel) data['p.permit.level'] = a.permitLevel;
    if (a.riskLevel) data['p.risk.level'] = a.riskLevel;
    const hw = a.hazardousWaste || {};
    if (hw.operator !== undefined) data['p.hazardousWaste.operator'] = String(!!hw.operator);
    if (Array.isArray(a.wasteQueries) && a.wasteQueries.length) data['p.hazardousWaste.queries'] = a.wasteQueries;
    if (Array.isArray(a.wasteCodes) && a.wasteCodes.length) data._rows.wasteCode = a.wasteCodes.map((c) => ({ code: typeof c === 'string' ? c : c.code }));
    carbonArgsToFormData(a, 'p.', data);
    const queries = Array.isArray(a.lawQueries) ? a.lawQueries : [];
    const jur = a.lawJurisdiction || 'CN';
    if (jur === 'CN') {
      const preset = queries.filter((q) => LAW_OPTIONS.some(([k]) => k === q));
      const custom = queries.filter((q) => !LAW_OPTIONS.some(([k]) => k === q));
      if (preset.length) data['p.law.queries'] = preset;
      if (custom.length) data['p.law.customQuery'] = custom[0];
      const src = a.lawSource || 'all';
      data['p.law.sources'] = src === 'all' ? ['code', 'carbon'] : [src];
    } else {
      const topics = (LAW_QUERY_BY_JUR[jur] || LAW_QUERY_BY_JUR.INT || []);
      const preset = queries.filter((q) => topics.includes(q));
      const custom = queries.filter((q) => !topics.includes(q));
      if (preset.length) data['p.law.queries'] = preset;
      if (custom.length) data['p.law.customQuery'] = custom[0];
    }
    return data;
  }

  function recentToMonitoringData(args) {
    const data = { _rows: {} };
    carbonArgsToFormData(args, 'm.', data);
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

  /* ------------------------------ locale & law-pack refresh ------------------------------ */

  function refreshLawSection() {
    const old = $('#project-law-section');
    if (!old || typeof projectLawSection !== 'function') return;
    try {
      const wrap = document.createElement('div');
      wrap.innerHTML = projectLawSection(currentJurisdiction());
      const next = wrap.firstElementChild;
      if (next) old.replaceWith(next);
    } catch (e) { /* 保留原表单，避免破坏用户输入 */ }
  }

  function rerenderLastResults() {
    if (state.last.project) {
      const panel = $('#project-result');
      if (panel) renderPipelineResult(panel, state.last.project.result, pipelineOpts('project', state.last.project.args, state.last.project.result));
    }
    if (state.last.monitoring) {
      const panel = $('#monitoring-result');
      if (panel) renderPipelineResult(panel, state.last.monitoring.result, pipelineOpts('monitoring', state.last.monitoring.args, state.last.monitoring.result));
    }
    if (state.last.tool) {
      const panel = $('#tool-result');
      const last = state.last.tool;
      if (panel) renderSingleToolResult(panel, last.tool, last.args, last.value, last.text, last.ms);
    }
  }

  function registerLocaleEvents() {
    if (!I18N) return;
    const langSel = $('#lang-select');
    if (langSel) langSel.addEventListener('change', () => I18N.applyLanguage(langSel.value));
    const jurSel = $('#jurisdiction-select');
    if (jurSel) jurSel.addEventListener('change', () => I18N.applyJurisdiction(jurSel.value, true));
    document.addEventListener('env:languagechange', () => {
      renderStandards();
      refreshLawSection();
      const form = $('#tool-form');
      const tool = TOOL_BY_NAME.get(state.tool);
      if (form && tool) {
        let args = null;
        try { args = gatherToolForm(form); } catch (e) { /* 允许重绘本工具 */ }
        renderToolForm(tool);
        if (args) { try { fillToolForm(tool, args); syncRows(form); } catch (e) { /* ignore */ } }
        syncLawToolForm(form);
      }
      rerenderLastResults();
      renderRecent();
    });
    document.addEventListener('env:jurisdictionchange', () => {
      renderStandards();
      refreshLawSection();
      syncJurisdictionNote();
      if (state.tool === 'env_law_search') {
        const form = $('#tool-form');
        const jSel = form && form.querySelector('[data-tool-field="jurisdiction"]');
        if (jSel) { jSel.value = currentJurisdiction(); syncLawToolForm(form); }
      }
      renderRecent();
    });
  }

  /* ------------------------------ init ------------------------------ */

  function init() {
    registerLocaleEvents();
    if (I18N) I18N.syncControls();
    if (I18N) I18N.startObserver();
    state.recent = loadRecent();
    const asOf = document.querySelector('[data-data-asof]');
    if (asOf && DATA.DATA_AS_OF) asOf.textContent = String(DATA.DATA_AS_OF).replace('-', '.');

    renderProjectForm();
    renderMonitoringForm();
    renderStandards();
    syncJurisdictionNote();
    showEmptyResult($('#project-result'), 'project');
    showEmptyResult($('#monitoring-result'), 'monitoring');
    renderRecent();

    const defaultTool = TOOL_BY_NAME.has('hazardous_waste_lookup') ? 'hazardous_waste_lookup' : core.tools[0].name;
    openTool(defaultTool, null);

    const hashView = (location.hash || '').replace('#', '');
    if (VIEWS.includes(hashView) && hashView !== 'overview') navigate(hashView);
    else navigate('overview');
    if (I18N) {
      document.documentElement.setAttribute('lang', I18N.lang === 'zh' ? 'zh-CN' : I18N.lang);
      I18N.localizeRoot(document.documentElement);
    }
  }

  function boot() {
    // 非中文界面：先按需载入界面词典 / 报告翻译器（首次打开非中文浏览器时），再初始化渲染。
    if (I18N && I18N.lang !== 'zh' && typeof I18N.ensureLanguagePack === 'function') {
      I18N.ensureLanguagePack(I18N.lang).then(init, init);
    } else {
      init();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
