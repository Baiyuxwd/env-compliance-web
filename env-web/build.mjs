// 将环境合规插件中的纯计算模块打包为浏览器可直接加载的经典脚本。
// 用法：ELECTRON_RUN_AS_NODE=1 "/d/deep seek/DeepSeek Harness.exe" env-web/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const exportedNames = (src) => [...src.matchAll(/^export\s+(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1]);

function importedNames(src, spec) {
  const escaped = spec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = src.match(new RegExp(`import\\s*\\{([^}]*)\\}\\s*from\\s*['"]${escaped}['"];?`));
  return m ? m[1].replace(/\s+/g, ' ').trim() : '';
}

function strip(src, specs) {
  let out = src;
  for (const spec of specs) {
    const escaped = spec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`^import\\s*\\{[\\s\\S]*?\\}\\s*from\\s*['"]${escaped}['"];?\\s*`, 'm'), '');
  }
  return out.replace(/^export\s+(?=(?:const|let|var|function|class)\b)/gm, '');
}

function moduleCode(varName, src, deps = {}) {
  const names = exportedNames(src);
  const depLines = Object.entries(deps)
    .map(([spec, target]) => `const { ${importedNames(src, spec)} } = ${target};`)
    .join('\n');
  const body = strip(src, Object.keys(deps));
  return [
    `const ${varName} = (function () {`,
    depLines,
    body,
    `return { ${names.join(', ')} };`,
    '})();',
  ].join('\n');
}

const dataSrc = read('env-compliance-cn/lib/data.js');
const cnLawEnSrc = read('env-compliance-cn/lib/laws-cn-en.js');
const lawsSrc = read('env-compliance-cn/lib/laws.js');
const engineSrc = read('env-compliance-cn/lib/engine.js');
const toolsSrc = read('env-compliance-cn/tools.js');
const pipelineSrc = read('env-pipeline-cn/pipeline.js');

const output = [
  '/* 由 env-web/build.mjs 自动生成，请勿直接修改。源模块：env-compliance-cn / env-pipeline-cn */',
  '(function (global) {',
  "'use strict';",
  moduleCode('__data', dataSrc),
  moduleCode('__lawsCnEn', cnLawEnSrc),
  moduleCode('__laws', lawsSrc, { './data.js': '__data', './laws-cn-en.js': '__lawsCnEn' }),
  moduleCode('__engine', engineSrc, { './data.js': '__data', './laws.js': '__laws' }),
  moduleCode('__tools', toolsSrc, { './lib/engine.js': '__engine' }),
  moduleCode('__pipeline', pipelineSrc),
  'global.EnvCore = { data: __data, laws: __laws, engine: __engine, tools: __tools.tools, buildPipelineTools: __pipeline.buildPipelineTools };',
  "})(typeof window !== 'undefined' ? window : globalThis);",
  '',
].join('\n');

const outFile = path.join(here, 'assets', 'env.bundle.js');
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, output, 'utf8');
console.log(`[build] ${path.relative(root, outFile)}  ${(Buffer.byteLength(output, 'utf8') / 1024).toFixed(1)} KiB`);

/* ---------- i18n dictionaries: ESM -> classic script globals ---------- */
function dictLiteral(relFile, exportName) {
  const src = read(relFile);
  const marker = 'export const ' + exportName + ' =';
  const at = src.indexOf(marker);
  if (at < 0) throw new Error('missing ' + exportName + ' in ' + relFile);
  return src.slice(at + marker.length).replace(/;\s*$/, '').trim();
}

const dicts = [
  '/* 由 env-web/build.mjs 自动生成，请勿直接修改。源：assets/i18n-en.js / assets/i18n-ja.js */',
  '(function (global) {',
  '  "use strict";',
  '  global.EnvDicts = {',
  '    en: ' + dictLiteral('env-web/assets/i18n-en.js', 'UI_EN') + ',',
  '    ja: ' + dictLiteral('env-web/assets/i18n-ja.js', 'UI_JA'),
  '  };',
  "})(typeof window !== 'undefined' ? window : globalThis);",
  '',
].join('\n');
const dictFile = path.join(here, 'assets', 'i18n-dicts.js');
fs.writeFileSync(dictFile, dicts, 'utf8');
console.log(`[build] ${path.relative(root, dictFile)}  ${(Buffer.byteLength(dicts, 'utf8') / 1024).toFixed(1)} KiB`);

/* ---------- report translator: ESM -> classic script global ---------- */
let reportSrc = read('env-web/assets/report-i18n.js');
reportSrc = reportSrc
  .replace(/^export\s+function\s+/gm, 'function ')
  .replace(/^export\s+default\s+[^\n]*;?\s*$/m, '');
const jaReportPath = path.join(here, 'assets', 'report-i18n-ja.js');
let jaReportSrc = '';
if (fs.existsSync(jaReportPath)) {
  jaReportSrc = read('env-web/assets/report-i18n-ja.js')
    .replace(/^export\s+function\s+/gm, 'function ')
    .replace(/^export\s+(?=(?:const|let|var|class)\b)/gm, '')
    .replace(/^export\s+default\s+[^\n]*;?\s*$/m, '')
    .replace(/^export\s*\{[^}]*\};?\s*$/gm, '');
}
const reportGlobal = [
  '/* 由 env-web/build.mjs 自动生成，请勿直接修改。源：assets/report-i18n.js */',
  reportSrc,
  jaReportSrc
    ? '\n/* --- Japanese report translator (source: assets/report-i18n-ja.js) --- */\n(function () {\n' + jaReportSrc + '\nwindow.translateReportToJapanese = translateReportToJapanese;\n})();\n'
    : '',
  '',
  'if (typeof window !== "undefined") {',
  '  window.ReportI18n = { translateReportToEnglish: translateReportToEnglish' + (jaReportSrc ? ', translateReportToJapanese: window.translateReportToJapanese' : '') + ' };',
  '}',
  '',
].join('\n');
const reportFile = path.join(here, 'assets', 'report-i18n.global.js');
fs.writeFileSync(reportFile, reportGlobal, 'utf8');
console.log(`[build] ${path.relative(root, reportFile)}  ${(Buffer.byteLength(reportGlobal, 'utf8') / 1024).toFixed(1)} KiB`);
