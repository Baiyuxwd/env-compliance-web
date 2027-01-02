# 环境合规流水线插件——详细说明

## 1. 定位与设计

插件 `@local/env-pipeline-cn` 是一个**编排层 bundle**，只做三件事：

1. 通过 `ctx.tools.get(name, agent)` 解析当前会话可见的工具定义；
2. 通过 `ctx.tools.execute({ calls, signal, agent? })` 逐项调用并收集 `{ text, value }` 或错误；
3. 汇总每个步骤的状态、计数、缺失工具与提示，渲染为有界 Markdown 文本。

不复制环境算法，不直接 import 其他插件内部模块，不写 profile 配置文件。工具注册使用 `ctx.effect`，卸载时自动清理。所有步骤在同一次调用中顺序执行；不声明工具步骤（toolStep），避免嵌套工具校验问题。

## 2. 工具：`env_pipeline_status`

参数：无。

返回：

- `ok`：两条流水线所需工具是否全部注册；
- `workflows[]`：`id`、`name`、`tool`、`ready`、`required`、`missing`；
- `registeredEnvTools`：当前作用域内名称匹配环境类前缀（`carbon_`、`eia_`、`permit_`、`air_quality_`、`surface_water_`、`wastewater_`、`noise_`、`indoor_air_`、`groundwater_`、`hazardous_waste_`、`solid_waste_`、`emergency_response_`、`env_law_`、`climate_`、`esg_`、`lca_`）的工具；排除本插件的 `env_pipeline_*`；
- `totalEnvTools`。

无副作用，不执行任何评价。

## 3. 工具：`env_project_pipeline`

### 步骤顺序

| 顺序 | 步骤 id | 工具 | 执行条件 |
| --- | --- | --- | --- |
| 1 | `eia` | `eia_checklist` | 总是执行 |
| 2 | `permit` | `permit_checklist` | 提供 `permitLevel`；否则 `skipped` |
| 3 | `hazard-code-N` / `hazard-query-N` | `hazardous_waste_lookup` | 按 `wasteCodes`、`wasteQueries` 逐项执行 |
| 4 | `solid-waste` | `solid_waste_checklist` | 有显式 `hazardousWaste` 标志，或危废查询匹配到条目；否则 `skipped` |
| 5 | `emergency` | `emergency_response_checklist` | 总是执行，`riskLevel` 默认“一般” |
| 6 | `carbon-account` | `carbon_account` | 提供 `carbon` 且至少含 `electricityKwh` 或非空 `activities` |
| 7 | `carbon-market` | `carbon_market_compliance` | 提供 `carbonMarket` 任一字段；`verifiedEmissions` 与 `allowance` 必须同时提供或同时省略，否则本步 `failed` |
| 8 | `law-N` | `env_law_search` | 按 `lawQueries` 逐项执行；每步传入 `source = lawSource ?? 'all'` 与 `jurisdiction = lawJurisdiction ?? 'CN'` |

### 输入字段

- `project`：`category` ∈ 报告书/报告表/登记表/不纳入；`constructionNature` ∈ 新建/改建/扩建/技术改造；`isSensitiveArea` boolean。
- `permitLevel`：重点管理/简化管理/排污登记。
- `hazardousWaste`：`generator`、`operator` boolean。显式 `generator` 优先；未提供时，危废查询命中至少一条将自动置 `true`，但未命中不会置 `false`。
- `wasteCodes[]`、`wasteQueries[]`：每次调用一次 `hazardous_waste_lookup`；查询附带 `total` 用于推断。
- `riskLevel`：一般/较大/重大。
- `carbon`：`region`、`electricityKwh`、`revenue`、`activities[]`。`activities[]` 每项至少 `scope` 与 `amount`；`unit`、`name`、`factor`、`factorUnit`、`factorSource` 可选。
- `carbonMarket`：`verifiedEmissions`、`allowance`、`marketPrice`、`hasDataQualityIssues`。
- `lawQueries[]`：每个关键词一次 `env_law_search`。
- `lawJurisdiction`：`CN`（默认，中国大陆）/ `US` / `EU` / `GB` / `JP` / `CA` / `AU` / `INT`；指定法域法规包，只影响法规检索步骤。
- `lawSource`：`all`（默认，当前法域法规包全部最新要点；CN 下为生态环境法典 + 碳排放权交易管理暂行条例）/ `code`（仅 CN 生态环境法典）/ `carbon`（仅 CN 碳排放权交易管理暂行条例）；非 CN 法域下流水线会自动固定传 `all`。

## 4. 工具：`env_monitoring_pipeline`

