import assert from 'node:assert/strict';
import { tools } from '../tools.js';

const byName = Object.fromEntries(tools.map((t) => [t.name, t]));
const call = async (name, args) => {
  const tool = byName[name];
  assert.ok(tool, `missing tool ${name}`);
  const value = await tool.execute(args);
  const rendered = tool.output.render(args, value);
  assert.ok(Array.isArray(rendered) && rendered.length > 0 && typeof rendered[0].text === 'string');
  assert.ok(rendered[0].text.length > 0);
  return { value, text: rendered[0].text };
};
let passed = 0;
const check = async (name, args, fn) => {
  const r = await call(name, args);
  if (fn) fn(r.value, r.text);
  passed += 1;
  console.log(`PASS ${name} -> ${r.text.split('\n')[0].slice(0, 80)}`);
};

await check('carbon_account', {
  region: '全国', electricityKwh: 10000, revenue: 500,
  activities: [{ name: '天然气燃烧', scope: 'scope1', amount: 1000, unit: 'm³', factor: 2.16, factorUnit: 'kgCO2e/m³' }],
}, (v) => {
  assert.equal(v.totalTCO2e, 7.466); // 2.16 + 5.306
  assert.equal(v.byScope.scope1, 2.16);
  assert.equal(v.byScope.scope2, 5.306);
  assert.equal(v.intensity.value, 0.0149);
});

await check('carbon_account', {
  region: '华东',
  activities: [{ name: '外购电力', scope: 2, amount: 100, unit: 'MWh', factor: 0.55, factorUnit: 'tCO2/MWh' }],
}, (v) => assert.equal(v.totalTCO2e, 55));

await check('carbon_market_compliance', { verifiedEmissions: 120000, allowance: 100000, marketPrice: 100, hasDataQualityIssues: false }, (v) => {
  assert.equal(v.gapTCO2e, 20000);
  assert.equal(v.status, '存在履约缺口');
  assert.equal(v.risks[0].estimatedAdditionalPenaltyYuan.lower, 10000000);
  assert.equal(v.risks[0].estimatedAdditionalPenaltyYuan.upper, 20000000);
});

await check('carbon_market_compliance', { verifiedEmissions: 90000, allowance: 100000 }, (v) => assert.equal(v.status, '配额有结余'));

await check('carbon_market_compliance', {}, (v) => assert.equal(v.obligations.length, 7));

await check('eia_checklist', { projectCategory: '报告书', constructionNature: '扩建', isSensitiveArea: true }, (v) => {
  assert.ok(v.steps.length >= 9);
  const expected = Date.now() >= Date.parse('2027-01-01T00:00:00+08:00') ? '2027年版' : '2021年版';
  assert.ok(v.catalog.name.includes(expected));
});

await check('permit_checklist', { level: '重点管理' }, (v) => assert.ok(v.tasks.some((t) => t.id === 'auto-monitor')));

await check('solid_waste_checklist', { isHazardousWasteGenerator: true }, (v) => assert.ok(v.tasks.length >= 6));

await check('emergency_response_checklist', { riskLevel: '重大' }, (v) => assert.equal(v.tasks.length, 7));

await check('air_quality_check', { pollutant: 'PM2.5', value: 80, standard: '二级', averagingPeriod: '24小时' }, (v) => {
  assert.equal(v.standard, 'GB 3095-2026《环境空气质量标准》');
  assert.equal(v.phase, '过渡阶段');
  assert.equal(v.limitValue, 60);
  assert.equal(v.exceeded, true);
});

await check('air_quality_check', { pollutant: 'CO', value: 3, standard: '一级', averagingPeriod: '24小时' }, (v) => assert.equal(v.exceeded, false));

await check('air_quality_check', { pollutant: 'PM2.5', value: 50, standard: '二级', averagingPeriod: '24小时', phase: '全面实施' }, (v) => {
  assert.equal(v.limitValue, 50);
  assert.equal(v.exceeded, false);
});

await check('air_quality_check', { pollutant: 'NO2', value: 35, standard: '一级', averagingPeriod: '年均', phase: '全面实施' }, (v) => {
  assert.equal(v.limitValue, 30);
  assert.equal(v.exceeded, true);
});

await check('surface_water_quality_check', { indicator: 'COD', value: 18, standardClass: 'III' }, (v) => {
  assert.equal(v.limit, 20);
  assert.equal(v.exceeded, false);
  assert.equal(v.inferredQualityClass, 'III');
});

await check('surface_water_quality_check', { indicator: 'pH', value: 8.2, standardClass: 'III' }, (v) => assert.equal(v.exceeded, false));

await check('surface_water_quality_check', { indicator: '溶解氧', value: 4, standardClass: 'III' }, (v) => {
  assert.equal(v.exceeded, true);
  assert.equal(v.inferredQualityClass, 'IV');
});

