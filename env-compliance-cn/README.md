# 环境合规中国 · env-compliance-cn

DSH Host-only 插件（bundle）：`@local/env-compliance-cn`。提供 15 个离线环境合规工具，覆盖**环境工程与技术**和**环境管理与政策**两类场景。数据基准 **2026-12**，已同步 GB 3095-2026、HJ 633-2026、GB/T 18883-2022、GB/T 14848-2017 与《国家危险废物名录（2025年版）》。

## 安装

在 DSH 中使用插件管理安装本地 bundle 目录（绝对路径）：

```text
plugin_manager action: install_bundle
target: <工作区绝对路径>/env-compliance-cn
```

安装后启用/重载：

```text
plugin_manager action: set_plugin target: @local/env-compliance-cn enabled: true
```

说明：本地目录以链接方式安装；修改插件文件后重新 `set_plugin enabled:true` 即可触发热重载。插件零依赖、零构建，只导入本目录内模块与 Node 内建能力，不导入 `@deepseek-ai/runtime` 等运行时值。

## 工具

| 类别 | 工具 | 说明 |
| --- | --- | --- |
| 碳 | `carbon_account` | 范围1/2/3排放初步核算、排放强度；外购电力可自动使用全国/区域电网因子 |
| 碳 | `carbon_market_compliance` | 全国碳市场履约义务、配额缺口、逾期未清缴加重罚款区间 |
| 工程 | `air_quality_check` | GB 3095-2026 六项空气污染物一级/二级达标判定（过渡阶段/全面实施两套限值） |
| 工程 | `air_quality_index` | HJ 633-2026 AQI 日报/实时报计算、级别与首要污染物 |
| 工程 | `indoor_air_check` | GB/T 18883-2022 室内空气物理/化学/生物/放射性指标逐项判定 |
| 工程 | `groundwater_quality_check` | GB/T 14848-2017 地下水常规指标单指标分类（I～V类） |
| 工程 | `surface_water_quality_check` | GB 3838-2002 地表水单指标达标与类别推断 |
| 工程 | `wastewater_discharge_check` | GB 8978-1996 污水一级/二级/三级达标判定 |
| 工程 | `noise_emission_check` | GB 12348-2008 厂界噪声昼/夜达标判定 |
| 管理 | `eia_checklist` | 环评办理流程、名录切换、不予批准情形、未批先建责任 |
| 管理 | `permit_checklist` | 排污许可重点/简化/登记合规义务清单 |
| 管理 | `solid_waste_checklist` | 一般固废与危险废物全过程管理清单 |
| 管理 | `emergency_response_checklist` | 突发环境事件应急管理清单 |
| 管理 | `hazardous_waste_lookup` | 《国家危险废物名录（2025年版）》常见条目按代码/关键词查询 |
| 管理 | `env_law_search` | 多法域环境法规要点检索：中国大陆（生态环境法典、碳条例等 36 条）与美/欧/英/日/加/澳/国际法规包；按 `jurisdiction` 与 `source` 筛选 |

## 目录

```text
env-compliance-cn/
├── package.json         # bundle 声明与 exports
├── cordis.patch.yml     # Cordis 插件补丁
├── index.js             # ctx.tools.register 注册 15 个工具
├── tools.js             # 工具定义（JSON Schema + 文本渲染）
├── icon.svg             # 插件图标
├── locale/              # 中英文名称与简介
├── docs/DETAIL.md       # 详细说明、数据基准与边界
├── lib/
│   ├── data.js          # 中国法规要点、标准限值、电网因子
│   ├── laws.js          # 多法域法规包（美/欧/英/日/加/澳/国际）
│   ├── laws-cn-en.js    # 中国法规要点英文摘要
│   └── engine.js        # 纯函数计算/判定引擎
└── tests/smoke.mjs      # 50 项冒烟测试
```

## 测试

```bash
"$DSH_NODE_EXECUTABLE" tests/smoke.mjs
```

当前 50 项冒烟检查全部通过（覆盖 15 个工具、典型输入及非法输入拒绝路径）。

## 数据基准与边界

- **生态环境法典**：2026-03-12 通过，2026-08-15 施行。
- **碳排放权交易管理暂行条例**：2026 年修订版。
- **环评名录**：2026-12-31 前适用 2021 年版；2027-01-01 起用 2027 年版，工具按系统日期提示。
- **电网因子**：2023 年全国 0.5306 kgCO2/kWh；华北 0.6361、东北 0.5122、华东 0.55、华中 0.5271、西北 0.5543、南方 0.4042。
- **环境空气**：GB 3095-2026 自 2026-03-01 实施；过渡阶段为实施之日起至 2030-12-31，全面实施为 2031-01-01 起；2026 版不再列 TSP。HJ 633-2026 自 2026-03-01 实施，AQI 不等同于达标评价。
- **室内空气**：GB/T 18883-2022（2023-02-01 实施）为推荐性国家标准；工程验收另按 GB 50325-2020。
- **地下水**：GB/T 14848-2017 现行；2024 版为征求意见稿，未替代 2017 版。仅覆盖表1常规指标中的常用部分。
- **危险废物**：查询库仅摘录 2025 年版名录常见条目，检索不到不等于不属于危险废物；豁免管理须核对名录豁免清单。
- 法条为要点摘录；标准仅覆盖常用指标，行业/地方标准及许可证更严要求优先；标准修订状态请以生态环境部最新公告核实。
- 输出为合规辅助信息，不构成法律意见。

详见 [docs/DETAIL.md](docs/DETAIL.md)。