### 步骤顺序

| 顺序 | 步骤 id | 工具 | 说明 |
| --- | --- | --- | --- |
| 1 | `carbon-account` | `carbon_account` | 同项目流水线的碳核算触发条件 |
| 2 | `carbon-market` | `carbon_market_compliance` | 同项目流水线的半套参数失败规则 |
| 3 | `wastewater-N` | `wastewater_discharge_check` | `wastewater[]` 逐项，`grade` 默认一级 |
| 4 | `noise-N` | `noise_emission_check` | `noise[]` 逐项，`areaClass` 默认 1，`period` 默认 day |
| 5 | `air-explicit-N` | `air_quality_check` | 显式 `air[]` 逐项 |
| 6 | `aqi` | `air_quality_index` | 提供 `aqi` 对象且六项浓度齐全；否则 `failed` |
| 7 | `air-derived-<key>` | `air_quality_check` | AQI 成功且未提供 `air[]` 时自动派生六项 |
| 8 | `surface-water-N` | `surface_water_quality_check` | `surfaceWater[]` 逐项，`standardClass` 默认 III |
| 9 | `groundwater-N` | `groundwater_quality_check` | `groundwater[]` 逐项，`targetClass` 可选 |
| 10 | `indoor` | `indoor_air_check` | `indoor` 对象非空时调用一次，`season` 默认夏季 |
| 11 | `hazard-code-N` / `hazard-query-N` | `hazardous_waste_lookup` | 按 `wasteCodes`、`wasteQueries` 逐项 |

未提供任何可执行输入时抛出明确错误：`未提供任何可执行的监测、碳核算或危废输入...`。

### AQI 派生规则

- `aqi.mode` 默认 `日报`。
- 日报：`SO2`、`NO2`、`CO`、`PM10`、`PM2.5` 以 `24小时`、`O3` 以 `8小时` 调用 `air_quality_check`（标准二级、过渡阶段），对应 `air_quality_index` 日报取值口径。
- 实时报：六项均以 `1小时` 调用；但 `air_quality_check` 不提供 PM10/PM2.5 的 1 小时限值，故 `air-derived-pm10`、`air-derived-pm25` 标记 `skipped` 并说明需补充 24 小时均值。其余四项正常派生。
- 显式 `air[]` 优先：不自动派生，仅说明已抑制派生。
- AQI 六项输入缺任一项：`aqi` 步骤 `failed`，错误列出缺失项，不派生。
- AQI 步骤成功后，若 `value.primaryPollutants` 非空，会在 `notes` 中提示首要污染物、AQI 值与级别。

## 5. 失败语义与结果结构

- **每步状态**：`ok` / `failed` / `skipped` / `unavailable`。
- 工具返回 `isError:true`、抛出异常、未返回结果 → `failed`，记录错误文本，继续后续步骤。
- 注册表无该工具 → `unavailable`，`missingTools` 去重列出，继续后续步骤。
- 输入不满足前提（如缺 `permitLevel`）→ `skipped`，记录原因。
- 当前 `exec.signal` 中止时停止并抛出异常；不再启动后续步骤。
- `ok`：无 `failed` 且无 `unavailable`；`skipped` 不影响整体成功。
- 结果：`{ ok, workflow, workflowName, counts:{total,ok,failed,skipped,unavailable}, missingTools, steps[], notes[], disclaimer }`。
- 每个成功步骤保留 `args`、`text`、`value`；渲染给模型的文本按步骤截断并设有总预算，完整 `value` 仍在工具结果中。

## 6. 测试

`tests/smoke.mjs` 构造内存注册表，加载已安装 `env-compliance-cn/tools.js` 的 15 个工具定义，模拟 DSH 的工具调用信封；覆盖就绪状态、两条正常链路、危废匹配推断、显式标志优先、半套碳市场参数、AQI 日报/实时报/显式空气/缺项、上游失败继续、工具缺失、空输入与渲染上限等 46 项检查。

```bash
ELECTRON_RUN_AS_NODE=1 "/d/deep seek/DeepSeek Harness.exe" env-pipeline-cn/tests/smoke.mjs
```

## 7. 边界

- 流水线只汇总各工具输出，不替代法定程序与专业判断；法规、标准、名录和因子可能更新。
- 当前步骤清单以本机已安装工具名为准；若其他环境插件注册了不同工具名，不会自动发现为新步骤，需要扩展 `pipeline.js` 中的步骤定义。
- 不自动跨介质补数据、不推断未提供的监测结果、不把危废库未命中当作“不属于危险废物”。
