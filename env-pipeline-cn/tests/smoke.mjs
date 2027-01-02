import assert from 'node:assert/strict';
import { buildPipelineTools } from '../pipeline.js';
import { tools as envTools } from '../../env-compliance-cn/tools.js';

function makeContext() {
  const map = new Map(envTools.map((tool) => [tool.name, tool]));
  const calls = [];
  return {
    map,
    calls,
    tools: {
      get(name) {
        return map.get(name);
      },
      getAll() {
        return [...map.values()];
      },
      async execute(input) {
        const results = [];
        for (const block of input.calls) {
          const definition = map.get(block.name);
          const args = block.arguments ? JSON.parse(block.arguments) : {};
          calls.push({ name: block.name, args });
          if (!definition) {
            results.push({
              callId: block.id,
              result: { isError: true, content: [{ type: 'text', text: `工具 ${block.name} 不存在` }] },
            });
            continue;
          }
          try {
            const value = await definition.execute(args, { signal: input.signal });
            const content = definition.output.render(args, value);
            results.push({ callId: block.id, result: { isError: false, value, content } });
          } catch (error) {
            results.push({
              callId: block.id,
              result: { isError: true, content: [{ type: 'text', text: `输入有误：${error.message}` }] },
            });
          }
        }
        return { results, additionalContexts: [], concluded: false };
      },
    },
  };
}

function makeExec(signal = new AbortController().signal) {
  return { signal, callId: 'pipeline-test' };
}

function toolByName(tools, name) {
  const tool = tools.find((item) => item.name === name);
  assert.ok(tool, `missing pipeline tool ${name}`);
  return tool;
}