await check('surface_water_quality_check', { indicator: '氨氮', value: 2.5, standardClass: 'V' }, (v) => assert.equal(v.inferredQualityClass, '劣V类'));

await check('wastewater_discharge_check', { pollutant: 'COD', value: 120, grade: '一级' }, (v) => {
  assert.equal(v.exceeded, true);
  assert.equal(v.exceedancePercent, 20);
});

await check('wastewater_discharge_check', { pollutant: '氨氮', value: 30, grade: '三级' }, (v) => {
  assert.equal(v.applicable, false);
  assert.equal(v.limitValue, null);
});

await check('wastewater_discharge_check', { pollutant: 'pH', value: 6.5, grade: '一级' }, (v) => assert.equal(v.exceeded, false));

await check('noise_emission_check', { areaClass: '2', period: 'night', value: 55 }, (v) => {
  assert.equal(v.limitValue, 50);
  assert.equal(v.excessDb, 5);
  assert.equal(v.exceeded, true);
});

await check('env_law_search', { query: '未批先建 罚款', limit: 3 }, (v) => {
  assert.ok(v.results.length > 0 && v.results.length <= 3);
  assert.equal(v.results[0].id, 'code-1095');
});

await check('env_law_search', { query: '危险废物 转移联单', source: 'code', limit: 5 }, (v) => assert.ok(v.results.length > 0));

await check('env_law_search', { query: '配额清缴', source: 'carbon', limit: 5 }, (v) => assert.ok(v.results.length > 0));

// HJ 633-2026 AQI
await check('air_quality_index', { so2: 10, no2: 20, co: 0.5, o3: 80, pm10: 30, pm25: 35 }, (v) => {
  assert.equal(v.mode, '日报');
  assert.equal(v.aqi, 50);
  assert.equal(v.level, '一级');
  assert.equal(v.category, '优');
  assert.deepEqual(v.primaryPollutants, []);
});

await check('air_quality_index', { so2: 10, no2: 20, co: 0.5, o3: 80, pm10: 30, pm25: 36 }, (v) => {
  assert.equal(v.aqi, 52);
  assert.equal(v.level, '二级');
  assert.equal(v.category, '良');
  assert.deepEqual(v.primaryPollutants, ['PM2.5']);
});

await check('air_quality_index', { mode: '实时报', so2: 900, no2: 20, co: 0.5, o3: 160, pm10: 30, pm25: 35 }, (v) => {
  assert.equal(v.items.find((x) => x.pollutant === 'SO2').iaqi, 200);
  assert.equal(v.items.find((x) => x.pollutant === 'O3').iaqi, 50);
});

// GB/T 18883-2022 indoor air
await check('indoor_air_check', { season: '夏季', temperature: 26, humidity: 50, windSpeed: 0.2, freshAir: 30, formaldehyde: 0.08, tvoc: 0.6, radon: 300 }, (v) => {
  assert.equal(v.assessedCount, 7);
  assert.equal(v.compliant, true);
  assert.equal(v.overall, '所填指标均符合');
});

await check('indoor_air_check', { season: '冬季', temperature: 26, humidity: 70, windSpeed: 0.25, formaldehyde: 0.10, tvoc: 0.9, radon: 350 }, (v) => {
  assert.equal(v.compliant, false);
  assert.equal(v.nonCompliant.length, 6);
  assert.ok(v.nonCompliant.includes('甲醛(HCHO)'));
});

await check('indoor_air_check', { season: '夏季', temperature: 22, humidity: 80, windSpeed: 0.3 }, (v) => {
  assert.equal(v.compliant, true);
});

// GB/T 14848-2017 groundwater
await check('groundwater_quality_check', { indicator: '总硬度', value: 200 }, (v) => {
  assert.equal(v.qualityClass, 'II');
});

await check('groundwater_quality_check', { indicator: '硝酸盐', value: 25, targetClass: 'III' }, (v) => {
  assert.equal(v.qualityClass, 'IV');
  assert.equal(v.meetsTarget, false);
});

await check('groundwater_quality_check', { indicator: 'pH', value: 8.6 }, (v) => {
  assert.equal(v.qualityClass, 'IV');
});

await check('groundwater_quality_check', { indicator: '总大肠菌群', value: 101 }, (v) => {
  assert.equal(v.qualityClass, 'V');
});

// 国家危险废物名录（2025年版）摘录
await check('hazardous_waste_lookup', { code: '900-214-08' }, (v) => {
  assert.equal(v.total, 1);
  assert.equal(v.matchedBy, 'code');
  assert.ok(v.matches[0].description.includes('废发动机油'));
});

