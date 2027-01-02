# 环境合规流水线插件（@local/env-pipeline-cn）

把**已经安装并注册**的环境插件工具按固定顺序串成可追溯的流水线，适用于 DeepSeek Harness（DSH）。

它不复制任何环境计算逻辑，也不合并插件目录：每一步都通过 DSH 工具注册表 `ctx.tools.get / ctx.tools.execute` 调用当前作用域内可见的工具。某一步失败、跳过或工具缺失会记录在结果中，后续步骤继续执行。当前 15 个环境工具由本机已安装的 `@local/env-compliance-cn` 提供，后续安装新的环境插件时无需改动本插件即可生效（前提是注册了流水线使用的工具名）。

## 提供的工具

| 工具 | 用途 |
| --- | --- |
| `env_pipeline_status` | 就绪诊断：列出已注册环境类工具，检查两条流水线所需工具是否齐全、缺失哪些 |
| `env_project_pipeline` | 项目环境合规：环评 → 排污许可 → 危废查询 → 固废/危废 → 应急 → 碳核算 → 碳市场 → 法规检索（可选按 `lawJurisdiction` 指定法域、按 `lawSource` 限定 CN 法律来源，默认 CN + 最新环境法规 `all`） |
| `env_monitoring_pipeline` | 监测与碳核算：碳 → 污水 → 噪声 → AQI（可派生空气达标）→ 地表水 → 地下水 → 室内空气 → 危废查询 |

## 快速使用

直接用自然语言让 Agent 调用，例如：

> 用环境项目合规流水线帮我梳理：新建报告表项目，不涉及敏感区，排污许可简化管理，有废机油和废铅蓄电池，做 10000 kWh 外购电核算，想了解未批先建和配额清缴的法规要点。

> 用监测流水线评价这组数据：COD 80 mg/L（一级）、氨氮 6 mg/L、夜间厂界噪声 52 dB(A)（2类区）、AQI 六项为 SO2 20、NO2 30、CO 1、O3 120、PM10 70、PM2.5 40，室内甲醛 0.05 mg/m³（夏季），另查一下废活性炭。

Agent 会映射为 `env_project_pipeline` / `env_monitoring_pipeline` 的结构化参数；先调用 `env_pipeline_status` 可确认哪些步骤就绪。

## 安装与管理

- 本机已安装：`plugin_manager` 的 `install_bundle` 指向工作区 `env-pipeline-cn` 目录，随后对 `@local/env-pipeline-cn` 执行 `set_plugin enabled:true`。
- 若环境工具插件未安装，本插件仍可安装，但流水线对应步骤会标记为 `unavailable` 并列出缺失工具。
- 更新 `pipeline.js` 后，重新 `set_plugin enabled:true` 触发热重载。

## 运行测试

测试位于 `tests/smoke.mjs`，用内存模拟 DSH 工具注册表并直接调用已安装环境插件的工具定义，不访问 GUI：

```bash
ELECTRON_RUN_AS_NODE=1 "/d/deep seek/DeepSeek Harness.exe" env-pipeline-cn/tests/smoke.mjs
```

当前 46 项检查通过。

## 边界

- 所有结果均为基于工具库的初步判断，不替代环评审批、排污许可、监测、核查、验收等法定程序或专业判断。
- 流水线不会自动补全缺失的监测指标。AQI 必须提供六项浓度，否则该步失败；实时报模式下 PM10/PM2.5 因 `air_quality_check` 不提供 1 小时限值而跳过派生，需另给 24 小时均值单独调用。
- 危废查询匹配只用于把 `solid_waste_checklist` 的“产生单位”标志置为 true；未匹配不会推断为 false，可显式传 `hazardousWaste.generator`。
- 各插件数据基准以提供工具的插件为准（当前环境插件数据基准 2026-12）。