let passed = 0;
function ok(name, condition) {
  assert.ok(condition, name);
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

const projectArgs = {
  project: { category: '报告表', constructionNature: '新建', isSensitiveArea: false },
  permitLevel: '简化管理',
  wasteCodes: ['900-214-08'],
  riskLevel: '较大',
  carbon: { electricityKwh: 10000 },
  carbonMarket: { verifiedEmissions: 1000, allowance: 800, marketPrice: 100 },
  lawQueries: ['未批先建 罚款'],
  lawSource: 'carbon',
};

/* 1. 状态：15 个环境工具均在，两条流水线就绪 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const statusTool = toolByName(tools, 'env_pipeline_status');
  const result = await statusTool.execute({}, makeExec());
  ok('status ready', result.ok === true);
  ok('status sees two workflows', result.workflows.length === 2);
  ok('status sees 15 env tools', result.registeredEnvTools.length === 15);
  ok('status excludes pipeline tools', !result.registeredEnvTools.some((n) => n.startsWith('env_pipeline_')));
  const rendered = statusTool.output.render({}, result)[0].text;
  ok('status render mentions ready', rendered.includes('总体：就绪') && rendered.includes('项目环境合规流水线'));
}

/* 2. 项目流水线正常路径 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const projectTool = toolByName(tools, 'env_project_pipeline');
  const result = await projectTool.execute(projectArgs, makeExec());
  ok('project pipeline ok', result.ok === true);
  ok('project has 8 steps', result.steps.length === 8 && result.counts.ok === 8);
  ok('project step tools in order', result.steps.map((s) => s.tool).join(',') === 'eia_checklist,permit_checklist,hazardous_waste_lookup,solid_waste_checklist,emergency_response_checklist,carbon_account,carbon_market_compliance,env_law_search');
  const solidCall = ctx.calls.find((c) => c.name === 'solid_waste_checklist');
  ok('hazard match derives generator=true', solidCall?.args.isHazardousWasteGenerator === true);
  const lawCall = ctx.calls.find((c) => c.name === 'env_law_search');
  ok('explicit lawSource reaches env_law_search', lawCall?.args.source === 'carbon');
  ok('project render has summary and section', projectTool.output.render(projectArgs, result)[0].text.includes('【项目环境合规流水线】'));
}

/* 3. 危废查询无匹配时不擅自推断为 false；固废清单跳过 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const projectTool = toolByName(tools, 'env_project_pipeline');
  const result = await projectTool.execute({ project: {}, wasteQueries: ['不存在的废物xyz'], lawQueries: [] }, makeExec());
  const solid = result.steps.find((s) => s.id === 'solid-waste');
  ok('no hazard match -> solid skipped', solid?.status === 'skipped');
  ok('no hazard match note present', result.notes.some((n) => n.includes('检索不到不等于不产生危险废物')));
  ok('no hazard match -> no solid tool call', !ctx.calls.some((c) => c.name === 'solid_waste_checklist'));
  ok('project without permit skips permit step', result.steps.find((s) => s.id === 'permit')?.status === 'skipped');
}

/* 4. 显式 generator=false 优先于查询匹配 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const projectTool = toolByName(tools, 'env_project_pipeline');
  await projectTool.execute({
    project: {},
    wasteCodes: ['900-214-08'],
    hazardousWaste: { generator: false, operator: true },
  }, makeExec());
  const solidCall = ctx.calls.find((c) => c.name === 'solid_waste_checklist');
  ok('explicit generator=false is respected', solidCall?.args.isHazardousWasteGenerator === false);
  ok('explicit operator is passed through', solidCall?.args.isHazardousWasteOperator === true);
}

/* 5. 碳市场半套参数 → 该步失败，但不阻断后续法规检索 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const projectTool = toolByName(tools, 'env_project_pipeline');
  const result = await projectTool.execute({ project: {}, carbonMarket: { verifiedEmissions: 1000 }, lawQueries: ['配额清缴'] }, makeExec());
  const market = result.steps.find((s) => s.id === 'carbon-market');
  ok('carbon market half input fails fast', market?.status === 'failed' && market.error.includes('必须同时提供'));
  ok('pipeline continues after failed step', result.steps.find((s) => s.tool === 'env_law_search')?.status === 'ok');
  ok('lawSource defaults to all when omitted', ctx.calls.find((c) => c.name === 'env_law_search')?.args.source === 'all');
  ok('pipeline overall partial', result.ok === false && result.counts.failed === 1);
}

/* 6. 监测流水线正常路径 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  const args = {
    carbon: { electricityKwh: 10000 },
    wastewater: [{ pollutant: 'COD', value: 80, grade: '一级' }, { pollutant: '氨氮', value: 6 }],
    noise: [{ value: 55, areaClass: '2', period: 'day' }],
    aqi: { mode: '日报', so2: 20, no2: 30, co: 1, o3: 120, pm10: 70, pm25: 40 },
    surfaceWater: [{ indicator: 'COD', value: 18, standardClass: 'III' }],
    groundwater: [{ indicator: 'pH', value: 7.3, targetClass: 'III' }],
    indoor: { season: '夏季', formaldehyde: 0.05 },
    wasteQueries: ['废机油'],
  };
  const result = await monitoringTool.execute(args, makeExec());
  ok('monitoring pipeline ok', result.ok === true);
  ok('monitoring step count 15', result.steps.length === 15 && result.counts.ok === 15);
  const derived = result.steps.filter((s) => s.id.startsWith('air-derived-'));
  ok('AQI fan-out derives 6 air checks', derived.length === 6 && derived.every((s) => s.status === 'ok'));
  const so2Call = ctx.calls.find((c) => c.name === 'air_quality_check' && c.args.pollutant === 'SO2');
  const o3Call = ctx.calls.find((c) => c.name === 'air_quality_check' && c.args.pollutant === 'O3');
  ok('daily SO2 derived as 24h', so2Call?.args.averagingPeriod === '24小时');
  ok('daily O3 derived as 8h', o3Call?.args.averagingPeriod === '8小时');
  ok('AQI primary pollutant in notes', result.notes.some((n) => n.includes('首要污染物')));
  const render = monitoringTool.output.render(args, result)[0].text;
  ok('monitoring render contains report', render.includes('【环境监测与碳核算流水线】') && render.includes('AQI'));
}

/* 7. 实时报：PM10/PM2.5 无法用1小时限值，跳过并说明 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  const result = await monitoringTool.execute({
    aqi: { mode: '实时报', so2: 20, no2: 30, co: 1, o3: 120, pm10: 70, pm25: 40 },
  }, makeExec());
  const derived = result.steps.filter((s) => s.id.startsWith('air-derived-'));
  ok('realtime derives 6 decisions', derived.length === 6);
  ok('realtime skips PM10/PM2.5', derived.filter((s) => s.status === 'skipped').length === 2 && derived.find((s) => s.id === 'air-derived-pm25')?.status === 'skipped');
  ok('realtime other pollutants ok', derived.filter((s) => s.status === 'ok').length === 4);
  ok('realtime pipeline still ok', result.ok === true);
}

/* 8. 显式 air 优先，AQI 不再派生 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  const result = await monitoringTool.execute({
    aqi: { mode: '日报', so2: 20, no2: 30, co: 1, o3: 120, pm10: 70, pm25: 40 },
    air: [{ pollutant: 'SO2', value: 20, averagingPeriod: '24小时' }],
  }, makeExec());
  ok('explicit air suppresses AQI derivation', result.steps.length === 2 && result.steps.filter((s) => s.id.startsWith('air-derived-')).length === 0);
  ok('explicit air note present', result.notes.some((n) => n.includes('未从 AQI 输入自动派生')));
}

/* 9. AQI 缺项 → 失败且不派生 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  const result = await monitoringTool.execute({
    aqi: { mode: '日报', so2: 20, no2: 30, co: 1, o3: 120, pm10: 70 },
  }, makeExec());
  ok('AQI missing item fails', result.steps.length === 1 && result.steps[0].status === 'failed' && result.steps[0].error.includes('缺少：pm25'));
  ok('AQI missing item no derivation', result.ok === false);
}

/* 10. 上游失败不阻断后续步骤 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  const result = await monitoringTool.execute({
    surfaceWater: [{ indicator: 'BOD5', value: 5 }],
    noise: [{ value: 55 }],
  }, makeExec());
  const water = result.steps.find((s) => s.id === 'surface-water-1');
  const noise = result.steps.find((s) => s.id === 'noise-1');
  ok('invalid surface water step fails', water?.status === 'failed');
  ok('earlier noise step still ok and pipeline continues', noise?.status === 'ok' && result.steps.length === 2);
  ok('failure leaves pipeline partial', result.ok === false && result.counts.failed === 1 && result.counts.ok === 1);
}

/* 11. 缺失工具：明确报告且不阻断 */
{
  const ctx = makeContext();
  ctx.map.delete('wastewater_discharge_check');
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  const result = await monitoringTool.execute({
    wastewater: [{ pollutant: 'COD', value: 80 }],
    noise: [{ value: 55 }],
  }, makeExec());
  ok('missing tool marked unavailable', result.steps[0].status === 'unavailable' && result.steps[0].tool === 'wastewater_discharge_check');
  ok('missing tool listed', result.missingTools.includes('wastewater_discharge_check'));
  ok('missing tool does not block later step', result.steps[1].status === 'ok' && result.ok === false);
  const status = await toolByName(tools, 'env_pipeline_status').execute({}, makeExec());
  ok('status reports missing tool', status.ok === false && status.workflows.find((w) => w.id === 'monitoring').missing.includes('wastewater_discharge_check'));
}

/* 12. 空监测输入 → 明确报错 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const monitoringTool = toolByName(tools, 'env_monitoring_pipeline');
  await assert.rejects(() => monitoringTool.execute({}, makeExec()), /未提供任何可执行/);
  passed += 1;
  console.log(`ok ${passed} - empty monitoring input rejected`);
}

/* 13. 完全没有环境插件时的状态 */
{
  const ctx = makeContext();
  ctx.map.clear();
  const tools = buildPipelineTools(ctx);
  const status = await toolByName(tools, 'env_pipeline_status').execute({}, makeExec());
  ok('empty status not ready', status.ok === false && status.totalEnvTools === 0);
  ok('empty status lists missing tools', status.workflows[0].missing.includes('eia_checklist') && status.workflows[1].missing.includes('air_quality_index'));
}

/* 14. 渲染输出有总长度上限并按步骤标记 */
{
  const ctx = makeContext();
  const tools = buildPipelineTools(ctx);
  const projectTool = toolByName(tools, 'env_project_pipeline');
  const result = await projectTool.execute({
    ...projectArgs,
    lawQueries: Array.from({ length: 12 }, (_, i) => `法规检索-${i + 1}`),
  }, makeExec());
  const text = projectTool.output.render({}, result)[0].text;
  ok('render is bounded', text.length <= 30000);
  ok('render marks every step', result.steps.every((s) => text.includes(`${s.index}. ${s.label}`)));
}

console.log(`\n${passed} checks passed`);
