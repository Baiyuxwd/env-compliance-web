// report-i18n.js — display-time English translation for environment-compliance report text.
// Pure function: translateReportToEnglish(text) -> English text (Chinese input), non-Chinese input is returned untouched.
// Does not modify calculations: numbers, units, standard IDs, law IDs, tool names, line/table structure and symbols are preserved.
// Generated as a self-contained ES module (no imports, no DOM, no dependencies).
/* eslint-disable no-useless-escape */

const LAW_EN = {
  'code-95': {
    title: 'Classified Management of Environmental Impact Assessments',
    topic: 'EIA classification environmental impact report report form registration form catalogue',
    text:
      'The State applies classified management to environmental impact assessments (EIAs) according to the degree of a construction project\'s environmental impact: projects likely to cause a significant impact shall prepare an environmental impact report; projects likely to cause a minor impact shall prepare an environmental impact report form; projects with very little impact that do not require an EIA shall file an environmental impact registration form. The specific classification follows the Catalogue for the Classified Management of Environmental Impact Assessments of Construction Projects issued by the State Council department in charge of ecological environment.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-96': {
    title: 'Contents of an Environmental Impact Report',
    topic: 'EIA environmental impact report contents preparation',
    text:
      'An environmental impact report shall include: an overview of the construction project; the current environmental conditions surrounding the project; analysis, prediction, and assessment of the project\'s possible environmental impacts; the project\'s environmental protection measures and the technical and economic justification for them; an economic cost-benefit analysis of the project\'s environmental impact; recommendations for environmental monitoring and discharge management during project implementation; the EIA conclusions; and other content required by law.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-98': {
    title: 'Who Prepares EIA Documents and Liability',
    topic: 'EIA commissioning preparation technical unit filing liability',
    text:
      'A project owner may commission a technical unit to conduct the EIA for its construction project and prepare the EIA documents, or may prepare them itself if it has the corresponding technical capability. A commissioned technical unit shall be filed in accordance with law and must have no interest relationship with the ecological environment authority responsible for review and approval or with other relevant approving authorities. The project owner is responsible for the content and conclusions of the EIA documents; the technical unit bears corresponding liability for the EIA documents it prepares.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-102': {
    title: 'EIA Approval Time Limits and Filing of Registration Forms',
    topic: 'EIA approval time limit 60 days 30 days filing registration form fees',
    text:
      'The approving authority shall make an approval decision and notify the project owner in writing within 60 days of receiving an environmental impact report and within 30 days of receiving an environmental impact report form. Special national provisions for major projects prevail. Environmental impact registration forms for construction projects are subject to filing management. No fee may be charged for reviewing or approving EIA reports or report forms, or for filing EIA registration forms.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-105': {
    title: 'Grounds for Refusing EIA Approval',
    topic: 'EIA refusal non-approval review',
    text:
      'Article 105 sets out five categories of circumstances in which the approving authority shall decide not to approve, including: the project type, site selection, layout, or scale does not comply with environmental protection laws and regulations and relevant statutory plans; the regional environmental quality does not meet national or local environmental quality standards and the proposed measures cannot meet regional environmental quality improvement target management requirements; the pollution prevention and control measures taken cannot ensure pollutant discharges meet national and local discharge standards, or necessary measures are not taken to prevent and control ecological damage; reconstruction, expansion, and technical transformation projects fail to propose effective prevention and control measures for existing environmental pollution and ecological damage; or the EIA documents contain obviously false basic data, major defects, omissions, or falsity, or the assessment conclusions are incorrect or unreasonable. The specific elements are governed by the original text of the article.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-106': {
    title: 'Re-approval for Major Changes and Re-examination After Five Years',
    topic: 'EIA major change re-approval five years re-examination commencement',
    text:
      'After an environmental impact report or report form is approved, if the construction project\'s nature, scale, location, production process, or pollution prevention and ecological damage prevention measures undergo major changes, the project owner shall resubmit the report or form for approval. If construction is decided to commence more than five years after the EIA document is approved, the EIA document shall be submitted to the original approving authority for re-examination.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-109': {
    title: 'Post-construction Environmental Impact Assessment',
    topic: 'EIA post-evaluation construction project',
    text:
      'If circumstances arise during project construction or operation that are inconsistent with the approved EIA document, the project owner shall organize a post-evaluation of the environmental impact, take improvement measures, and file them with the original EIA document approving authority and the construction project approving authority.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1095': {
    title: 'Liability for Commencing Construction Without EIA Approval',
    topic: 'construction without approval EIA fine report report form registration form restoration detention',
    text:
      'Where construction begins without submitting or resubmitting an environmental impact report or report form for approval as required by law, the ecological environment authority shall order construction to stop: for report projects, a fine of RMB 200,000 to 1,000,000, or RMB 1,000,000 to 10,000,000 in serious cases; for report-form projects, a fine of RMB 100,000 to 500,000, or RMB 500,000 to 5,000,000 in serious cases; restoration to the original state may be ordered. Failure to comply with the order to stop construction is punishable by detention of 5 to 15 days in accordance with law. The specific provisions are subject to the original text of Article 1095 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1096': {
    title: 'Project Owner Liability for Serious Quality Problems in EIA Documents',
    topic: 'EIA quality project owner fine technical unit',
    text:
      'Where an environmental impact report or report form has serious quality problems, such as obviously false basic data, major defects, omissions, or falsification, or incorrect or unreasonable EIA conclusions, the project owner shall be fined RMB 500,000 to 2,000,000, and the directly responsible persons in charge and other directly responsible personnel of the project owner shall be fined RMB 50,000 to 200,000. The specific provisions are subject to the original text of Article 1096 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1097': {
    title: 'Liability of EIA Technical Units',
    topic: 'EIA technical unit fine industry ban qualifications',
    text:
      'Where a commissioned technical unit that prepares EIA documents commits relevant violations, the ecological environment authority shall confiscate its illegal gains and impose a fine of RMB 100,000 to 500,000; in serious cases, a fine of RMB 500,000 to 2,000,000 and a prohibition from engaging in EIA document preparation. The specific provisions are subject to the original text of Article 1097 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-121': {
    title: 'Emergency Response Obligations of Enterprises and Institutions',
    topic: 'sudden environmental incident emergency plan hazard investigation drill reporting pollution source cutoff',
    text:
      'Enterprises and institutions shall carry out risk control, emergency preparedness, emergency response, and post-incident recovery for sudden environmental incidents: conduct risk assessments to identify risk prevention measures; investigate and remediate environmental safety hazards; reserve necessary environmental emergency supplies and equipment; conduct regular emergency drills; and, when a sudden environmental incident occurs or is likely to occur, immediately take measures such as cutting off or controlling pollution sources to prevent the pollution from spreading, and immediately report to the local ecological environment authority and departments with supervisory responsibilities.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-123': {
    title: 'Filing of Emergency Response Plans for Sudden Environmental Incidents',
    topic: 'sudden environmental incident emergency response plan filing',
    text:
      'Enterprises and institutions shall, in accordance with relevant national provisions, formulate emergency response plans for sudden ecological and environmental incidents and file them with the ecological environment authority and relevant departments. When a sudden ecological and environmental incident occurs or is likely to occur, they shall immediately activate emergency response, take necessary measures to prevent the harm from expanding, and promptly notify units and residents that may be harmed.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-140': {
    title: 'Mandatory Disclosure of Environmental Information',
    topic: 'information disclosure key pollutant discharge units greenhouse gas emissions',
    text:
      'The State establishes a system for mandatory corporate environmental information disclosure. Key pollutant discharge units and other enterprises and institutions required by law to disclose environmental information shall disclose environmental information such as pollutant emissions and greenhouse gas emissions in a timely, truthful, accurate, and complete manner.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-174': {
    title: 'Classified Management of Pollutant Discharge Permits and Applications',
    topic: 'pollutant discharge permit key management simplified management registration application discharge without permit',
    text:
      'The State implements a pollutant discharge permit system with classified management for stationary pollution sources: key management applies where pollutant generation, discharge, or environmental impact is relatively large; simplified management applies where it is relatively small; and pollutant discharge registration management applies where pollutant generation, discharge, and environmental impact are all very small. Units subject to pollutant discharge permit management shall apply for and obtain a pollutant discharge permit as required; those without a permit may not discharge pollutants. Units subject to registration management shall file a pollutant discharge registration form.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-182': {
    title: 'Validity Period of Pollutant Discharge Permits and Re-application',
    topic: 'pollutant discharge permit validity five years extension change re-application',
    text:
      'A pollutant discharge permit is valid for five years. Where a pollutant discharge unit needs to extend or modify its permit, or where statutory circumstances requiring re-application arise such as new construction, reconstruction, or expansion of projects that discharge pollutants, it shall complete the corresponding procedures as required. The specific conditions and time limits are subject to the original text of Article 182 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-183': {
    title: 'Self-monitoring and Environmental Management Records',
    topic: 'self-monitoring records original records five years pollutant discharge permit',
    text:
      'Enterprises, institutions, and other producers and operators subject to pollutant discharge permit management shall, in accordance with relevant national provisions and monitoring standards, conduct self-monitoring of the pollutants they discharge and establish an environmental management ledger record system; environmental management ledger records shall be kept for no less than five years.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-184': {
    title: 'Automatic Monitoring by Key Pollutant Discharge Units',
    topic: 'automatic monitoring networking key pollutant discharge units',
    text:
      'Key pollutant discharge units shall install and use automatic pollutant discharge monitoring equipment in accordance with law and connect it to the monitoring equipment of the ecological environment authority. The specific obligations are subject to the original text of Article 184 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-185': {
    title: 'Disclosure of Pollutant Discharge Information',
    topic: 'pollutant discharge information disclosure pollutant types concentration quantity treatment facilities monitoring data',
    text:
      'Enterprises, institutions, and other producers and operators subject to pollutant discharge permit management shall truthfully disclose to the public, as required, information including the types, concentrations, and quantities of pollutants discharged, the construction and operation of pollution prevention and control facilities, and self-monitoring data, and accept public supervision.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-186': {
    title: 'Pollutant Discharge Registration Management',
    topic: 'pollutant discharge registration registration form very small pollutant emissions',
    text:
      'Enterprises, institutions, and other producers and operators whose pollutant generation, discharge, and environmental impact are all very small shall file a pollutant discharge registration form and need not apply for a pollutant discharge permit. The specific scope of registration management follows the Catalogue for the Classified Management of Pollutant Discharge Permits for Stationary Pollution Sources.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1086': {
    title: 'Penalties for Failure to Self-monitor or Keep Records',
    topic: 'failure to self-monitor no records fine 20,000 200,000 production restriction suspension rectification',
    text:
      'Where enterprises, institutions, or other producers and operators subject to pollutant discharge permit management fail to conduct self-monitoring or establish environmental management ledger records as required, the ecological environment authority shall order correction and impose a fine of RMB 20,000 to 200,000; if they refuse to correct, they shall be ordered to restrict production or suspend production for rectification.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1088': {
    title: 'Penalties for Falsifying Monitoring Data',
    topic: 'monitoring data falsification tampering forgery fine responsible persons',
    text:
      'Where enterprises, institutions, or other producers and operators tamper with or falsify monitoring data or commit other environmental violations, the ecological environment authority shall order correction and impose a fine of RMB 100,000 to 1,000,000 on the unit, and a fine of RMB 50,000 to 200,000 on the directly responsible persons in charge and other directly responsible personnel. The specific circumstances are subject to the original text of Article 1088 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1102': {
    title: 'Penalties for Discharging Without a Permit',
    topic: 'discharge without permit no pollutant discharge permit fine 200,000 1,000,000 industrial noise',
    text:
      'Where enterprises, institutions, or other producers and operators subject to pollutant discharge permit management discharge pollutants without obtaining a pollutant discharge permit, the ecological environment authority shall order correction or restrict production or suspend production for rectification, and impose a fine of RMB 200,000 to 1,000,000; in serious cases, it shall order suspension of business or closure. Discharging industrial noise without a pollutant discharge permit is punishable by a fine of RMB 20,000 to 200,000.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1103': {
    title: 'Penalties for Exceeding Permit Limits',
    topic: 'exceeding permitted discharge concentration permitted discharge volume pollutant types fine 100,000 1,000,000',
    text:
      'Where a pollutant discharge unit discharges pollutants exceeding the permitted discharge concentration or permitted discharge volume, or beyond the permitted types of discharge, the ecological environment authority shall order correction and impose a fine of RMB 100,000 to 1,000,000. The specific provisions are subject to the original text of Article 1103 of the Code.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1107': {
    title: 'Penalties for Exceeding Standards or Total Emission Control Targets',
    topic: 'exceeding standards total emission control fine 100,000 1,000,000 business suspension closure',
    text:
      'Where enterprises, institutions, or other producers and operators discharge pollutants exceeding pollutant discharge standards or the total emission control targets for key pollutants, the ecological environment authority shall order correction or restrict production or suspend production for rectification, and impose a fine of RMB 100,000 to 1,000,000; in serious cases, with the approval of the people\'s government with approval authority, it shall order suspension of business or closure.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-489': {
    title: 'Lifecycle Management Records for Industrial Solid Waste',
    topic: 'industrial solid waste ledger management lifecycle reporting',
    text:
      'Units generating industrial solid waste shall establish an industrial solid waste management ledger, truthfully record information such as the type, quantity, flow, storage, utilization, and disposal of the industrial solid waste generated, make the waste traceable and searchable, and take measures to prevent and control environmental pollution from industrial solid waste.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-532': {
    title: 'Hazardous Waste Management Plans, Records, and Reporting',
    topic: 'hazardous waste management plan ledger reporting national hazardous waste information management system flow',
    text:
      'Units generating hazardous waste shall, in accordance with relevant national provisions, formulate hazardous waste management plans; establish hazardous waste management ledgers and truthfully record relevant information; and report data on the types, generation volume, flow, storage, utilization, and disposal of hazardous waste to the local ecological environment authority through the National Hazardous Waste Information Management System. Units that have obtained a pollutant discharge permit shall follow the relevant provisions of the permit.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1175': {
    title: 'Liability for Violations of Hazardous Waste Management',
    topic: 'hazardous waste labels ledger transfer manifest no business license fine',
    text:
      'Failure to set up hazardous waste identification labels, establish management ledgers, or operate transfer manifests as required is punishable by a fine of RMB 50,000 to 200,000; refusal to correct is punishable by a fine of RMB 200,000 to 1,000,000. Engaging in hazardous waste collection, storage, utilization, or disposal business activities without a license is punishable by a fine of RMB 200,000 to 5,000,000, applied according to the circumstances.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1036': {
    title: 'Product Carbon Footprint Management System',
    topic: 'carbon footprint product labeling certification accounting',
    text:
      'The State establishes a product carbon footprint management system to promote product carbon footprint accounting, labeling, and certification and to encourage the production and use of green and low-carbon products. Relevant State Council departments are responsible for product carbon footprint management within their respective duties.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'code-1037': {
    title: 'National Carbon Emissions Trading Market and Key Emitters\' Obligations',
    topic: 'carbon market carbon emission rights key emitters accounting annual emissions report verification allowance surrender',
    text:
      'The State establishes and improves the carbon emissions trading market system, gradually expands its coverage, and improves the allowance allocation and trading mechanisms. Greenhouse gas key emitters included in the national carbon emissions trading market shall, in accordance with relevant national provisions and technical specifications, truthfully calculate and account for their greenhouse gas emissions, prepare an annual greenhouse gas emissions report for the previous year, submit it to the ecological environment authority, accept verification as required, and surrender carbon emission allowances in full and on time. Key emitters are responsible for the truthfulness, completeness, and accuracy of their emissions accounting data and annual emissions reports.',
    law: 'Ecological Environment Code of the People\'s Republic of China',
  },
  'reg-11': {
    title: 'Data Quality and Annual Reporting Obligations of Key Emitters',
    topic: 'carbon market key emitters data quality control plan annual emissions report ledger five years disclosure',
    text:
      'Key emitters shall take effective measures to control greenhouse gas emissions; in accordance with relevant national provisions and the technical specifications set by the State Council department in charge of ecological environment, formulate and strictly implement a greenhouse gas emissions data quality control plan; use measuring instruments that have been legally verified or calibrated for testing and measurement related to greenhouse gas emissions; truthfully and accurately calculate and account for their greenhouse gas emissions; prepare an annual greenhouse gas emissions report for the previous year; and submit emissions accounting data and the annual report to the provincial people\'s government ecological environment authority where their production and operation site is located. Key emitters are responsible for the truthfulness, completeness, and accuracy of their emissions accounting data and annual reports; they shall publicly disclose information in the annual report such as emissions, emission facilities, and accounting methods; original records and management ledgers for data covered by the annual report shall be kept for at least five years.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
  'reg-14': {
    title: 'Surrender of Allowances',
    topic: 'carbon market surrender carbon emission allowances purchase certified voluntary emission reductions',
    text:
      'Key emitters shall, based on the verification results of their annual emissions reports by the provincial people\'s government ecological environment authority, surrender their carbon emission allowances in full within the time limit prescribed by the State Council department in charge of ecological environment. Key emitters may buy or sell carbon emission allowances through the national carbon emissions trading market, and allowances purchased may be used for surrender. Key emitters may, in accordance with relevant national provisions, purchase certified greenhouse gas emission reductions to use for surrendering their allowances.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
  'reg-21': {
    title: 'Penalties for General Data Quality Violations',
    topic: 'carbon market fine 50,000 500,000 data quality control plan reporting disclosure ledger suspension rectification',
    text:
      'Where a key emitter commits any of the following, the ecological environment authority shall order correction and impose a fine of RMB 50,000 to 500,000; if it refuses to correct, it may be ordered to suspend production for rectification: failing to formulate and implement a greenhouse gas emissions data quality control plan as required; failing to submit emissions accounting data and the annual emissions report as required; failing to publicly disclose information such as emissions, emission facilities, and accounting methods in the annual report as required; or failing to keep original records and management ledgers for data covered by the annual report as required.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
  'reg-22': {
    title: 'Penalties for Falsifying Carbon Emissions Data',
    topic: 'carbon market data falsification tampering forgery annual emissions report fine allowance reduction suspension rectification',
    text:
      'Where a key emitter commits any of the following, the ecological environment authority shall order correction, confiscate illegal gains, and impose a fine of 5 to 10 times the illegal gains; if there are no illegal gains or the illegal gains are less than RMB 500,000, a fine of RMB 500,000 to 2,000,000; the directly responsible persons in charge and other directly responsible personnel are fined RMB 50,000 to 200,000; if it refuses to correct, its carbon emission allowances for the following year shall be reduced by 50% to 100%, and it may be ordered to suspend production for rectification: failing to calculate greenhouse gas emissions as required; the annual emissions report has major defects or omissions, or data is tampered with or falsified, false data is used, or other fraudulent acts are committed in preparing the annual report; or failing to prepare and submit samples for testing as required.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
  'reg-24': {
    title: 'Penalties for Failure to Surrender Allowances On Time and in Full',
    topic: 'carbon market overdue failure to surrender in full fine 1,000,000 5,000,000 average market transaction price 5 times 10 times suspension rectification',
    text:
      'Where a key emitter fails to surrender its carbon emission allowances in full within the prescribed time limit, the ecological environment authority shall order correction within a time limit and impose a fine of RMB 1,000,000 to 5,000,000; if it fails to complete the surrender within that period, it shall be fined 5 to 10 times the average market transaction price in the 1 month before the surrender deadline for the allowances not surrendered, and may be ordered to suspend production for rectification.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
  'reg-26': {
    title: 'Penalties for Refusing or Obstructing Supervision and Inspection',
    topic: 'carbon market refusal obstruction supervision inspection fine responsible persons',
    text:
      'Where a party refuses or obstructs supervision and inspection lawfully carried out by the ecological environment authority or another department with supervisory duties, that authority shall order correction and impose a fine of RMB 50,000 to 200,000; the directly responsible persons in charge and other directly responsible personnel are fined RMB 5,000 to 50,000.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
  'reg-31': {
    title: 'Adjustment for Non-fossil Energy Electricity Consumption',
    topic: 'carbon market non-fossil energy electricity green power emissions allowances adjustment',
    text:
      'Where a key emitter consumes non-fossil energy electricity, its carbon emission allowances and greenhouse gas emissions shall be adjusted accordingly in accordance with relevant national provisions.',
    law: 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  },
};

// report-i18n.js — English renderer for env-compliance-cn report text (single-tool results
// and pipeline step texts). Self-contained ES module: no imports, no DOM/Node APIs.
//
//   export function translateReportToEnglish(text)
//
// The function never changes numbers, units, standard numbers, article numbers, tool names,
// status symbols or line structure. Text without CJK characters is returned unchanged.
// Unknown Chinese fragments are left as-is (conservative fallback).

/* -------------------------------------------------------------------------- */
/* 1. Fixed sentences, labels and clause fragments                             */
/* -------------------------------------------------------------------------- */

const S = {};

Object.assign(S, {
  /* ---- shared ---- */
  '本工具输出为合规辅助信息，不构成法律意见。法规与标准可能修订，请以官方现行有效文本、环评批复、排污许可证及主管部门要求为准。':
    "This tool provides compliance-supporting information only and does not constitute legal advice. Laws and standards may be amended; the officially effective texts, EIA approvals, pollutant discharge permits and competent authority requirements prevail.",
  '中华人民共和国生态环境法典': "Ecological Environment Code of the People's Republic of China",
  '碳排放权交易管理暂行条例（2026年修订）': 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  '暂行条例': 'Interim Regulations',
  '中华人民共和国生态环境法典（生态环境部）': "Ecological Environment Code of the People's Republic of China (Ministry of Ecology and Environment)",
  '碳排放权交易管理暂行条例（2026年修订，生态环境部）': 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision, Ministry of Ecology and Environment)',
  '2023年电力二氧化碳排放因子（生态环境部、国家统计局）': '2023 Electricity CO2 Emission Factors (Ministry of Ecology and Environment, National Bureau of Statistics)',
  '生态环境部 - 法规与标准': 'Ministry of Ecology and Environment – Laws and Standards',
  'GB 12348-2008 工业企业厂界环境噪声排放标准（生态环境部）': 'GB 12348-2008 Emission Standard for Industrial Enterprises Noise at Boundary (Ministry of Ecology and Environment)',
  'GB 3095-2026 环境空气质量标准（生态环境部，2026-03-01实施）': 'GB 3095-2026 Ambient Air Quality Standards (Ministry of Ecology and Environment, effective 2026-03-01)',
  'HJ 633-2026 环境空气质量指数（AQI）技术规定（生态环境部，2026-03-01实施）': 'HJ 633-2026 Technical Regulation for Ambient Air Quality Index (AQI) (Ministry of Ecology and Environment, effective 2026-03-01)',
  'GB/T 18883-2022 室内空气质量标准（国家标准全文公开系统）': 'GB/T 18883-2022 Indoor Air Quality Standard (National Standards Full-Text Public System)',
  'GB/T 14848-2017 地下水质量标准（国家标准全文公开系统）': 'GB/T 14848-2017 Standard for Groundwater Quality (National Standards Full-Text Public System)',
  '国家危险废物名录（2025年版）（生态环境部等五部门令第36号）': 'National Catalogue of Hazardous Wastes (2025 Edition) (Order No. 36 of the Ministry of Ecology and Environment and four other departments)',
  '来源：': 'Source: ',
  '说明：': 'Note: ',
  '提示：': 'Note: ',
  '罚则：': 'Penalty basis: ',
  '重点提示：': 'Key notes:',
  '依据：': 'Basis: ',

  /* ---- carbon_account ---- */
  '温室气体排放初步核算': 'Preliminary Greenhouse Gas Emission Accounting',
  '核算边界、排放源完整性及排放因子适用性由使用人根据实际情况复核；范围3仅按用户提供的活动数据与因子计算。':
    'The user must verify the accounting boundary, completeness of emission sources and applicability of emission factors against actual conditions; Scope 3 is calculated only from the activity data and factors provided by the user.',
  '内置电网因子仅适用于外购电力且未提供自定义因子的场景；其他能源或工艺过程须提供排放因子。':
    'Built-in grid factors apply only to purchased electricity where no custom factor is provided; emission factors must be supplied for other energy sources or industrial processes.',
  '结果用于初步测算，不能替代第三方核查或主管部门认可的自查报告。':
    'The results are for preliminary estimation only and cannot replace third-party verification or a self-assessment report recognized by the competent authority.',
  '全国电网': 'National grid',
  '华北区域电网': 'North China regional grid',
  '东北区域电网': 'Northeast regional grid',
  '华东区域电网': 'East China regional grid',
  '华中区域电网': 'Central China regional grid',
  '西北区域电网': 'Northwest regional grid',
  '南方区域电网': 'Southern regional grid',
  '全国': 'National',
  '华北': 'North China',
  '东北': 'Northeast',
  '华东': 'East China',
  '华中': 'Central China',
  '西北': 'Northwest',
  '南方': 'Southern',
  '用户提供': 'provided by the user',
  '企业实测': 'measured by the enterprise',
  '外购电力': 'Purchased electricity',
  '天然气燃烧': 'Natural gas combustion',
  '柴油燃烧': 'Diesel combustion',
  '外购蒸汽': 'Purchased steam',

  /* ---- carbon_market_compliance ---- */
  '碳排放权交易履约初步评估': 'Preliminary Carbon Emissions Trading Compliance Assessment',
  '待评估（未提供排放量与配额数据）': 'Pending assessment (no emissions or allowance data provided)',
  '存在履约缺口': 'Compliance shortfall exists',
  '配额与排放量持平': 'Allowances equal emissions',
  '配额有结余': 'Allowance surplus',
  '风险提示：': 'Risk alerts:',
  '合规义务清单：': 'Compliance obligations:',
  '高': 'High',
  '中': 'Medium',
  '低': 'Low',
  '待评估': 'Pending',
  '请结合核查确认排放量与配额量判断是否存在履约缺口。':
    'Assess whether a compliance shortfall exists using verified emissions and the allowance allocation.',
  '排放量与配额持平，仍需按期足额清缴。':
    'Emissions equal allowances; full surrender by the deadline is still required.',
  '存在数据质量控制或报告真实性问题线索：重点排放单位篡改、伪造数据或编制虚假报告等，可能被没收违法所得并处50万元以上200万元以下罚款；无违法所得或不足50万元的，处50万元以上200万元以下罚款，并可能被核减下一年度配额、责令停产整治。':
    "Indications of data quality control or reporting integrity problems: key emitting entities that tamper with or falsify data or prepare false reports may have illegal gains confiscated and be fined CNY 500,000 to CNY 2,000,000; where there are no illegal gains or they are less than CNY 500,000, a fine of CNY 500,000 to CNY 2,000,000 applies, and the next year's allowance may be reduced with suspension for rectification ordered.",
  '暂行条例第二十四条：责令限期改正，处100万元以上500万元以下罚款；逾期未改正的，按清缴时限前1个月市场交易平均成交价格的5至10倍处罚未清缴部分，并可视情责令停产整治。':
    'Interim Regulations, Article 24: ordered to correct within a time limit and fined CNY 1,000,000 to CNY 5,000,000; if not corrected within the time limit, a fine of 5 to 10 times the average market transaction price in the 1 month before the surrender deadline applies to the un-surrendered portion, and suspension for rectification may be ordered as appropriate.',
  '未清缴部分 × 市场价 × 5～10倍': 'un-surrendered portion × market price × 5–10',
  '如提供 marketPrice（清缴时限前1个月市场交易平均成交价格），可测算逾期未改正的加重罚款区间。':
    'If marketPrice (the average market transaction price in the 1 month before the surrender deadline) is provided, the aggravated penalty range for failure to correct within the time limit can be estimated.',
  '清缴时限、配额分配与调整以国务院生态环境主管部门当年发布的公告和通知为准。':
    'The surrender deadline, allowance allocation and adjustments are subject to the announcements and notices issued for the current year by the State Council department in charge of ecological environment.',
  '制定并严格执行温室气体排放数据质量控制方案，计量器具依法检定或校准。':
    'Formulate and strictly implement a greenhouse gas emission data quality control plan, and have measuring instruments verified or calibrated in accordance with law.',
  '如实统计核算温室气体排放量，编制上一年度排放报告并按规定报送主管部门。':
    'Truthfully compile and account for greenhouse gas emissions, prepare the previous year\'s emission report and submit it to the competent authority as required.',
  '年度排放报告所涉数据原始记录和管理台账至少保存五年；按规定公开排放量、排放设施、统计核算方法等。':
    'Keep the original records and management ledgers of data covered by the annual emission report for at least five years; disclose emission amounts, emission facilities, statistical accounting methods and other information as required.',
  '配合主管部门的核查及技术审核，如实提供相关资料。':
    'Cooperate with the competent authority\'s verification and technical review, and truthfully provide relevant materials.',
  '按核查结果和规定时限足额清缴配额；可通过全国碳市场购买配额或按规定购买核证自愿减排量。':
    'Surrender allowances in full according to the verification results and within the prescribed time limit; allowances may be purchased through the national carbon market or certified voluntary emission reductions may be purchased as required.',
  '消费非化石能源电力的，可按国家规定申请对配额和排放量作相应调整。':
    'Where non-fossil energy electricity is consumed, corresponding adjustments to allowances and emissions may be applied for in accordance with national provisions.',
  '配合现场检查，如实提供资料，不得拒绝、阻碍。':
    'Cooperate with on-site inspections and truthfully provide materials; refusal or obstruction is prohibited.',
  '生态环境法典': 'Ecological Environment Code',
  '暂行条例第十一条': 'Interim Regulations, Article 11',
  '暂行条例第十二条': 'Interim Regulations, Article 12',
  '暂行条例第十四条': 'Interim Regulations, Article 14',
  '暂行条例第三十一条': 'Interim Regulations, Article 31',
  '暂行条例第十七条、第二十六条': 'Interim Regulations, Articles 17 and 26',
  '生态环境法典第1037条；暂行条例第十一条': 'Ecological Environment Code, Article 1037; Interim Regulations, Article 11',
  '生态环境法典第1037条；暂行条例第十四条': 'Ecological Environment Code, Article 1037; Interim Regulations, Article 14',
  '生态环境法典第1036条；暂行条例第二十二条': 'Ecological Environment Code, Article 1036; Interim Regulations, Article 22',
  '碳排放权交易管理暂行条例（2026年修订）第十一条': 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision), Article 11',
  '2026-03-12（十四届全国人大四次会议通过）通过，2026-08-15施行':
    'adopted 2026-03-12 (Fourteenth National People\'s Congress, Fourth Session), effective 2026-08-15',

  /* ---- eia_checklist ---- */
  '建设项目环境影响评价办理清单': 'Checklist for Environmental Impact Assessment of Construction Projects',
  '《建设项目环境影响评价分类管理名录（2021年版）》': 'Catalogue for the Classified Management of Environmental Impact Assessments of Construction Projects (2021 Edition)',
  '《建设项目环境影响评价分类管理名录（2027年版）》': 'Catalogue for the Classified Management of Environmental Impact Assessments of Construction Projects (2027 Edition)',
  '《建设项目环境影响评价分类管理名录》': 'Catalogue for the Classified Management of Environmental Impact Assessments of Construction Projects',
  '自2027年1月1日起施行；建设单位应按项目具体行业和工艺逐项比对名录确定环评类别。':
    'Effective from 2027-01-01; project owners shall determine the EIA category by checking the catalogue item by item against the project\'s specific industry and process.',
  '2026年12月31日前按2021年版执行；2027年1月1日起按2027年版执行，届时请以新版名录重新比对。':
    'The 2021 Edition applies until 2026-12-31; the 2027 Edition applies from 2027-01-01, at which point the project should be re-checked against the new edition.',
  '生态环境部令第41号，2027-01-01施行': 'Ministry of Ecology and Environment Order No. 41, effective 2027-01-01',
  '生态环境部令第16号，2026-12-31前有效': 'Ministry of Ecology and Environment Order No. 16, valid until 2026-12-31',
  '报告书': 'Environmental impact report',
  '报告表': 'Environmental impact report form',
  '登记表': 'Environmental impact registration form',
  '不纳入': 'Not subject to EIA',
  '未提供': 'Not provided',
  '新建': 'New construction',
  '改建': 'Reconstruction',
  '扩建': 'Expansion',
  '技术改造': 'Technical transformation',
  '是': 'Yes',
  '否': 'No',
  '未说明': 'Not specified',
  '未说明/否': 'Not specified/No',
  '前期判定': 'Preliminary determination',
  '文件编制': 'Document preparation',
  '审批': 'Approval',
  '变更管理': 'Change management',
  '建设运营': 'Construction and operation',
  '持续管理': 'Ongoing management',
  '报告书/报告表：建设单位可自行编制或委托技术单位编制，并对环评文件内容和结论负责；技术单位不得与审批部门存在利益关系，编制主持人和主要编制人员应对环评文件承担相应责任。登记表：按规定备案。':
    'Report / report form: the project owner may prepare the documents itself or commission a technical unit, and is responsible for the content and conclusions of the EIA documents; the technical unit must have no interest relationship with the approving department, and the lead preparer and main preparers bear corresponding responsibility for the EIA documents. Registration form: file for the record as required.',
  '编制环境影响报告书、报告表的，应依法公开环评文件相关信息，听取公民、法人和其他组织的意见（报告书依法需要公众参与的，按法定程序开展）。':
    'Where an environmental impact report or report form is prepared, relevant EIA information shall be disclosed in accordance with law and the opinions of citizens, legal persons and other organizations shall be solicited (where public participation is required by law for reports, it shall be carried out under statutory procedures).',
  '报告书、报告表报有审批权的生态环境主管部门审批；审批部门自收到之日起60日内作出审批决定，不能作出决定的应告知建设单位，可延长，但最长不超过30日；国家规定需要保密的除外。':
    'Reports and report forms are submitted for approval to the ecological environment authority with approval authority; the approving authority shall make an approval decision within 60 days of receipt, and if it cannot do so shall inform the project owner; the period may be extended by no more than 30 days, except where national provisions require confidentiality.',
  '排查是否存在不予批准的法定情形（选址布局规模违反法律法规和规划、区域环境质量不达标且措施不足、污染防治措施不能确保达标、未针对原有环境问题提出措施、环评文件存在严重质量问题等）。':
    'Check whether any statutory ground for refusal of approval exists (site selection, layout or scale violating laws, regulations or plans; regional environmental quality failing to meet standards with insufficient measures; pollution prevention measures unable to ensure compliance; failure to propose measures for existing environmental problems; serious quality problems in the EIA documents; etc.).',
  '项目性质、规模、地点、采用的生产工艺或污染防治生态保护措施发生重大变动的，应重新报批环评文件。':
    'Where the project\'s nature, scale, location, production process, or pollution prevention and ecological protection measures undergo a major change, the EIA documents shall be resubmitted for approval.',
  '环评文件自批准之日起超过五年方决定开工建设的，应报原审批部门重新审核。':
    'Where a decision to commence construction is made more than five years after the EIA documents are approved, they shall be submitted to the original approving authority for re-examination.',
  '建设过程中落实环评文件及批复要求，防止、减少环境污染和生态破坏；建设项目需要配套建设的环境保护设施，必须与主体工程同时设计、同时施工、同时投产使用。':
    'Implement the EIA documents and approval requirements during construction to prevent and reduce environmental pollution and ecological damage; supporting environmental protection facilities must be designed, constructed and put into use simultaneously with the main works.',
  '编制环境影响报告书、报告表的建设项目，其配套建设的环境保护设施经验收合格后，方可投入生产或者使用；不得在验收中弄虚作假。':
    'For construction projects requiring an environmental impact report or report form, production or use may commence only after the supporting environmental protection facilities pass acceptance; falsification in acceptance is prohibited.',
  '项目建设、运行过程中产生不符合经审批环评文件情形的，依法开展环境影响后评价并落实改进措施。':
    'Where circumstances inconsistent with the approved EIA documents arise during construction or operation, carry out post-evaluation of environmental impacts in accordance with law and implement improvement measures.',
  '生态环境法典第95条': 'Ecological Environment Code, Article 95',
  '生态环境法典第96条、第98条': 'Ecological Environment Code, Articles 96 and 98',
  '生态环境法典相关公众参与规定': 'Ecological Environment Code provisions on public participation',
  '生态环境法典第102条': 'Ecological Environment Code, Article 102',
  '生态环境法典第105条': 'Ecological Environment Code, Article 105',
  '生态环境法典第106条': 'Ecological Environment Code, Article 106',
  '生态环境法典第109条': 'Ecological Environment Code, Article 109',
  '生态环境法典第120条': 'Ecological Environment Code, Article 120',
  '生态环境法典及建设项目环境保护管理规定': 'Ecological Environment Code and provisions on environmental protection of construction projects',
  '未提供 projectCategory：请先对照《建设项目环境影响评价分类管理名录》确定应编制报告书、报告表还是填报登记表；不得仅凭本清单直接开工。':
    'projectCategory not provided: first check the Catalogue for the Classified Management of Environmental Impact Assessments of Construction Projects to determine whether an environmental impact report, an environmental impact report form or an environmental impact registration form is required; do not start construction based on this checklist alone.',
  '改建、扩建和技术改造项目：环评文件应对原有环境污染和生态破坏提出有效防治措施，并注意“以新带老”。':
    'Reconstruction, expansion and technical transformation projects: the EIA documents should propose effective measures to prevent and control existing environmental pollution and ecological damage, and should address existing problems together with new ones (“new-with-old” remediation).',
  '位于或邻近生态保护红线、自然保护地、饮用水水源保护区等敏感区域的，应重点核查选址准入和禁止性规定，并按规定强化生态保护和污染防治措施。':
    'Where a project is located in or near sensitive areas such as ecological conservation red lines, protected natural areas or drinking water source protection areas, site selection admissibility and prohibitions should be checked with particular care, and ecological protection and pollution prevention measures should be strengthened as required.',
  '未依法报批或重新报批环评文件擅自开工建设的，将被责令停止建设并处罚款（报告书项目20万–100万元、情节严重100万–1000万元；报告表项目10万–50万元、情节严重50万–500万元），可责令恢复原状；拒不执行停止建设决定的，可依法拘留。':
    'Commencing construction without submitting or resubmitting EIA documents for approval as required by law will result in an order to stop construction and a fine (report projects: CNY 200,000–1,000,000, or CNY 1,000,000–10,000,000 in serious cases; report-form projects: CNY 100,000–500,000, or CNY 500,000–5,000,000 in serious cases); restoration to the original state may be ordered, and detention may be imposed in accordance with law for refusing to comply with the order to stop construction.',

  /* ---- permit_checklist ---- */
  '排污许可合规清单': 'Pollutant Discharge Permit Compliance Checklist',
  '重点管理': 'Key management',
  '简化管理': 'Simplified management',
  '排污登记': 'Pollutant discharge registration',
  '申领': 'Application',
  '运行': 'Operation',
  '报告': 'Reporting',
  '登记': 'Registration',
  '变更': 'Changes',
  '监督': 'Supervision',
  '按规定申请取得排污许可证；未取得排污许可证的，不得排放污染物。':
    'Apply for and obtain a pollutant discharge permit as required; no pollutants may be discharged without a pollutant discharge permit.',
  '按排污许可证载明的污染物排放种类、浓度、排放量、排放去向、自行监测、台账记录、执行报告等要求运行管理。':
    'Operate and manage in accordance with the pollutant discharge categories, concentrations, quantities, discharge destinations, self-monitoring, ledger records and execution reports specified in the pollutant discharge permit.',
  '依法安装、使用污染物排放自动监测设备，并与生态环境主管部门监控设备联网；保证设备正常运行，发现数据异常及时报告、检查、修复。':
    'Install and use automatic pollutant discharge monitoring equipment in accordance with law and connect it to the monitoring platform of the ecological environment authority; ensure normal operation and promptly report, inspect and repair any data anomalies.',
  '按国家有关规定和监测规范对所排放污染物开展自行监测并保存原始记录；建立环境管理台账记录制度，台账保存期限不得少于五年。':
    'Carry out self-monitoring of discharged pollutants in accordance with national provisions and monitoring specifications and keep original records; establish an environmental management ledger system, with ledgers kept for at least five years.',
  '如实报告污染物排放行为、排放浓度、排放量等，落实执行报告要求。':
    'Truthfully report pollutant discharge activities, concentrations and quantities, and fulfil execution report requirements.',
  '按规定填报排污登记表，实行排污登记管理。':
    'Fill in the pollutant discharge registration form as required and implement pollutant discharge registration management.',
  '留意排污许可证五年有效期；需要延续、变更许可证或出现新建、改建、扩建排放污染物项目等法定重新申请情形的，应按规定及时办理相应手续。':
    'Note the five-year validity period of the pollutant discharge permit; where renewal or amendment is needed, or statutory re-application circumstances arise such as new construction, reconstruction or expansion of pollutant-discharging projects, complete the corresponding formalities promptly as required.',
  '依法接受生态环境主管部门监督检查，如实反映情况、提供资料。':
    'Accept supervision and inspection by the ecological environment authority in accordance with law, and truthfully report the situation and provide materials.',
  '生态环境法典第174–181条': 'Ecological Environment Code, Articles 174–181',
  '生态环境法典第182条': 'Ecological Environment Code, Article 182',
  '生态环境法典第183条': 'Ecological Environment Code, Article 183',
  '生态环境法典第184条': 'Ecological Environment Code, Article 184',
  '生态环境法典第185条': 'Ecological Environment Code, Article 185',
  '生态环境法典第186条': 'Ecological Environment Code, Article 186',
  '生态环境法典相关监督检查规定': 'Ecological Environment Code provisions on supervision and inspection',
  '未取得排污许可证排放污染物、超过许可排放浓度或许可排放量排放污染物的，均属违法行为，可能被责令改正、限制生产或停产整治，并处罚款。':
    'Discharging pollutants without a pollutant discharge permit, or exceeding the permitted discharge concentration or quantity, is unlawful and may result in an order to correct, restricted production or suspension for rectification, and a fine.',
  '排污单位适用类别应以固定污染源排污许可分类管理名录和主管部门认定为准。':
    'The applicable management category of a discharging unit is subject to the classified management catalogue for pollutant discharge permits of stationary pollution sources and the determination of the competent authority.',

  /* ---- solid_waste_checklist ---- */
  '固体废物 / 危险废物合规清单': 'Solid Waste / Hazardous Waste Compliance Checklist',
  '识别与计划': 'Identification and planning',
  '收集贮存': 'Collection and storage',
  '转移': 'Transfer',
  '利用处置': 'Utilization and disposal',
  '经营许可': 'Operating permit',
  '应急': 'Emergency preparedness',
  '一般工业固废': 'General industrial solid waste',
  '开展固体废物危险特性识别，对属于危险废物的依法制定危险废物管理计划并申报相关信息。':
    'Identify the hazardous characteristics of solid waste; for waste determined to be hazardous, formulate a hazardous waste management plan and report relevant information in accordance with law.',
  '按规定设置危险废物识别标志，建立危险废物管理台账，如实记录有关信息。':
    'Set up hazardous waste identification signs as required, establish a hazardous waste management ledger and truthfully record relevant information.',
  '按照危险废物贮存污染控制标准建设、管理贮存设施和场所，分类收集、分区贮存，防止扬散、流失、渗漏或其他环境污染。':
    'Construct and manage storage facilities and sites in accordance with the pollution control standards for hazardous waste storage; collect by category and store by area to prevent scattering, loss, leakage and other environmental pollution.',
  '转移危险废物的，按规定填写、运行危险废物转移联单，核实承接方资质并依法办理转移手续。':
    'When transferring hazardous waste, fill in and operate the hazardous waste transfer manifest as required, verify the qualification of the receiving party and complete transfer formalities in accordance with law.',
  '委托有许可证的单位收集、贮存、利用、处置危险废物，签订书面合同，核实其经营许可证范围和有效期。':
    'Commission a licensed unit to collect, store, utilize or dispose of hazardous waste, sign a written contract, and verify the scope and validity of its operating permit.',
  '从事收集、贮存、利用、处置危险废物经营活动的，应依法申请取得危险废物经营许可证；禁止无许可证或者未按照许可证规定从事经营活动。':
    'Engaging in the collection, storage, utilization or disposal of hazardous waste as a business requires a hazardous waste operating permit obtained in accordance with law; operating without a permit or outside the permit conditions is prohibited.',
  '制定危险废物意外事故防范措施和应急预案，并向生态环境主管部门备案；发生事故时立即采取措施并报告。':
    'Formulate preventive measures and contingency plans for hazardous waste accidents and file them with the ecological environment authority; take immediate measures and report when an accident occurs.',
  '对一般工业固体废物，依法履行分类收集、贮存、运输、利用处置义务，不得擅自倾倒、堆放、丢弃、遗撒。':
    'For general industrial solid waste, perform the obligations of classified collection, storage, transport, utilization and disposal in accordance with law; unauthorized dumping, piling, discarding or scattering is prohibited.',
  '生态环境法典第1172条': 'Ecological Environment Code, Article 1172',
  '生态环境法典第1173条、第1175条': 'Ecological Environment Code, Articles 1173 and 1175',
  '生态环境法典第1175条': 'Ecological Environment Code, Article 1175',
  '生态环境法典及危险废物贮存污染控制标准': 'Ecological Environment Code and the pollution control standards for hazardous waste storage',
  '生态环境法典及危险废物转移管理办法': 'Ecological Environment Code and the Measures for the Administration of Hazardous Waste Transfer',
  '生态环境法典及危险废物经营许可证管理办法': 'Ecological Environment Code and the Measures for the Administration of Hazardous Waste Operating Permits',
  '生态环境法典及突发环境事件应急管理规定': 'Ecological Environment Code and provisions on emergency management of sudden environmental incidents',
  '生态环境法典相关固体废物污染防治规定': 'Ecological Environment Code provisions on solid waste pollution prevention and control',
  '未按规定设置危险废物识别标志、建立管理台账、运行转移联单等，可处5万元以上20万元以下罚款；拒不改正的，处20万元以上100万元以下罚款。':
    'Failure to set up hazardous waste identification signs, keep management ledgers or operate transfer manifests as required may result in a fine of CNY 50,000 to CNY 200,000; if refused to correct, CNY 200,000 to CNY 1,000,000.',
  '无许可证从事收集、贮存、利用、处置危险废物经营活动的，可处20万元以上500万元以下罚款，具体按法典第1175条及相关条款适用。':
    'Engaging in the collection, storage, utilization or disposal of hazardous waste without a permit may result in a fine of CNY 200,000 to CNY 5,000,000, applied in accordance with Article 1175 and related provisions of the Code.',
  '未说明企业是否产生或经营危险废物：请先对照《国家危险废物名录》和环评文件识别废物属性，本清单仅作一般性指引。':
    'Not stated whether the enterprise generates or handles hazardous waste: first identify waste characteristics against the National Catalogue of Hazardous Wastes and the EIA documents; this checklist is general guidance only.',
  '《国家危险废物名录》': 'National Catalogue of Hazardous Wastes',

  /* ---- emergency_response_checklist ---- */
  '突发环境事件应急管理清单': 'Sudden Environmental Incident Emergency Management Checklist',
  '一般': 'General',
  '较大': 'Relatively major',
  '重大': 'Major',
  '预防': 'Prevention',
  '响应': 'Response',
  '事后': 'Post-incident',
  '责任': 'Liability',
  '开展突发环境事件风险评估，识别环境风险源和风险防控措施，编制（或修订）突发环境事件应急预案。':
    'Carry out risk assessment for sudden environmental incidents, identify environmental risk sources and risk prevention and control measures, and prepare (or revise) a contingency plan for sudden environmental incidents.',
  '按规定将应急预案报生态环境主管部门备案，并按规定公开或告知周边可能受影响的居民和单位。':
    'File the contingency plan with the ecological environment authority as required, and disclose or notify surrounding residents and entities that may be affected as required.',
  '配备必要的环境应急装备、物资和设施，建立环境应急队伍，开展环境应急培训和演练，并做好记录。':
    'Equip necessary environmental emergency equipment, supplies and facilities, establish an environmental emergency response team, conduct training and drills, and keep records.',
  '落实环境风险防控设施和措施，确保事故废水、消防水等得到有效收集和处置，防止污染物进入外环境。':
    'Implement environmental risk prevention and control facilities and measures, ensure that accident wastewater, firefighting water and the like are effectively collected and treated, and prevent pollutants from entering the external environment.',
  '发生或可能发生突发环境事件时，立即启动应急预案，采取切断污染源、控制扩散等措施，并按规定向生态环境主管部门和其他有关部门报告。':
    'When a sudden environmental incident occurs or may occur, immediately activate the contingency plan, take measures such as cutting off pollution sources and controlling spread, and report to the ecological environment authority and other relevant departments as required.',
  '事件处置结束后开展环境损害评估与原因分析，对应急预案和风险防控措施进行修订完善。':
    'After the incident is handled, carry out environmental damage assessment and cause analysis, and revise and improve the contingency plan and risk prevention and control measures.',
  '未按规定制定风险防范措施和应急预案并备案等，可能被责令改正、处罚款（相关罚则金额区间约1万–10万元，逾期不改可提高），并可能被责令停产整治。':
    'Failure to formulate risk prevention measures and a contingency plan and file them as required may result in an order to correct and a fine (the relevant fine ranges are about CNY 10,000–100,000 and may be increased for continued non-compliance), and suspension for rectification may be ordered.',
  '生态环境法典第123条及突发环境事件应急管理规定': 'Ecological Environment Code, Article 123, and provisions on emergency management of sudden environmental incidents',
  '突发环境事件应急管理规定': 'Provisions on Emergency Management of Sudden Environmental Incidents',
  '生态环境法典相关罚则（以法典第12章具体条文为准）': 'Ecological Environment Code penalty provisions (subject to the specific articles of Chapter 12 of the Code)',
  '较大、重大环境风险企业通常需按更严格的要求开展风险评估、备案和演练；具体频次和备案层级以属地生态环境主管部门要求为准。':
    'Enterprises with relatively major or major environmental risk are generally subject to stricter requirements for risk assessment, filing and drills; specific frequencies and filing levels are subject to the requirements of the local ecological environment authority.',
  '涉及危险化学品、尾矿库、危险废物、辐射等特殊风险源的，还应执行相应专项规定。':
    'Where special risk sources such as hazardous chemicals, tailings ponds, hazardous waste or radiation are involved, the corresponding special provisions also apply.',
});
Object.assign(S, {
  /* ---- standard names ---- */
  'GB 3095-2026《环境空气质量标准》': 'GB 3095-2026 Ambient Air Quality Standards',
  'GB 3838-2002《地表水环境质量标准》': 'GB 3838-2002 Environmental Quality Standards for Surface Water',
  'GB 8978-1996《污水综合排放标准》': 'GB 8978-1996 Integrated Wastewater Discharge Standard',
  'GB 12348-2008《工业企业厂界环境噪声排放标准》': 'GB 12348-2008 Emission Standard for Industrial Enterprises Noise at Boundary',
  'HJ 633-2026《环境空气质量指数（AQI）技术规定》': 'HJ 633-2026 Technical Regulation for Ambient Air Quality Index (AQI)',
  'GB/T 18883-2022《室内空气质量标准》': 'GB/T 18883-2022 Indoor Air Quality Standard',
  'GB/T 14848-2017《地下水质量标准》': 'GB/T 14848-2017 Standard for Groundwater Quality',
  '《国家危险废物名录（2025年版）》': 'National Catalogue of Hazardous Wastes (2025 Edition)',
  '《国家危险废物名录（2025年版）》完整文本': 'the full text of the National Catalogue of Hazardous Wastes (2025 Edition)',
  '年均': 'annual average',
  '年平均': 'annual average',
  '24小时': '24-hour',
  '1小时': '1-hour',
  '8小时': '8-hour',
  '过渡阶段': 'Transitional phase',
  '全面实施': 'Full implementation',
  '日报': 'daily report',
  '实时报': 'real-time report',

  /* ---- air_quality_check ---- */
  '环境空气浓度达标判定': 'Ambient Air Concentration Compliance Determination',
  '过渡阶段为2026年版标准实施之日起至2030年12月31日；自2031年1月1日起全国范围内实施表1规定的最终浓度限值。':
    'The transitional phase runs from the effective date of the 2026 standard to 2030-12-31; from 2031-01-01, the final concentration limits in Table 1 apply nationwide.',
  '本表为GB 3095-2026表1基本项目六项污染物的一级、二级浓度限值。2026版不再列TSP。实际达标评价还须遵守HJ 663、数据有效性及点位代表性等规定；本工具仅对照单次监测值。地方标准更严的从其规定。':
    'This table sets out the Class I and Class II concentration limits for the six basic pollutants in Table 1 of GB 3095-2026. The 2026 edition no longer includes TSP. Actual compliance assessment must also follow HJ 663, data validity, monitoring-point representativeness and other provisions; this tool only compares a single measured value. Stricter local standards prevail.',

  /* ---- surface_water_quality_check ---- */
  '地表水水质达标判定': 'Surface Water Quality Compliance Determination',
  '按水域功能划分为 I–V 类；本表仅含部分基本项目。总磷需区分河流与湖库；溶解氧 I 类另有“饱和率≥90%”情形，本工具按浓度限值 7.5 mg/L 判断。水温、粪大肠菌群等指标的单位与限值请以标准原文为准。':
    'Water bodies are classified into Classes I–V by designated use; this table covers only some basic items. Total phosphorus is differentiated between rivers and lakes/reservoirs; for dissolved oxygen, Class I also allows a “saturation rate ≥90%” condition, while this tool applies the concentration limit of 7.5 mg/L. For the units and limits of water temperature, fecal coliforms and other indicators, refer to the original standard.',
  'pH 为区间限值（6–9）。': 'The pH limit is a range (6–9). ',
  '单指标类别仅是初步判定，水体功能类别需按全部指标中最差类别确定。':
    'The single-indicator class is only a preliminary determination; the functional class of a water body must be determined by the worst class among all indicators.',
  'GB 3838-2002 的现行有效性和修订情况请以生态环境部最新公告为准。':
    'For the current validity and amendments of GB 3838-2002, refer to the latest announcements of the Ministry of Ecology and Environment.',
  '劣V类（pH超出6–9）': 'Worse than Class V (pH outside 6–9)',
  '符合V类及以上': 'Class V or better',
  '劣V类': 'Worse than Class V',
  'pH': 'pH',
  '溶解氧': 'Dissolved oxygen',
  '高锰酸盐指数': 'Permanganate index',
  '氨氮': 'Ammonia nitrogen',
  '总磷': 'Total phosphorus',
  '总磷(湖库)': 'Total phosphorus (lakes/reservoirs)',
  '石油类': 'Petroleum hydrocarbons',
  '挥发酚': 'Volatile phenols',
  '粪大肠菌群': 'Fecal coliforms',
  '化学需氧量': 'Chemical oxygen demand (COD)',
  '生化需氧量': 'Biochemical oxygen demand (BOD5)',
  '悬浮物': 'Suspended solids (SS)',
  '动植物油': 'Animal and vegetable oils',
  '色度': 'Colority',

  /* ---- wastewater_discharge_check ---- */
  '污水排放达标判定': 'Wastewater Discharge Compliance Determination',
  'COD': 'COD',
  'BOD5': 'BOD5',
  'SS': 'SS',
  '本表为1998年1月1日起建设的单位适用的部分水污染物最高允许排放浓度（一级/二级/三级）。行业排放标准（如电镀、造纸、化工、城镇污水处理厂等）优先于综合排放标准；排入不同保护级别水域或不同污水处理设施时对应级别不同，请结合环评批复、排污许可证及地方标准确认。':
    'This table lists the maximum permissible discharge concentrations of selected water pollutants (Grades I/II/III) for units constructed on or after 1998-01-01. Industry discharge standards (e.g. electroplating, papermaking, chemicals, urban wastewater treatment plants) take precedence over the integrated standard; different grades apply depending on the protection class of the receiving water or the receiving treatment facility; confirm in light of the EIA approval, pollutant discharge permit and local standards.',
  'GB 8978-1996 的现行有效性和修订情况请以生态环境部最新公告为准。':
    'For the current validity and amendments of GB 8978-1996, refer to the latest announcements of the Ministry of Ecology and Environment.',
  'GB 8978-1996 是否仍现行有效及限值调整，请以生态环境部最新公告为准。':
    'For whether GB 8978-1996 remains in force and for any adjusted limits, refer to the latest announcements of the Ministry of Ecology and Environment.',
  '本工具仅按 GB 8978-1996 表4相应级别限值作直接比较。':
    'This tool only performs a direct comparison with the corresponding grade limits in Table 4 of GB 8978-1996. ',
  '以标准原文为准': 'subject to the original standard text',

  /* ---- noise_emission_check ---- */
  '工业企业厂界环境噪声达标判定': 'Industrial Enterprise Boundary Noise Compliance Determination',
  '昼间': 'daytime',
  '夜间': 'night-time',
  '0类：康复疗养区等特别需要安静的区域': 'Class 0: convalescent and recuperation areas and other areas requiring special quiet',
  '1类：以居民住宅、医疗卫生、文化教育、科研设计、行政办公为主要功能，需要保持安静的区域': 'Class 1: areas whose main functions are residential housing, healthcare, cultural and educational facilities, scientific research and design, and administrative offices, requiring quiet',
  '2类：以商业金融、集市贸易为主要功能，或者居住、商业、工业混杂，需要维护住宅安静的区域': 'Class 2: areas whose main functions are commercial and financial activities or markets and trade, or mixed residential, commercial and industrial areas requiring residential quiet',
  '3类：以工业生产、仓储物流为主要功能，需要防止工业噪声对周围环境产生严重影响的区域': 'Class 3: areas whose main functions are industrial production, warehousing and logistics, where industrial noise must be prevented from seriously affecting the surrounding environment',
  '4类：交通干线两侧一定距离之内，需要防止交通噪声对周围环境产生严重影响的区域': 'Class 4: areas within a certain distance of both sides of major traffic arteries, where traffic noise must be prevented from seriously affecting the surrounding environment',
  'GB 12348-2008 的现行有效性和修订情况请以生态环境部最新公告为准。':
    'For the current validity and amendments of GB 12348-2008, refer to the latest announcements of the Ministry of Ecology and Environment.',
  '限值适用于工业企业噪声排放源位于噪声敏感建筑物一侧厂界外1m处；夜间频发噪声最大声级超过限值的幅度不得高于10 dB(A)，夜间偶发噪声不得高于15 dB(A)。夜间指22:00至次日6:00（地方另有规定除外）；频发/偶发噪声的定义、结构传播固定设备室内噪声限值等请以标准原文为准。':
    'The limits apply at a point 1 m outside the enterprise boundary on the side facing noise-sensitive buildings where the industrial noise source is located; at night, the maximum sound level of frequent noise may not exceed the limit by more than 10 dB(A), and that of occasional noise by more than 15 dB(A). Night-time means 22:00 to 6:00 the next day (unless local provisions provide otherwise); for the definitions of frequent/occasional noise and indoor limits for structural noise from fixed equipment, refer to the original standard.',
  '本工具按': 'This tool directly compares the measurement with the ',
  '的': ' ',
  '限值直接比较。': ' limit. ',

  /* ---- env_law_search ---- */
  '环境法规要点检索': 'Environmental Law Key-Point Search',
  '最新环境法规（全部）': 'latest environmental laws (all)',
  '生态环境法典': 'Ecological Environment Code',
  '碳排放权交易管理暂行条例（2026年修订）': 'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision)',
  '要点库为结构化摘要，具体法律适用请以官方公布的法典、行政法规和配套规章原文为准。':
    'The key-point database contains structured summaries; for specific legal application, the officially published original texts of the Code, administrative regulations and supporting rules prevail.',
  '要点库未命中。请尝试更短的关键词（如“未批先建”“配额清缴”“自行监测”“危险废物”），或提供 source=code / carbon 限定来源。':
    'No match in the key-point database. Try shorter keywords (such as “未批先建” [construction without approval], “配额清缴” [allowance surrender], “自行监测” [self-monitoring], “危险废物” [hazardous waste]), or limit the source with source=code / carbon.',
  '官方来源：': 'Official sources:',
  '中国大陆': 'Mainland China',
  '欧盟': 'European Union',
  '美国': 'United States',
  '英国': 'United Kingdom',
  '日本': 'Japan',
  '加拿大': 'Canada',
  '澳大利亚': 'Australia',

  /* ---- air_quality_index ---- */
  '空气质量指数 AQI': 'Air Quality Index (AQI)',
  '各污染物分指数：': 'Sub-indices by pollutant:',
  'AQI≤50，无首要污染物': 'AQI ≤ 50, no primary pollutant',
  '首要污染物：': 'Primary pollutant: ',
  '（并列）': ' (tied)',
  '线性插值': 'linear interpolation',
  '标准注a上限': 'cap under Table 3 note a',
  '标准注b上限': 'cap under Table 3 note b',
  '超最高断点按500计': 'above the highest breakpoint, capped at 500',
  'SO2 1小时平均>800 μg/m³，表3注规定IAQI按200计': 'SO2 1-hour average >800 μg/m³; the Table 3 note specifies IAQI = 200',
  'O3 8小时平均>800 μg/m³，表3注规定IAQI按300计': 'O3 8-hour average >800 μg/m³; the Table 3 note specifies IAQI = 300',
  '浓度高于表3最高断点，AQI以500为上限': 'Concentration exceeds the highest breakpoint in Table 3; AQI is capped at 500',
  '一级': 'Level 1',
  '二级': 'Level 2',
  '三级': 'Level 3',
  '四级': 'Level 4',
  '五级': 'Level 5',
  '六级': 'Level 6',
  '优': 'Excellent',
  '良': 'Good',
  '轻度污染': 'Lightly polluted',
  '中度污染': 'Moderately polluted',
  '重度污染': 'Heavily polluted',
  '严重污染': 'Severely polluted',
  'AQI为日报/实时报发布指标，不等同于GB 3095达标评价。计算前浓度先按GB/T 8170修约（μg/m³取整数、CO取1位小数），IAQI按公式线性插值后一律向上进位取整。SO2 1小时平均>800 μg/m³时IAQI按200计；O3 8小时平均>800 μg/m³时IAQI按300计。AQI>50时IAQI最大的污染物为首要污染物，并列时并列首要污染物；AQI≤50无首要污染物。':
    'AQI is a daily/real-time reporting index and is not equivalent to compliance assessment under GB 3095. Before calculation, concentrations are rounded per GB/T 8170 (μg/m³ to integers, CO to 1 decimal place); IAQI is linearly interpolated and always rounded up. For SO2 1-hour average >800 μg/m³, IAQI is taken as 200; for O3 8-hour average >800 μg/m³, IAQI is taken as 300. When AQI >50, the pollutant with the highest IAQI is the primary pollutant (co-primary pollutants if tied); when AQI ≤50 there is no primary pollutant.',

  /* ---- indoor_air_check ---- */
  '室内空气质量评价': 'Indoor Air Quality Assessment',
  '夏季': 'summer',
  '冬季': 'winter',
  '所填指标均符合': 'All assessed indicators comply',
  '存在不符合项': 'Non-compliance exists',
  '低于下限': 'below the lower bound',
  '高于上限': 'above the upper bound',
  '采样时': 'at sampling',
  '设计/运行值': 'design/operating value',
  '1小时平均': '1-hour average',
  '8小时平均': '8-hour average',
  '24小时平均': '24-hour average',
  '撞击法/采样法': 'impaction/sampling method',
  '年平均（参考水平）': 'annual average (reference level)',
  '温度': 'Temperature',
  '相对湿度': 'Relative humidity',
  '风速': 'Wind speed',
  '新风量': 'Fresh air rate',
  '臭氧(O₃)': 'Ozone (O₃)',
  '二氧化氮(NO₂)': 'Nitrogen dioxide (NO₂)',
  '二氧化硫(SO₂)': 'Sulfur dioxide (SO₂)',
  '二氧化碳(CO₂)': 'Carbon dioxide (CO₂)',
  '一氧化碳(CO)': 'Carbon monoxide (CO)',
  '氨(NH₃)': 'Ammonia (NH₃)',
  '甲醛(HCHO)': 'Formaldehyde (HCHO)',
  '苯(C₆H₆)': 'Benzene (C₆H₆)',
  '甲苯(C₇H₈)': 'Toluene (C₇H₈)',
  '二甲苯(C₈H₁₀)': 'Xylene (C₈H₁₀)',
  '总挥发性有机化合物(TVOC)': 'Total volatile organic compounds (TVOC)',
  '三氯乙烯(C₂HCl₃)': 'Trichloroethylene (C₂HCl₃)',
  '四氯乙烯(C₂Cl₄)': 'Tetrachloroethylene (C₂Cl₄)',
  '苯并[a]芘(BaP，可吸入颗粒物中)': 'Benzo[a]pyrene (BaP, in inhalable particulate matter)',
  '可吸入颗粒物(PM₁₀)': 'Inhalable particulate matter (PM₁₀)',
  '细颗粒物(PM₂.₅)': 'Fine particulate matter (PM₂.₅)',
  '细菌总数': 'Total bacteria count',
  '氡(²²²Rn)': 'Radon (²²²Rn)',
  'm³/(h·人)': 'm³/(h·person)',
  '适用于住宅和办公建筑物，其他室内环境参照执行；为推荐性国家标准。建设工程竣工验收应另按GB 50325-2020及地方现行要求，不能混用两套限值。本工具只对用户填写的指标做单项判定，未填写指标不视为合格；全项合格结论须满足全部指标及规范采样、检测条件。':
    'Applies to residential and office buildings; other indoor environments may refer to it. It is a recommended national standard. Completion acceptance of construction projects should separately follow GB 50325-2020 and applicable local requirements; the two sets of limits must not be mixed. This tool only makes single-indicator determinations for the indicators entered; indicators not entered are not deemed compliant. An overall compliant conclusion requires all indicators and compliant sampling and testing conditions.',

  /* ---- groundwater_quality_check ---- */
  '地下水质量单指标分类': 'Groundwater Quality Single-Indicator Classification',
  '无量纲': 'dimensionless',
  '总硬度（以CaCO₃计）': 'Total hardness (as CaCO₃)',
  '溶解性总固体': 'Total dissolved solids',
  '硫酸盐': 'Sulfate',
  '氯化物': 'Chloride',
  '铁': 'Iron',
  '锰': 'Manganese',
  '氨氮（以N计）': 'Ammonia nitrogen (as N)',
  '亚硝酸盐（以N计）': 'Nitrite (as N)',
  '硝酸盐（以N计）': 'Nitrate (as N)',
  '氟化物': 'Fluoride',
  '挥发酚类（以苯酚计）': 'Volatile phenols (as phenol)',
  '耗氧量（CODMn法，以O₂计）': 'Oxygen demand (CODMn, as O₂)',
  '钠': 'Sodium',
  '氰化物': 'Cyanide',
  '总大肠菌群': 'Total coliforms',
  '菌落总数': 'Total colony count',
  'pH在6.5～8.5，处于I、II、III类相同区间，单凭pH不能区分I/II/III类':
    'pH is 6.5–8.5, within the identical range for Classes I, II and III; pH alone cannot distinguish among Classes I, II and III.',
  'pH在5.5～6.5（不含6.5）或8.5～9.0（含9.0），为IV类':
    'pH is 5.5–6.5 (excluding 6.5) or 8.5–9.0 (including 9.0), which is Class IV.',
  'pH<5.5或pH>9.0，为V类': 'pH <5.5 or pH >9.0, which is Class V.',
  '按地下水质量指标将地下水分为I～V类，I类最优、V类最差。本工具仅覆盖表1常规指标中的常用部分，未包含微生物、毒理学有机物、非常规指标及放射性指标；不宜仅凭本结果出具全项评价。2024年12月发布的GB/T 14848—2024仅为征求意见稿，未替代2017版。':
    'Groundwater is classified into Classes I–V by quality indicators, with Class I the best and Class V the worst. This tool covers only commonly used conventional indicators in Table 1 and does not include microbiological, toxicological organic, unconventional or radioactive indicators; a full assessment should not be issued on this result alone. GB/T 14848—2024, released in 2024-12, is only a draft for comments and has not replaced the 2017 edition.',

  /* ---- hazardous_waste_lookup ---- */
  '危险废物名录查询': 'Hazardous Waste Catalogue Lookup',
  '查询代码：': 'Queried code: ',
  '查询关键词：': 'Query keyword: ',
  '行业来源：': 'Industry source: ',
  '废物描述：': 'Waste description: ',
  '危险特性：': 'Hazardous characteristics: ',
  '非特定行业': 'Non-specific industry',
  '金属表面处理及热处理加工': 'Metal surface treatment and heat treatment processing',
  '毒性': 'Toxicity',
  '腐蚀性': 'Corrosivity',
  '易燃性': 'Ignitability',
  '反应性': 'Reactivity',
  '感染性': 'Infectivity',
  '未标注': 'not specified',
  '名录按“行业来源—废物代码—危险废物”匹配。本工具仅摘录常见条目，不能覆盖全部名录；检索不到不等于不属于危险废物。类别以“HW+两位数字”表示。列入附录《危险废物豁免管理清单》的，在所列豁免环节、满足豁免条件时，可按豁免内容管理。危险特性：T毒性、C腐蚀性、I易燃性、R反应性、In感染性。':
    'The catalogue is matched by “industry source – waste code – hazardous waste”. This tool includes only selected common entries and does not cover the full catalogue; not being found does not mean the waste is not hazardous waste. Categories are shown as “HW + two digits”. Wastes listed in the appendix “List of Hazardous Wastes Exempt from Management” may be managed according to the exemption content in the listed exempt stages and when the exemption conditions are met. Hazard characteristics: T Toxicity, C Corrosivity, I Ignitability, R Reactivity, In Infectivity.',
  '未命中。可换用更短关键词（如“废机油”“漆渣”“废活性炭”“废铅蓄电池”），或直接查阅《国家危险废物名录（2025年版）》；检索不到不等于不属于危险废物。':
    'No match found. Try a shorter keyword (such as “废机油” [waste engine oil], “漆渣” [paint sludge], “废活性炭” [spent activated carbon], “废铅蓄电池” [waste lead-acid batteries]), or consult the National Catalogue of Hazardous Wastes (2025 Edition) directly; not being found does not mean the waste is not hazardous waste.',
  '结果为关键词/代码初筛，最终危险废物类别、代码及是否适用豁免管理，须结合产生行业、具体工艺、物质特性和名录原文确认。':
    'The result is an initial keyword/code screening; the final hazardous waste category, code and applicability of exemption management must be confirmed in light of the generating industry, specific process, material properties and the original catalogue text.',
  'HW08 废矿物油与含矿物油废物': 'HW08 Waste mineral oils and mineral-oil-containing wastes',
  'HW09 油/水、烃/水混合物或者乳化液': 'HW09 Oil/water, hydrocarbon/water mixtures or emulsions',
  'HW12 染料、涂料废物': 'HW12 Dye and coating wastes',
  'HW13 有机树脂类废物': 'HW13 Organic resin wastes',
  'HW17 表面处理废物': 'HW17 Surface treatment wastes',
  'HW29 含汞废物': 'HW29 Mercury-containing wastes',
  'HW31 含铅废物': 'HW31 Lead-containing wastes',
  'HW34 废酸': 'HW34 Waste acids',
  'HW35 废碱': 'HW35 Waste alkalis',
  'HW49 其他废物': 'HW49 Other wastes',
});
Object.assign(S, {
  /* ---- hazardous waste catalogue descriptions (2025 edition excerpt) ---- */
  '含油废水处理中隔油、气浮、沉淀等处理过程中产生的浮油、浮渣和污泥（不包括废水生化处理污泥）':
    'Floating oil, scum and sludge generated during oil separation, air flotation, sedimentation and similar treatment of oily wastewater (excluding sludge from biological wastewater treatment)',
  '车辆、轮船及其他机械维修过程中产生的废发动机油、制动器油、自动变速器油、齿轮油等废润滑油':
    'Waste lubricating oils such as used engine oil, brake fluid, automatic transmission fluid and gear oil generated during maintenance and repair of vehicles, ships and other machinery',
  '使用工业齿轮油进行机械设备润滑过程中产生的废润滑油':
    'Waste lubricating oil generated when industrial gear oil is used to lubricate mechanical equipment',
  '液压设备维护、更换和拆解过程中产生的废液压油':
    'Waste hydraulic oil generated during maintenance, replacement and dismantling of hydraulic equipment',
  '变压器维护、更换和拆解过程中产生的废变压器油':
    'Waste transformer oil generated during maintenance, replacement and dismantling of transformers',
  '其他生产、销售、使用过程中产生的废矿物油及沾染矿物油的废弃包装物':
    'Waste mineral oil generated in other production, sales and use processes, and discarded packaging contaminated with mineral oil',
  '使用切削油或者切削液进行机械加工过程中产生的油/水、烃/水混合物或者乳化液':
    'Oil/water or hydrocarbon/water mixtures or emulsions generated during machining with cutting oil or cutting fluid',
  '其他工艺过程中产生的废弃的油/水、烃/水混合物或者乳化液':
    'Discarded oil/water or hydrocarbon/water mixtures or emulsions generated in other processes',
  '使用油漆（不包括水性漆）、有机溶剂进行喷漆、上漆过程中过喷漆雾湿法捕集产生的漆渣，以及喷涂工位和管道清理过程产生的落地漆渣':
    'Paint sludge from wet capture of overspray paint mist during spraying and painting with paint (excluding water-based paint) or organic solvents, and paint sludge falling to the ground during cleaning of spray stations and pipes',
  '使用酸、碱或者有机溶剂清洗容器设备过程中剥离下的废油漆、废染料、废涂料':
    'Waste paint, dyes and coatings stripped during cleaning of containers and equipment with acids, alkalis or organic solvents',
  '生产、销售及使用过程中产生的失效、变质、不合格、淘汰、伪劣的油墨、染料、颜料、油漆（不包括水性漆）':
    'Expired, deteriorated, non-conforming, obsolete or substandard inks, dyes, pigments and paints (excluding water-based paint) generated in production, sales and use',
  '废弃的粘合剂和密封剂（不包括水基型和热熔型粘合剂和密封剂）':
    'Discarded adhesives and sealants (excluding water-based and hot-melt adhesives and sealants)',
  '湿法冶金、表面处理和制药行业重金属、抗生素提取、分离过程产生的废弃离子交换树脂，以及工业废水处理过程产生的废弃离子交换树脂':
    'Discarded ion-exchange resins from extraction and separation of heavy metals and antibiotics in hydrometallurgy, surface treatment and pharmaceuticals, and discarded ion-exchange resins from industrial wastewater treatment',
  '使用锌和电镀化学品进行镀锌产生的废槽液、槽渣和废水处理污泥':
    'Spent bath solutions, bath residues and wastewater treatment sludge from zinc plating with zinc and electroplating chemicals',
  '使用镍和电镀化学品进行镀镍产生的废槽液、槽渣和废水处理污泥':
    'Spent bath solutions, bath residues and wastewater treatment sludge from nickel plating with nickel and electroplating chemicals',
  '金属或塑料表面酸（碱）洗、除油、除锈、洗涤、磷化、出光、化抛工艺产生的废腐蚀液、废洗涤液、废槽液、槽渣和废水处理污泥（不包括喷砂、磨光、抛光产生的粉尘）':
    'Spent etching solutions, spent washing solutions, spent bath solutions, bath residues and wastewater treatment sludge from acid (alkali) cleaning, degreasing, rust removal, washing, phosphating, brightening and chemical polishing of metal or plastic surfaces (excluding dust from sandblasting, grinding and polishing)',
  '生产、销售及使用过程中产生的废含汞荧光灯管及其他废含汞电光源，及废弃含汞电光源处理处置过程中产生的废荧光粉、废活性炭和废水处理污泥':
    'Discarded mercury-containing fluorescent tubes and other mercury-containing electric light sources from production, sales and use, and waste phosphor powder, spent activated carbon and wastewater treatment sludge from the treatment and disposal of discarded mercury-containing electric light sources',
  '生产、销售及使用过程中产生的废含汞温度计、废含汞血压计、废含汞真空表、废含汞压力计、废氧化汞电池和废汞开关，以及《关于汞的水俣公约》管控的其他废含汞非电子测量仪器':
    'Discarded mercury-containing thermometers, blood pressure meters, vacuum gauges and pressure gauges, spent mercuric oxide batteries and waste mercury switches from production, sales and use, and other discarded mercury-containing non-electronic measuring instruments controlled by the Minamata Convention on Mercury',
  '废铅蓄电池及废铅蓄电池拆解过程中产生的废铅板、废铅膏和酸液':
    'Waste lead-acid batteries and waste lead plates, lead paste and acid solution from their dismantling',
  '使用酸进行清洗产生的废酸液': 'Waste acid solution from cleaning with acid',
  '生产、销售及使用过程中产生的失效、变质、不合格、淘汰、伪劣的强酸性擦洗粉、清洁剂、污迹去除剂以及其他强酸性废酸液和酸渣':
    'Expired, deteriorated, non-conforming, obsolete or substandard strongly acidic scouring powders, detergents and stain removers, and other strongly acidic waste liquids and acid residues from production, sales and use',
  '使用碱进行清洗产生的废碱液': 'Waste alkali solution from cleaning with alkali',
  '使用碱进行氧化膜浸蚀产生的废碱液': 'Waste alkali solution from oxide film etching with alkali',
  '生产、销售及使用过程中产生的失效、变质、不合格、淘汰、伪劣的强碱性擦洗粉、清洁剂、污迹去除剂以及其他强碱性废碱液、固态碱和碱渣':
    'Expired, deteriorated, non-conforming, obsolete or substandard strongly alkaline scouring powders, detergents and stain removers, and other strongly alkaline waste liquids, solid alkali and alkali residues from production, sales and use',
  '烟气、VOCs治理过程（不包括餐饮行业油烟治理过程）产生的废活性炭，化学原料和化学制品脱色（不包括有机合成食品添加剂脱色）、除杂、净化过程产生的废活性炭（不包括900-405-06、772-005-18、261-053-29、265-002-29、384-003-29、387-001-29类危险废物）':
    'Spent activated carbon from flue gas and VOCs treatment (excluding cooking fume treatment in the catering industry), and spent activated carbon from decolorization (excluding decolorization of organically synthesized food additives), impurity removal and purification in the production of chemical raw materials and chemical products (excluding hazardous wastes of codes 900-405-06, 772-005-18, 261-053-29, 265-002-29, 384-003-29 and 387-001-29)',
  '含有或者沾染毒性、感染性危险废物的废弃的包装物、容器、过滤吸附介质':
    'Discarded packaging, containers and filter/adsorption media that contain or are contaminated with toxic or infectious hazardous waste',
  '废电路板（包括已拆除或者未拆除元器件的废弃电路板），及废电路板拆解过程产生的废弃的CPU、显卡、声卡、内存、含电解液的电容器、含金等贵金属的连接件':
    'Waste circuit boards (including discarded boards with or without components removed), and discarded CPUs, graphics cards, sound cards, memory modules, capacitors containing electrolyte and connectors containing gold or other precious metals from circuit board dismantling',
  '生产、研究、开发、教学、环境检测（监测）活动中，化学和生物实验室（不包含感染性医学实验室及医疗机构化验室）产生的含氰、氟、重金属无机废液及无机废液处理产生的残渣、残液，含矿物油、有机溶剂、甲醛有机废液，废酸、废碱，具有危险特性的残留样品，以及沾染上述物质的一次性实验用品、包装物（不包括按实验室管理要求清洗后的实验室用品和试剂包装物）、过滤吸附介质等':
    'In production, research, development, teaching and environmental testing (monitoring) activities, inorganic waste liquids containing cyanide, fluoride or heavy metals and residues and waste liquids from inorganic waste liquid treatment generated by chemical and biological laboratories (excluding infectious medical laboratories and hospital laboratories), organic waste liquids containing mineral oil, organic solvents or formaldehyde, waste acids and alkalis, residual samples with hazardous characteristics, and disposable laboratory supplies, packaging (excluding laboratory supplies and reagent packaging cleaned in accordance with laboratory management requirements) and filter/adsorption media contaminated with the above substances',

  /* ---- pipeline shell ---- */
  '项目环境合规流水线': 'Project Environmental Compliance Pipeline',
  '环境监测与碳核算流水线': 'Environmental Monitoring and Carbon Accounting Pipeline',
  '完成': 'Completed',
  '部分完成（存在失败步骤或缺失工具）': 'Partially completed (failed steps or missing tools)',
  '成功': 'OK',
  '失败': 'Failed',
  '跳过': 'Skipped',
  '工具缺失': 'Tool unavailable',
  '就绪': 'Ready',
  '缺少工具': 'Missing tools',
  '未完全就绪': 'Not fully ready',
  '（上游工具未返回可渲染文本）': '(The upstream tool returned no renderable text)',
  '（摘要已省略：请单独调用对应工具查看完整结果）':
    '(Summary omitted: call the corresponding tool separately to view the full result)',
  '…（摘要已截断，完整内容请单独调用对应工具或查看该步骤 value）':
    '…(Summary truncated; call the corresponding tool separately or check this step\'s value for the full content)',
  '流水线说明：': 'Pipeline notes:',
  '说明：本工具只检查工具注册情况，不执行任何评价。':
    'Note: this tool only checks tool registration and does not perform any assessment.',
  '【环境流水线就绪状态】': '[Environmental Pipeline Readiness Status]',
  '已注册环境类工具：': 'Registered environment tools: ',
  '（无）': '(none)',
  '需要：': 'Required: ',
  '缺失：': 'Missing: ',
  '提示：': 'Note: ',
  '执行顺序：环评→排污许可→危废查询（匹配结果用于填充固废清单的产生单位标志）→固废/危废清单→应急→碳核算→碳市场→法规检索；其余步骤为同一项目下的独立评估汇总。':
    'Execution order: EIA → pollutant discharge permit → hazardous waste lookup (its matches fill the generator flag of the solid waste checklist) → solid/hazardous waste checklist → emergency response → carbon accounting → carbon market → legal search; the remaining steps are independent assessments summarized for the same project.',
  '执行顺序：碳管理→污水/噪声排放→AQI（随后派生的空气达标判定）→地表水→地下水→室内空气→危废查询。各介质评价相互独立，流水线按固定顺序调用并汇总。':
    'Execution order: carbon management → wastewater/noise discharge → AQI (followed by derived air compliance determinations) → surface water → groundwater → indoor air → hazardous waste lookup. Evaluations for each medium are independent; the pipeline calls them in a fixed order and summarizes the results.',
  '危险废物查询未匹配到摘录库条目；检索不到不等于不产生危险废物，请核对名录原文并据实设置 hazardousWaste.generator。':
    'The hazardous waste lookup found no match in the excerpt database; not being found does not mean no hazardous waste is generated; check the original catalogue and set hazardousWaste.generator truthfully.',
  '未提供 permitLevel（重点管理、简化管理或排污登记），无法确定许可证义务清单。':
    'permitLevel (key management, simplified management or pollutant discharge registration) was not provided, so the permit obligation checklist cannot be determined.',
  '未提供危废产生/经营单位信息，且危废查询未匹配到常见条目，无法判定是否适用危废管理清单。':
    'No hazardous waste generator/operator information was provided and the hazardous waste lookup matched no common entries, so applicability of the hazardous waste management checklist cannot be determined.',
  '已提供 air 列表，因此未从 AQI 输入自动派生逐项空气达标判定。':
    'An air list was provided, so per-pollutant air compliance determinations were not derived automatically from the AQI input.',
  '已从 AQI 输入自动派生逐项空气达标判定：日报按 SO2/NO2/CO/PM10/PM2.5 的24小时均值与 O3 的8小时均值；实时报按1小时均值（PM10/PM2.5 除外）。':
    'Per-pollutant air compliance determinations were derived automatically from the AQI input: for the daily report, 24-hour averages for SO2, NO2, CO, PM10 and PM2.5 and the 8-hour average for O3; for the real-time report, 1-hour averages (except PM10/PM2.5).',
  '未发现环境类工具。请先安装并启用提供这些工具的插件（例如 @local/env-compliance-cn），再启用本流水线插件。':
    'No environment tools were found. First install and enable the plugin providing these tools (e.g. @local/env-compliance-cn), then enable this pipeline plugin.',
  '流水线已取消': 'Pipeline was cancelled',
  '环境流水线就绪状态': 'Environmental Pipeline Readiness Status',
  '环评分类与办理流程': 'EIA Classification and Handling Process',
  '排污许可管理类别义务': 'Pollutant Discharge Permit Management Category Obligations',
  '固体废物 / 危险废物合规清单': 'Solid Waste / Hazardous Waste Compliance Checklist',
  '突发环境事件应急管理': 'Sudden Environmental Incident Emergency Management',
  '温室气体排放初步核算': 'Preliminary Greenhouse Gas Emission Accounting',
  '碳排放权交易履约初步评估': 'Preliminary Carbon Emissions Trading Compliance Assessment',
  '环境空气质量指数（AQI）计算': 'Air Quality Index (AQI) Calculation',
  '室内空气质量评价': 'Indoor Air Quality Assessment',

  /* ---- pipeline disclaimers/notes / fallback fragments ---- */
  '本流水线仅顺序编排并汇总已注册环境工具的初步结果，不替代环评审批、排污许可、监测、核查、验收等法定程序或专业技术判断。法规、标准、名录及排放因子可能更新，请以官方现行有效文本、许可证、批复和主管部门要求为准。':
    'This pipeline only sequences and summarizes the preliminary results of registered environment tools and does not replace statutory procedures such as EIA approval, pollutant discharge permitting, monitoring, verification or acceptance, nor professional technical judgement. Laws, standards, catalogues and emission factors may be updated; the officially effective texts, permits, approvals and competent authority requirements prevail.',
  '中华人民共和国生态环境法典（2026-03-12（十四届全国人大四次会议通过）通过，2026-08-15施行）':
    "Ecological Environment Code of the People's Republic of China (adopted 2026-03-12 by the Fourteenth National People's Congress, Fourth Session; effective 2026-08-15)",
  '碳排放权交易管理暂行条例（2026年修订）（2026-03-12（十四届全国人大四次会议通过）通过，2026-08-15施行）':
    'Interim Regulations on the Administration of Carbon Emissions Trading (2026 Revision) (adopted 2026-03-12 by the Fourteenth National People\'s Congress, Fourth Session; effective 2026-08-15)',
});
/* ---------------------------------------------------------------
 * 4. Matching engine: lookup, sentence regexes, line templates
 * ------------------------------------------------------------- */
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
const CJK_RUN_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g;
const ESC_RE = /[.*+?^${}()|[\]\\]/g;

function hasCJK(s) { return CJK_RE.test(s); }
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

function keyStartingWith(prefix) {
  for (const k of Object.keys(S)) {
    if (k.startsWith(prefix)) return k;
  }
  return '';
}

const K = {
  airNote: keyStartingWith('本表为GB 3095-2026表1'),
  surfaceNote: keyStartingWith('按水域功能划分为'),
  wastewaterNote: keyStartingWith('本表为1998年1月1日起建设'),
  noiseNote: keyStartingWith('限值适用于工业企业噪声排放源'),
  hazardNote: keyStartingWith('名录按“行业来源'),
};

/* Extra terms that may be missing from the main table; never override it. */
const EXTRA = {
  '《环境空气质量标准》': 'Ambient Air Quality Standards',
  '《地表水环境质量标准》': 'Environmental Quality Standards for Surface Water',
  '《污水综合排放标准》': 'Integrated Wastewater Discharge Standard',
  '《工业企业厂界环境噪声排放标准》': 'Emission Standard for Industrial Enterprises Noise at Boundary',
  '《室内空气质量标准》': 'Indoor Air Quality Standard',
  '《地下水质量标准》': 'Standard for Groundwater Quality',
  '《环境空气质量指数（AQI）技术规定》': 'Technical Regulation for Ambient Air Quality Index (AQI)',
  '未说明': 'not specified',
  '已评价指标均符合': 'All assessed indicators comply',
  '未检出': 'not detected',
  '标准注a': 'Note a of the standard table',
  '标准注b': 'Note b of the standard table',
  'GB 3095-2026 环境空气质量标准（生态环境部，2026-03-01实施）': 'GB 3095-2026 Ambient Air Quality Standards (Ministry of Ecology and Environment, effective 2026-03-01)',
  '明细：': 'Breakdown:',
  '碳排放权交易管理暂行条例': 'Interim Regulations on the Administration of Carbon Emissions Trading',
  '2026年修订': '2026 Revision',
  '标准注a上限': 'cap under Table 3 note a',
  '中华人民共和国生态环境法典': "Ecological Environment Code of the People's Republic of China",
  '2026-03-12（十四届全国人大四次会议通过）通过': "adopted 2026-03-12 (Fourteenth National People's Congress, Fourth Session)",
  '2026-08-15施行': 'effective 2026-08-15',
  '总硬度': 'Total hardness',
  '环境空气达标判定': 'Ambient Air Compliance Determination',
  '污水排放判定': 'Wastewater Discharge Determination',
  '厂界噪声判定': 'Boundary Noise Determination',
  '地表水质量判定': 'Surface Water Quality Determination',
  '危险废物代码查询': 'Hazardous Waste Code Lookup',
  '危险废物关键词查询': 'Hazardous Waste Keyword Lookup',
  '法规要点检索': 'Legal Key-Point Search',
  '废机油': 'waste engine oil',
  '漆渣': 'paint sludge',
  '废活性炭': 'spent activated carbon',
  '废铅蓄电池': 'waste lead-acid batteries',
};
for (const k of Object.keys(EXTRA)) {
  if (!own(S, k)) S[k] = EXTRA[k];
}

/* ---------- basic lookup helpers ---------- */

function lookup(s) {
  if (own(S, s)) return S[s];
  const t = s.replace(/。$/, '');
  if (t !== s && own(S, t)) return S[t];
  return undefined;
}

function gradeEn(g) {
  if (g === '一级') return 'Class I';
  if (g === '二级') return 'Class II';
  if (g === '三级') return 'Class III';
  return tr(g);
}

/* Dynamic full sentences (or sentences that can appear inside a larger line). */
const SENT_RES = [
  [/^对照《(.+?)》，结合行业、规模、位置、工艺和环保措施确定环评类别；当前输入类别：(.+?)。$/, (m) =>
    `Determine the EIA category by checking ${tr('《' + m[1] + '》')} against the industry, scale, location, process and environmental protection measures, taking into account all applicable factors; currently entered category: ${tr(m[2])}.`],
  [/^核查确认排放量超出免费分配配额 (.+?) tCO2e，需在清缴时限内足额清缴。$/, (m) =>
    `Verified emissions exceed the free allowance allocation by ${m[1]} tCO2e; the shortfall must be surrendered in full within the surrender deadline.`],
  [/^配额结余 (.+?) tCO2e，可按交易规则依法处置；仍须按期履行清缴义务。$/, (m) =>
    `Allowance surplus of ${m[1]} tCO2e may be disposed of in accordance with trading rules; the obligation to surrender allowances on time still applies.`],
  [/^未在(.+?)法规库中命中。请尝试更宽泛的英文关键词，或切换法域。$/, (m) =>
    `No match in the ${tr(m[1])} regulatory database. Try broader English keywords, or switch jurisdiction.`],
  [/^未在要点库中找到代码 (.+?)。本库仅摘录常见条目；请核对《国家危险废物名录（2025年版）》完整文本，检索不到不能作为“不属于危险废物”的依据。$/, (m) =>
    `Code ${m[1]} was not found in the key-point database. This database includes only selected common entries; please check the full text of the National Catalogue of Hazardous Wastes (2025 Edition). Being not found cannot serve as a basis for concluding that the waste is not hazardous waste.`],
  [/^危险废物查询匹配到 (\d+) 条，solid_waste_checklist 的“危废产生单位”标志已按匹配结果自动置为 true。$/, (m) =>
    `The hazardous waste lookup matched ${m[1]} entry(ies); the “hazardous waste generator” flag of solid_waste_checklist was automatically set to true based on the matches.`],
  [/^AQI 首要污染物：(.+?)（AQI (\d+)，(.+?)）。$/, (m) =>
    `AQI primary pollutant(s): ${m[1].replace(/、/g, ', ')} (AQI ${m[2]}, ${tr(m[3])}).`],
];

function tr(s) {
  if (typeof s !== 'string' || s === '' || !hasCJK(s)) return s;
  const d = lookup(s);
  if (d !== undefined) return d;
  for (let i = 0; i < SENT_RES.length; i++) {
    const m = SENT_RES[i][0].exec(s);
    if (m) return SENT_RES[i][1](m);
  }
  return s;
}

/* ---------- phrase-level conservative fallback ---------- */
/* A run of Chinese characters is replaced only when the whole run can be
 * assembled from known phrases; otherwise it is left untouched. */
const P = {
  '达标判定': 'compliance determination',
  '超标倍数': 'exceedance multiple',
  '年均值': 'annual average',
  '日均值': 'daily average',
  '小时均值': 'hourly average',
  '不达标': 'non-compliant',
  '未超标': 'does not exceed the limit',
  '未超过限值': 'within the limit',
  '超过限值': 'exceeds the limit',
  '符合限值': 'complies with the limit',
  '不符合限值': 'does not comply with the limit',
  '未超过': 'does not exceed',
  '超过': 'exceeds',
  '低于': 'below',
  '高于': 'above',
  '限值': 'limit',
  '余量': 'margin',
  '判定': 'Determination',
  '结论': 'Conclusion',
  '符合': 'complies with',
  '不符合': 'does not comply with',
  '合格': 'compliant',
  '不合格': 'non-compliant',
  '达标': 'compliant',
  '超标': 'exceeds the limit',
  '监测值': 'measured value',
  '浓度': 'concentration',
  '标准': 'standard',
  '平均值': 'average',
  '年均': 'annual average',
  '类别': 'class',
  '指标': 'indicator',
  '等级': 'level',
  '风险等级': 'risk level',
  '风险': 'risk',
  '评价': 'assessment',
  '建议': 'recommendation',
  '说明': 'Note',
  '提示': 'Note',
  '备注': 'Remark',
  '要求': 'requirement',
  '上限': 'upper limit',
  '下限': 'lower limit',
  '范围': 'range',
  '来源': 'Source',
  '依据': 'Basis',
  '合计': 'Total',
  '小计': 'Subtotal',
  '总计': 'Total',
  '工具': 'tool',
  '步骤': 'step',
  '成功': 'OK',
  '失败': 'Failed',
  '跳过': 'Skipped',
  '缺失': 'Missing',
  '已注销': 'deregistered',
  '并': 'and',
  '与': 'and',
  '或': 'or',
  '及': 'and',
  '为': 'is',
  '的': "'s",
};
const P_KEYS = Object.keys(P).sort((a, b) => b.length - a.length);

function trRun(run) {
  let out = '';
  let i = 0;
  while (i < run.length) {
    let matched = false;
    for (let j = 0; j < P_KEYS.length; j++) {
      const k = P_KEYS[j];
      if (run.startsWith(k, i)) {
        out += P[k];
        i += k.length;
        matched = true;
        break;
      }
    }
    if (!matched) return undefined;
  }
  return out;
}

function fallback(line) {
  let changed = false;
  const out = line.replace(CJK_RUN_RE, (run) => {
    const t = trRun(run);
    if (t !== undefined) { changed = true; return t; }
    return run;
  });
  return changed ? out : line;
}

/* ---------- field-level translators ---------- */

function trSentence(s) { return tr(s); }

function trBasis(s) {
  const d = tr(s);
  if (d !== s) return d;
  return fallback(s);
}

function trFactorSource(s) {
  const d = tr(s);
  if (d !== s) return d;
  const m = /^内置电网因子（(.+?)，(\d+)年）$/.exec(s);
  if (m) return `built-in grid factor (${tr(m[1])}, ${m[2]})`;
  return fallback(s);
}

function translateSourceName(s) {
  const d = tr(s);
  if (d !== s) return d;
  const m = /^(.+?)（(.+?)）$/.exec(s);
  if (m) {
    const n = tr(m[1]);
    const i = trSentence(m[2]);
    if (n !== m[1] && i !== m[2]) return `${n} (${i})`;
  }
  return fallback(s);
}

function translateAqiSource(s) {
  const d = tr(s);
  if (d !== s) return d;
  let m = /^线性插值（(.+?)～(.+?)）$/.exec(s);
  if (m) return `linear interpolation (${m[1]}–${m[2]})`;
  return fallback(s);
}

function translateStatistic(s) { return tr(s); }

function unitEn(u) {
  return String(u).replace(/人/g, 'person');
}

function translateRequirement(req) {
  let s = req;
  s = s.replace(/（夏季）/g, ' (summer)').replace(/（冬季）/g, ' (winter)');
  s = s.replace(/～/g, '–');
  s = s.replace(/人\)/g, 'person)');
  return s;
}

function translatePrimary(s) {
  const d = tr(s);
  if (d !== s) return d;
  const m = /^首要污染物：(.+?)(（并列）)?$/.exec(s);
  if (m) return `Primary pollutant: ${m[1].replace(/、/g, ', ')}${m[2] ? ' (tied)' : ''}`;
  return fallback(s);
}

function translateTarget(s) {
  let m = /^达到(.+?)类及更优$/.exec(s);
  if (m) return `meets Class ${m[1]} or better`;
  m = /^未达到(.+?)类要求（实测类别(.+?)）$/.exec(s);
  if (m) return `does not meet Class ${m[1]} requirements (measured class: ${m[2]})`;
  return tr(s);
}

function translateHazards(s) {
  return s.split('、').map((p) => {
    const d = tr(p);
    if (d !== p) return d;
    const m = /^(.+?)（(.+?)）$/.exec(p);
    if (m) return `${m[1]} (${tr(m[2])})`;
    return p;
  }).join(', ');
}

function translateIssue(s) {
  const m = /^(.+?)（依据：(.+?)）$/.exec(s);
  if (m) return `${trSentence(m[1])} (Basis: ${trBasis(m[2])})`;
  return trSentence(s);
}

function translateWasteDesc(s) {
  const d = tr(s);
  if (d !== s) return d;
  return fallback(s);
}

/* ---------- "说明：" bodies that are partly dynamic ---------- */

function splitSentences(s) {
  const out = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    cur += s[i];
    if (s[i] === '。') {
      if (cur.trim() !== '') out.push(cur.trim());
      cur = '';
    }
  }
  if (cur.trim() !== '') out.push(cur.trim());
  return out;
}

function trHazardPart(p) {
  const d = tr(p);
  if (d !== p) return d;
  if (p === '未命中。') return 'No match found.';
  let m = /^未在要点库中找到代码 (.+?)。$/.exec(p);
  if (m) return `Code ${m[1]} was not found in the key-point database.`;
  m = /^本库仅摘录常见条目；请核对《(.+?)》完整文本，检索不到不能作为“不属于危险废物”的依据。$/.exec(p);
  if (m) {
    const n = tr('《' + m[1] + '》');
    return `This database includes only selected common entries; please check the full text of the ${n !== '《' + m[1] + '》' ? n : m[1]}; a failure to find it here does not establish that it is not hazardous waste.`;
  }
  m = /^可换用更短关键词（如“(.+?)”），或直接查阅《(.+?)》；检索不到不等于不属于危险废物。$/.exec(p);
  if (m) {
    const n = tr('《' + m[2] + '》');
    const kws = m[1].split('”“').map((k) => '“' + tr(k) + '”').join(', ');
    return `Try shorter keywords (e.g. ${kws}), or consult the ${n !== '《' + m[2] + '》' ? n : m[2]} directly; not being found does not mean it is not hazardous waste.`;
  }
  return undefined;
}

function trNote(body) {
  const d = lookup(body);
  if (d !== undefined) return d;

  /* ambient air: "<airNote> 当前按“<phase>”限值判定。" */
  if (K.airNote && body.startsWith(K.airNote + ' 当前按“') && body.endsWith('”限值判定。')) {
    const phase = body.slice((K.airNote + ' 当前按“').length, body.length - '”限值判定。'.length);
    const p = tr(phase);
    if (p !== phase) return `${S[K.airNote]} Assessment is currently based on the "${p}" limits.`;
  }

  /* surface water */
  if (K.surfaceNote) {
    const phKey = 'pH 为区间限值（6–9）。';
    let prefix = '';
    let rest = body;
    if (rest.startsWith(phKey)) {
      prefix = own(S, phKey) ? S[phKey] + ' ' : '';
      rest = rest.slice(phKey.length);
    }
    const tailZh = '单指标类别仅是初步判定，水体功能类别需按全部指标中最差类别确定。';
    if (rest === K.surfaceNote + ' ' + tailZh && own(S, tailZh)) {
      return `${prefix}${S[K.surfaceNote]} ${S[tailZh]}`;
    }
  }

  /* wastewater */
  if (K.wastewaterNote) {
    const pre = '本工具仅按 GB 8978-1996 表4相应级别限值作直接比较。';
    if (body === pre + K.wastewaterNote && own(S, pre)) return `${S[pre]}${S[K.wastewaterNote]}`;
    let mm = /^pH 为区间限值（(.+?)）。/.exec(body);
    if (mm && body === mm[0] + K.wastewaterNote) {
      return `The pH limit is a range (${mm[1]}). ${S[K.wastewaterNote]}`;
    }
    mm = /^(.+?)标准未规定(.+?)的排放限值（以标准原文为准）。/.exec(body);
    if (mm && body === mm[0] + K.wastewaterNote) {
      return `The ${gradeEn(mm[1])} standard does not specify a discharge limit for ${tr(mm[2])} (subject to the original standard text). ${S[K.wastewaterNote]}`;
    }
  }

  /* noise */
  if (K.noiseNote) {
    const mm = /^本工具按(.+?)的(昼间|夜间)限值直接比较。/.exec(body);
    if (mm && body === mm[0] + K.noiseNote) {
      return `This tool directly compares the measurement with the ${mm[2] === '昼间' ? 'daytime' : 'night-time'} limit for ${tr(mm[1])}. ${S[K.noiseNote]}`;
    }
  }

  /* hazardous waste: fixed note + optional dynamic sentences */
  if (K.hazardNote && body.startsWith(K.hazardNote)) {
    const rest = body.slice(K.hazardNote.length).trim();
    if (rest === '') return S[K.hazardNote];
    const parts = splitSentences(rest);
    const out = [];
    let ok = parts.length > 0;
    for (const part of parts) {
      const t = trHazardPart(part);
      if (t === undefined) { ok = false; break; }
      out.push(t);
    }
    if (ok) return `${S[K.hazardNote]} ${out.join(' ')}`;
  }
  return undefined;
}

function trStepLabel(label) {
  const d = tr(label);
  if (d !== label) return d;
  const idx = label.indexOf('：');
  if (idx < 0) return fallback(label);
  const head = label.slice(0, idx);
  const tail = label.slice(idx + 1);
  let h = tr(head);
  if (h === head) h = fallback(head);
  let t = tail;
  t = t.replace(/（由 AQI 输入派生，(.+?)）/g, function (all, x) {
    const y = tr(x);
    return ` (derived from AQI input, ${y !== x ? y : x})`;
  });
  t = t.replace(/（目标 ([IVX]+)类）/g, ' (target: Class $1)');
  t = t.replace(/（(\d)类）/g, ' (Class $1)');
  t = t.replace(/（(一级|二级|三级)）/g, function (all, g) { return ` (${gradeEn(g)})`; });
  t = t.replace(/ {2,}/g, ' ').trim();
  const x = tr(t);
  if (x !== t) t = x;
  if (hasCJK(t)) {
    const sp = t.indexOf(' (');
    if (sp > 0) {
      const first = t.slice(0, sp);
      const tf = tr(first);
      if (tf !== first) t = tf + t.slice(sp);
    }
  }
  if (hasCJK(t)) {
    const m = /^（(.+?)）$/.exec(t);
    if (m) {
      const y = tr(m[1]);
      t = `(${y !== m[1] ? y : fallback(m[1])})`;
    } else {
      t = fallback(t);
    }
  }
  return `${h}: ${t}`;
}

/* ---------- title lines ---------- */

function translateTail(t) {
  if (!t) return '';
  const d = tr(t);
  if (d !== t) return d;
  let s = t;
  const sm = /^((?:GB|HJ|GB\/T|HJ\/T|DB)\s*[0-9A-Za-z.\-—]+)?\s*(《.+?》)(.*)$/.exec(t);
  if (sm) {
    const full = (sm[1] || '') + sm[2];
    const x = tr(full);
    let nameOnly;
    if (x !== full) nameOnly = x;
    else {
      const n = tr(sm[2]);
      nameOnly = n !== sm[2] ? n : undefined;
    }
    if (nameOnly !== undefined) {
      let rest = sm[3] || '';
      if (rest) {
        rest = rest.replace(/（(日报|实时报|夏季|冬季)）/g, (all, k) => {
          const kk = tr(k);
          return kk !== k ? ` (${kk})` : all;
        });
        rest = rest.replace(/（(\d{4}-\d{2}-\d{2})施行）/g, ' (effective $1)');
      }
      const idPart = x !== full ? '' : (sm[1] ? sm[1] + ' ' : '');
      return `${idPart}${nameOnly}${rest}`;
    }
  }
  const mm = /^（(.+?)施行）$/.exec(s);
  if (mm) s = ` (effective ${mm[1]})`;
  if (hasCJK(s)) s = fallback(s);
  return s;
}

function translateTitle(inner, tail) {
  let head;
  const bar = inner.indexOf('｜');
  if (bar >= 0) {
    const a = inner.slice(0, bar);
    const b = inner.slice(bar + 1);
    let bEn;
    if (b.indexOf('风险等级：') === 0) bEn = `Risk level: ${tr(b.slice('风险等级：'.length))}`;
    else bEn = tr(b);
    head = `${tr(a)} | ${bEn}`;
  } else {
    head = tr(inner);
  }
  const t = translateTail(tail || '');
  return `[${head}]${t ? ' ' + t : ''}`;
}

/* ---------- line template table (anchored, most specific first) ---------- */
const LINE_RES = [
  /* ----- pipeline shell ----- */
  [/^【(项目环境合规流水线|环境监测与碳核算流水线)】$/, (m) => `[${tr(m[1])}]`],
  [/^【环境流水线就绪状态】$/, () => `[${tr('环境流水线就绪状态')}]`],
  [/^状态：(.+)｜步骤 (\d+)：成功 (\d+)｜失败 (\d+)｜跳过 (\d+)｜工具缺失 (\d+)$/, (m) =>
    `Status: ${tr(m[1])} | Steps ${m[2]} — OK ${m[3]} | Failed ${m[4]} | Skipped ${m[5]} | Missing tools ${m[6]}`],
  [/^── (\d+)\. (.+?) \[(成功|失败|跳过|工具缺失)\](?: · (.+?))? ──$/, (m) =>
    `── ${m[1]}. ${trStepLabel(m[2])} [${tr(m[3])}]${m[4] ? ' · ' + m[4] : ''} ──`],
  [/^已注册环境类工具：(.+)$/, (m) => `Registered environment tools: ${m[1].replace(/、/g, ', ')}`],
  [/^── (.+?) \[(就绪|缺少工具)\] ──$/, (m) => `── ${tr(m[1])} [${tr(m[2])}] ──`],
  [/^总体：(就绪|未完全就绪)｜已注册环境类工具 (\d+) 个$/, (m) => `Overall: ${tr(m[1])} | Registered environment tools: ${m[2]}`],
  [/^未执行：(.*)$/, (m) => `Not executed: ${trSentence(m[1])}`],
  [/^无法执行：(.*)$/, (m) => `Could not execute: ${trSentence(m[1])}`],
  [/^失败：(.*)$/, (m) => `Failed: ${trSentence(m[1])}`],
  [/^缺失工具：(.+?)。请先安装提供这些工具的插件，或单独调用已安装工具。$/, (m) =>
    `Missing tools: ${m[1].replace(/、/g, ', ')}. Install the plugins that provide these tools first, or call the installed tools individually.`],
  [/^需要：(.*)$/, (m) => `Required: ${m[1].replace(/、/g, ', ')}`],
  [/^缺失：(.*)$/, (m) => `Missing: ${m[1].replace(/、/g, ', ')}`],
  [/^(.*?)…（摘要已截断，完整内容请单独调用对应工具或查看该步骤 value）$/, function (m) {
    if (m[1]) {
      const t = translateLine(m[1]);
      return `${t}…(Summary truncated; view the full content by calling the corresponding tool separately or checking this step's value)`;
    }
    return m[0];
  }],

  /* ----- environmental law search ----- */
  [/^【环境法规要点检索】查询：“(.*?)”｜法域：(.+?) \((.+?)\)｜来源：(.+?)｜命中 (\d+) 条，返回 (\d+) 条（库内共 (\d+) 条）｜基准：(.+)$/, (m) =>
    `[Environmental Law Key-Point Search] Query: “${m[1]}” | Jurisdiction: ${tr(m[2])} (${m[3]}) | Source: ${tr(m[4])} | Matched ${m[5]} item(s), returned ${m[6]} (pack size ${m[7]}) | As of: ${m[8]}`],
  [/^(\d+)\. (.+?)（(.+?) ([^（）]+)）\[(code-\d+|reg-\d+|[A-Za-z0-9_-]+)\]$/, function (m) {
    if (own(LAW_EN, m[5])) return undefined; /* handled in the main loop */
    return `${m[1]}. ${tr(m[2])} (${tr(m[3])}, ${tr(m[4])}) [${m[5]}]`;
  }],
  [/^- (.+?)（(.+?)） (https?:\/\/\S+)$/, (m) => {
    const n = tr(m[1]);
    const i = tr(m[2]);
    return `- ${n !== m[1] ? n : fallback(m[1])} (${i !== m[2] ? i : fallback(m[2])}) ${m[3]}`;
  }],
  [/^- (.+?) (https?:\/\/\S+)$/, (m) => `- ${translateSourceName(m[1])} ${m[2]}`],

  /* ----- carbon_account ----- */
  [/^合计：(.+?) tCO2e（范围1 (.+?)｜范围2 (.+?)｜范围3 (.+?)）$/, (m) =>
    `Total: ${m[1]} tCO2e (Scope 1 ${m[2]} | Scope 2 ${m[3]} | Scope 3 ${m[4]})`],
  [/^排放强度：(.+?)\s*tCO2e\/万元营业收入（营业收入 (.+?) 万元）$/, (m) =>
    `Emission intensity: ${m[1]} tCO2e per ten thousand CNY of revenue (revenue: ${m[2]} ten thousand CNY)`],
  [/^电网因子：(.+?) ([\d.]+) kgCO2\/kWh（(\d+)年）$/, (m) =>
    `Grid factor: ${tr(m[1])} ${m[2]} kgCO2/kWh (${m[3]})`],
  [/^数据基准：(\d+)年电网因子；(.*)$/, (m) => `Data basis: ${m[1]} grid factor; ${tr(m[2])}`],
  [/^(\d+)\. (.+?)［(scope[123])］ (.+?) (.+?) × (.+?) (.+?) = (.+?) tCO2e（因子来源：(.+)）$/, (m) =>
    `${m[1]}. ${tr(m[2])} [${m[3]}] ${m[4]} ${m[5]} × ${m[6]} ${m[7]} = ${m[8]} tCO2e (factor source: ${trFactorSource(m[9])})`],

  /* ----- carbon_market_compliance ----- */
  [/^状态：(.+)$/, (m) => `Status: ${tr(m[1])}`],
  [/^核查确认排放量：(.+) tCO2e｜免费配额：(.+) tCO2e｜缺口：(.+) tCO2e$/, (m) =>
    `Verified emissions: ${m[1]} tCO2e | Free allowances: ${m[2]} tCO2e | Shortfall: ${m[3]} tCO2e`],
  [/^(\s*)- \[(.+?)\] (.*)$/, (m) => `${m[1]}- [${tr(m[2])}] ${translateIssue(m[3])}`],
  [/^(\s*)罚则：(.*)$/, (m) => `${m[1]}Penalty basis: ${trSentence(m[2])}`],
  [/^(\s*)若逾期未改正：约 (.+?) ～ (.+?) 元（(.+)）$/, (m) =>
    `${m[1]}If not corrected within the time limit: approx. CNY ${m[2]}–${m[3]} (${tr(m[4])})`],

  /* ----- eia_checklist ----- */
  [/^项目类别：(.+?)｜项目性质：(.+?)｜涉及敏感区域：(.+)$/, (m) =>
    `Project category: ${tr(m[1])} | Project nature: ${tr(m[2])} | Sensitive area involved: ${tr(m[3])}`],
  [/^适用名录：(.+)$/, (m) => `Applicable catalogue: ${tr(m[1])}`],
  [/^名录说明：(.+)$/, (m) => `Catalogue note: ${trSentence(m[1])}`],
  [/^—— (.+) ——$/, (m) => `—— ${tr(m[1])} ——`],

  /* ----- solid_waste_checklist / generic key: value ----- */
  [/^危废产生单位：(.+?)｜危废经营单位：(.+)$/, (m) => `Hazardous waste generator: ${tr(m[1])} | Hazardous waste operator: ${tr(m[2])}`],
  [/^重点提示：$/, () => 'Key points:'],

  /* ----- numbered steps and obligations ----- */
  [/^(\d+)\. (.+?)（依据：(.+?)）$/, (m) => `${m[1]}. ${trSentence(m[2])} (Basis: ${trBasis(m[3])})`],
  [/^(\d+)\. (.+?)（(.+?)）$/, function (m) {
    const t = trSentence(m[2]);
    const b = trBasis(m[3]);
    if (t !== m[2] || b !== m[3]) return `${m[1]}. ${t}${t.endsWith('.') ? '' : '.'} (Basis: ${b})`;
    return undefined;
  }],

  /* ----- air_quality_check ----- */
  [/^(.+?)｜(一级|二级)标准｜(年均|年平均|24小时|1小时|8小时)｜(过渡阶段|全面实施)$/, (m) =>
    `${m[1]} | Class ${m[2] === '一级' ? 'I' : 'II'} standard | ${tr(m[3])} | ${tr(m[4])}`],
  [/^监测值 (.+?) (.+?)；限值 (.+?) (.+)$/, (m) => `Measured value ${m[1]} ${m[2]}; limit ${m[3]} ${m[4]}`],
  [/^判定：超过限值。超标 (.+?)%，为限值的 (.+?) 倍。$/, (m) =>
    `Determination: exceeds the limit. Exceedance ${m[1]}%, ${m[2]} times the limit.`],
  [/^判定：未超过限值（余量 (.+?) (.+?)）。$/, (m) => `Determination: within the limit (margin ${m[1]} ${m[2]}).`],
  [/^阶段说明：(.*)$/, (m) => `Phase note: ${trSentence(m[1])}`],

  /* ----- surface_water_quality_check ----- */
  [/^指标：(.+?)｜监测值：(.+?) (.+?)｜目标类别：(.+?)类｜限值：(.+?) (.+)$/, (m) =>
    `Indicator: ${tr(m[1])} | Measured value: ${m[2]} ${tr(m[3])} | Target class: Class ${m[4]} | Limit: ${m[5]} ${tr(m[6])}`],
  [/^判定：超过(.+?)类限值。$/, (m) => `Determination: exceeds the Class ${m[1]} limit.`],
  [/^判定：符合(.+?)类限值。$/, (m) => `Determination: complies with the Class ${m[1]} limit.`],
  [/^该指标推断类别：(.*)$/, (m) => `Inferred class for this indicator: ${tr(m[1])}`],

  /* ----- wastewater_discharge_check ----- */
  [/^(.+?)｜(.+?)标准未规定该污染物排放限值（监测值 (.+?) (.+?)）。$/, (m) =>
    `${tr(m[1])} | The ${gradeEn(m[2])} standard does not specify a discharge limit for this pollutant (measured value ${m[3]} ${tr(m[4])}).`],
  [/^(.+?)｜监测值 (.+?) (.+?)｜(.+?)标准限值 (.+?) (.+)$/, (m) =>
    `${tr(m[1])} | Measured value ${m[2]} ${tr(m[3])} | ${gradeEn(m[4])} standard limit ${m[5]} ${tr(m[6])}`],
  [/^判定：超过(.+?)标准限值。超标 (.+?)%。$/, (m) =>
    `Determination: exceeds the ${gradeEn(m[1])} standard limit. Exceedance ${m[2]}%.`],
  [/^判定：未超过(.+?)标准限值（为限值的 (.+?) 倍）。$/, (m) =>
    `Determination: within the ${gradeEn(m[1])} standard limit (${m[2]} times the limit).`],
  [/^判定：未超过(.+?)标准限值。$/, (m) => `Determination: within the ${gradeEn(m[1])} standard limit.`],

  /* ----- noise_emission_check ----- */
  [/^(.+?)类声环境功能区（(.+?)）｜(昼间|夜间)$/, (m) =>
    `Class ${m[1]} acoustic environment function zone (${tr(m[2])}) | ${m[3] === '昼间' ? 'Daytime' : 'Night-time'}`],
  [/^测量值 (.+?) (.+?)｜限值 (.+?) (.+)$/, (m) => `Measured value ${m[1]} ${m[2]} | Limit ${m[3]} ${m[4]}`],
  [/^判定：超过限值 (.+?) dB\(A\)。$/, (m) => `Determination: exceeds the limit by ${m[1]} dB(A).`],
  [/^判定：未超过限值（余量 (.+?) dB\(A\)）。$/, (m) => `Determination: within the limit (margin ${m[1]} dB(A)).`],

  /* ----- groundwater_quality_check ----- */
  [/^(.+?)：(.+?) (.+?) → 类别 (.+)$/, (m) => `${tr(m[1])}: ${m[2]} ${tr(m[3])} → Class ${m[4]}`],
  [/^该类上限\/范围：(.*)$/, (m) => `Upper limit/range for this class: ${m[1]}`],
  [/^各类上限：I≤(.+?)；II≤(.+?)；III≤(.+?)；IV≤(.+?)；V=(.+)$/, (m) =>
    `Class upper limits: I ≤ ${m[1]}; II ≤ ${m[2]}; III ≤ ${m[3]}; IV ≤ ${m[4]}; V ${m[5].replace(/^([><≥≤])/, '$1 ').replace(/\s+/g, ' ').trim()}`],
  [/^目标类别：(.*)$/, (m) => `Target class: ${translateTarget(m[1])}`],
  [/^判定说明：(.*)$/, (m) => `Assessment note: ${trSentence(m[1])}`],

  /* ----- air_quality_index ----- */
  [/^AQI = (\d+)｜(.+?)｜(.+?)｜(.+)$/, (m) => `AQI = ${m[1]} | ${tr(m[2])} | ${tr(m[3])} | ${translatePrimary(m[4])}`],
  [/^- (.+?)：输入 (.+?) (.+?) → 修约 (.+?) → IAQI (\d+)（(.+?)）(?:；注：(.+))?$/, (m) =>
    `- ${m[1]}: input ${m[2]} ${m[3]} → rounded ${m[4]} → IAQI ${m[5]} (${translateAqiSource(m[6])})${m[7] ? '; note: ' + trSentence(m[7]) : ''}`],

  /* ----- indoor_air_check ----- */
  [/^结论：(.+?)（已评价 (\d+) 项，不符合 (\d+) 项）$/, (m) =>
    `Conclusion: ${tr(m[1])} (${m[2]} indicator(s) assessed, ${m[3]} non-compliant)`],
  [/^- (符合|不符合)｜(.+?)：(.+?) (.+?)（(.+?)；要求 (.+?)）(?:；偏离：(.+?) (.+?) (.+?)（(.+?)%）)?$/, (m) =>
    `- ${m[1] === '符合' ? 'Compliant' : 'Non-compliant'} | ${tr(m[2])}: ${m[3]} ${unitEn(m[4])} (${trSentence(m[5])}; requirement ${translateRequirement(m[6])})${m[7] ? `; deviation: ${tr(m[7])} by ${m[8]} ${unitEn(m[9])} (${m[10]}%)` : ''}`],

  /* ----- hazardous_waste_lookup ----- */
  [/^命中 (\d+) 条：$/, (m) => `${m[1]} match(es):`],
  [/^(\d+)\. (.+?)｜([0-9]{3}-[0-9]{3}-[0-9]{2})$/, (m) => `${m[1]}. ${tr(m[2])} | ${m[3]}`],
  [/^行业来源：(.*)$/, (m) => `Industry source: ${tr(m[1])}`],
  [/^废物描述：(.*)$/, (m) => `Waste description: ${translateWasteDesc(m[1])}`],
  [/^危险特性：(.*)$/, (m) => `Hazardous characteristics: ${translateHazards(m[1])}`],
  [/^查询代码：(.*)$/, (m) => `Queried code: ${m[1]}`],
  [/^查询关键词：(.*)$/, (m) => `Query keyword: ${tr(m[1]) !== m[1] ? tr(m[1]) : m[1]}`],

  /* ----- "说明：" / "提示：" lines ----- */
  [/^说明：(.*)$/, function (m) {
    const t = trNote(m[1]);
    return `Note: ${t !== undefined ? t : fallback(m[1])}`;
  }],
  [/^提示：(.*)$/, function (m) {
    const t = tr(m[1]);
    return `Note: ${t !== m[1] ? t : fallback(m[1])}`;
  }],
  [/^\s*提示：(.*)$/, (m) => `Note: ${trSentence(m[1])}`],

  /* ----- official source lines (e.g. legal sources with info in parentheses) ----- */
  [/^来源：(.*?)( https?:\/\/\S+)?$/, (m) => {
    const body = m[1];
    const url = m[2] || '';
    const exact = lookup(body);
    if (exact !== undefined) return `Source: ${exact}${url}`;
    let nm = /^(.+?》)(（.+）)$/.exec(body);
    if (nm) {
      const n = tr(nm[1]);
      if (n !== nm[1]) {
        const inner = nm[2].slice(1, -1);
        const info = tr(inner);
        return `Source: ${n} (${info !== inner ? info : fallback(inner)})${url}`;
      }
    }
    nm = /^([^（）《》]+)（(.+)）$/.exec(body);
    if (nm) {
      const n = tr(nm[1]);
      if (n !== nm[1]) {
        const inner = nm[2];
        const info = tr(inner);
        return `Source: ${n} (${info !== inner ? info : fallback(inner)})${url}`;
      }
    }
    const n2 = tr(body);
    if (n2 !== body) return `Source: ${n2}${url}`;
    return `Source: ${fallback(body)}${url}`;
  }],

  /* ----- generic bullets that resolve through known sentences ----- */
  [/^(\s*)- ([^\s].*)$/, function (m) {
    const t = trSentence(m[2]);
    if (t !== m[2]) return `${m[1]}- ${t}`;
    return undefined;
  }],

  /* ----- title lines 【...】 ----- */
  [/^【(.+?)】(.*)$/, (m) => translateTitle(m[1], m[2])],
];

function translateLineCore(line) {
  const exact = lookup(line);
  if (exact !== undefined) return exact;
  for (let i = 0; i < LINE_RES.length; i++) {
    const m = LINE_RES[i][0].exec(line);
    if (m) {
      const out = LINE_RES[i][1](m);
      if (out !== undefined && out !== null) return out;
    }
  }
  return fallback(line);
}

/* 行级与报告级记忆化：重复渲染 / 切换语言时同一文本只翻译一次。 */
const LINE_CACHE = new Map();
const LINE_CACHE_MAX = 4000;
function translateLine(line) {
  if (line === '') return line;
  if (!hasCJK(line)) return line;
  const hit = LINE_CACHE.get(line);
  if (hit !== undefined) return hit;
  const result = translateLineCore(line);
  if (LINE_CACHE.size >= LINE_CACHE_MAX) LINE_CACHE.clear();
  LINE_CACHE.set(line, result);
  return result;
}

/* ---------------------------------------------------------------
 * 5. Public entry point
 * ------------------------------------------------------------- */

const LEGAL_HEAD_RE = /^(\d+)\. (.+?)（(.+?) ([^（）]+)）\[(code-\d+|reg-\d+|[A-Za-z0-9_-]+)\]$/;

const REPORT_CACHE = new Map();
const REPORT_CACHE_MAX = 32;
export function translateReportToEnglish(text) {
  if (typeof text !== 'string' || text === '' || !hasCJK(text)) return text;
  const cached = REPORT_CACHE.get(text);
  if (cached !== undefined) return cached;
  const lines = text.split('\n');
  const out = [];
  let pendingLawId = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (pendingLawId) {
      const id = pendingLawId;
      pendingLawId = null;
      if (line.trim() === '') { out.push(line); continue; }
      const en = LAW_EN[id];
      if (en) { out.push(en.text); continue; }
    }
    const m = LEGAL_HEAD_RE.exec(line);
    if (m) {
      const id = m[5];
      const en = LAW_EN[id];
      if (en) {
        out.push(`${m[1]}. ${en.title} (${en.law}) [${id}]`);
        pendingLawId = id;
        continue;
      }
    }
    out.push(translateLine(line));
  }
  const translated = out.join('\n');
  if (REPORT_CACHE.size >= REPORT_CACHE_MAX) REPORT_CACHE.clear();
  REPORT_CACHE.set(text, translated);
  return translated;
}

export default translateReportToEnglish;