await check('hazardous_waste_lookup', { query: '废机油' }, (v) => {
  assert.ok(v.total >= 1);
  assert.ok(v.matches.some((m) => m.code === '900-214-08'));
});

await check('hazardous_waste_lookup', { query: '不存在的关键词xyz' }, (v) => {
  assert.equal(v.total, 0);
  assert.ok(v.note.includes('不等于'));
});

// Error handling paths
const expectError = async (name, args, pattern) => {
  const tool = byName[name];
  await assert.rejects(() => tool.execute(args), pattern);
  passed += 1;
  console.log(`PASS ${name} rejects invalid input`);
};
await expectError('carbon_account', {}, /至少提供/);
await expectError('carbon_account', { activities: [{ scope: 'scope1', amount: 10 }] }, /必须提供排放因子/);
await expectError('air_quality_check', { pollutant: 'CO', value: 3, averagingPeriod: '年均' }, /支持的平均时段/);
await expectError('permit_checklist', { level: '未知' }, /level/);
await expectError('env_law_search', { query: '环评', limit: 99 }, /limit/);
await expectError('noise_emission_check', { areaClass: '9', value: 50 }, /areaClass/);
await expectError('air_quality_check', { pollutant: 'TSP', value: 50 }, /pollutant/);
await expectError('air_quality_check', { pollutant: 'PM2.5', value: 50, phase: '未来阶段' }, /phase/);
await expectError('air_quality_index', { so2: 10, no2: 20, co: 0.5, o3: 80, pm10: 30 }, /缺少/);
await expectError('indoor_air_check', { season: '春季', temperature: 20 }, /season/);
await expectError('groundwater_quality_check', { indicator: '不存在指标', value: 1 }, /indicator/);
await expectError('hazardous_waste_lookup', {}, /至少一个/);

// Boundary equality: value == limit is compliant (no exceedance, zero margin).
await check('air_quality_check', { pollutant: 'PM2.5', value: 60, standard: '二级', averagingPeriod: '24小时' }, (v) => {
  assert.equal(v.limitValue, 60);
  assert.equal(v.exceeded, false);
  assert.equal(v.margin, 0);
});
await check('wastewater_discharge_check', { pollutant: 'COD', value: 100, grade: '一级' }, (v) => {
  assert.equal(v.exceeded, false);
  assert.equal(v.exceedancePercent, 0);
});
await check('noise_emission_check', { areaClass: '2', period: 'night', value: 50 }, (v) => {
  assert.equal(v.exceeded, false);
  assert.equal(v.excessDb, 0);
});

// Numeric hardening: huge finite values must be rejected instead of overflowing into Infinity.
await expectError('indoor_air_check', { temperature: 1e308 }, /可计算范围/);
await expectError('indoor_air_check', { temperature: '1e308' }, /可计算范围/);
await expectError('indoor_air_check', { formaldehyde: Number.MAX_VALUE }, /可计算范围/);
await expectError('carbon_account', { electricityKwh: 1e308 }, /可计算范围/);
await expectError('carbon_account', { activities: [{ scope: 'scope1', amount: 1e308, factor: 2 }] }, /可计算范围/);
await expectError('carbon_account', { electricityKwh: 1000, revenue: 1e-310 }, /排放强度|过小/);
await expectError('air_quality_check', { pollutant: 'PM2.5', value: '0x10', standard: '二级', averagingPeriod: '24小时' }, /有限数字/);
await expectError('air_quality_check', { pollutant: 'PM2.5', value: '', standard: '二级', averagingPeriod: '24小时' }, /有限数字/);
await expectError('air_quality_index', { so2: 'Infinity', no2: 20, co: 0.5, o3: 80, pm10: 30, pm25: 35 }, /有限数字/);

// Type hardening: object / boolean sneaking into string and integer fields.
await expectError('env_law_search', { query: {} }, /必须为字符串/);
await expectError('env_law_search', { query: 123 }, /必须为字符串/);
await expectError('env_law_search', { query: '环评', limit: true }, /limit/);
await expectError('hazardous_waste_lookup', { query: {} }, /必须为字符串/);
await expectError('hazardous_waste_lookup', { code: 90021408 }, /必须为字符串/);
await check('env_law_search', { query: '未批先建', limit: '2' }, (v) => assert.ok(v.results.length <= 2));

// Check tool metadata
for (const tool of tools) {
  assert.equal(tool.host, 'independent');
  assert.equal(tool.parameters.type, 'object');
  assert.equal(typeof tool.description, 'string');
  assert.ok(tool.description.length > 20);
  assert.equal(tool.output.schema.type, 'object');
  assert.equal(typeof tool.output.render, 'function');
}
passed += 1;
console.log(`\nAll smoke checks passed (${passed}).`);
