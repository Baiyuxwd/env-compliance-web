/* 清源 · 多语言与法域适配层
 * - 自动检测浏览器语言，并据此选择默认法域（CN/US/EU/GB/JP/CA/AU/INT）
 * - 界面文字在渲染后按词典本地化（中文为源语言，DOM 的 value 始终保持规范值）
 * - 语言与法域可手动切换并记忆；core 计算层与 DSH 插件逻辑不改动
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'lvjian_prefs_v1';
  var SUPPORTED = ['zh', 'en', 'ja'];
  var NATIVE_LABELS = { zh: '简体中文', en: 'English', ja: '日本語' };
  var HTML_LANG = { zh: 'zh-CN', en: 'en', ja: 'ja' };
  var ORDER = ['CN', 'US', 'EU', 'GB', 'JP', 'CA', 'AU', 'INT'];
  var JURISDICTION_NAMES = {
    zh: { CN: '中国大陆', US: '美国', EU: '欧盟', GB: '英国', JP: '日本', CA: '加拿大', AU: '澳大利亚', INT: '国际（公约与自愿标准）' },
    en: { CN: 'Mainland China', US: 'United States', EU: 'European Union', GB: 'United Kingdom', JP: 'Japan', CA: 'Canada', AU: 'Australia', INT: 'International (treaties & voluntary standards)' },
    ja: { CN: '中国大陸', US: 'アメリカ合衆国', EU: '欧州連合（EU）', GB: 'イギリス', JP: '日本', CA: 'カナダ', AU: 'オーストラリア', INT: '国際（条約・任意規格）' },
  };
  var STRINGS = {
    language: { zh: '语言', en: 'Language', ja: '言語' },
    jurisdiction: { zh: '法域', en: 'Jurisdiction', ja: '法域' },
    languageAria: { zh: '界面语言', en: 'Interface language', ja: '表示言語' },
    jurisdictionAria: { zh: '适用法域（当地最新法规）', en: 'Applicable jurisdiction (latest local laws)', ja: '適用法域（現地の最新法令）' },
    localeAria: { zh: '语言与法域', en: 'Language and jurisdiction', ja: '言語と法域' },
  };
  var EU = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'];
  var TZ_REGION = [
    [/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Kashgar)$/, 'CN'],
    [/^Asia\/(Tokyo)$/, 'JP'],
    [/^Europe\/London$/, 'GB'],
    [/^Europe\/(Berlin|Paris|Madrid|Rome|Amsterdam|Brussels|Vienna|Warsaw|Stockholm|Helsinki|Athens|Lisbon|Dublin|Prague|Budapest|Bucharest|Sofia|Zagreb|Ljubljana|Bratislava|Tallinn|Riga|Vilnius|Luxembourg|Valletta|Nicosia)$/, 'EU'],
    [/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Honolulu|Detroit|Indiana|Kentucky|Boise|Juneau)$/, 'US'],
    [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Whitehorse|Yellowknife|Iqaluit|Moncton|Goose_Bay)$/, 'CA'],
    [/^Australia\//, 'AU'],
  ];
  var PATTERNS = {
    en: [
      [/^(\d+) 项已填$/, '$1 filled'],
      [/^已填 (\d+) 项$/, '$1 filled'],
      [/^正在本地计算$/, 'Calculating locally'],
      [/^调用 (.+) …$/, 'Calling $1 …'],
      [/^暂无$/, 'None'],
    ],
    ja: [
      [/^(\d+) 项已填$/, '$1件入力済み'],
      [/^已填 (\d+) 项$/, '$1件入力済み'],
      [/^正在本地计算$/, 'ローカルで計算中'],
      [/^调用 (.+) …$/, '$1 を呼び出し中…'],
    ],
  };

  var lang = 'zh';
  var jurisdiction = 'CN';
  var manualJurisdiction = false;
  var observer = null;
  var translatedOnce = false; // 是否曾把界面渲染成非源语言（中文）；否则源语言下无需遍历 DOM
  var translateCaches = {};   // lang -> Map(trimmed source -> translated)
  var OBSERVE_OPTS = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title', 'alt'] };

  function dict(language) {
    var all = global.EnvDicts || {};
    return all[language] || {};
  }

  function regionOfTag(tag) {
    var raw = String(tag || '').replace(/_/g, '-');
    try {
      if (global.Intl && Intl.Locale) {
        var loc = new Intl.Locale(raw);
        if (loc.region) return String(loc.region).toUpperCase();
      }
    } catch (e) { /* 回退到手写解析 */ }
    var parts = raw.split('-');
    for (var i = parts.length - 1; i > 0; i -= 1) {
      if (/^[A-Za-z]{2}$/.test(parts[i])) return parts[i].toUpperCase();
    }
    return '';
  }

  function jurisdictionFromRegion(region) {
    var r = String(region || '').toUpperCase();
    if (!r) return '';
    if (r === 'CN') return 'CN';
    if (r === 'US') return 'US';
    if (r === 'GB' || r === 'UK') return 'GB';
    if (r === 'JP') return 'JP';
    if (r === 'CA') return 'CA';
    if (r === 'AU') return 'AU';
    if (EU.indexOf(r) >= 0) return 'EU';
    return 'INT';
  }

  function languageOfTag(tag) {
    var t = String(tag || '').toLowerCase();
    if (/^zh\b|^zh-/.test(t)) return 'zh';
    if (/^ja\b|^ja-/.test(t)) return 'ja';
    if (/^en\b|^en-/.test(t)) return 'en';
    return '';
  }

  function browserTags() {
    var list = [];
    try {
      if (global.navigator && Array.isArray(navigator.languages)) list = navigator.languages.slice();
      if (global.navigator && navigator.language) list.push(navigator.language);
    } catch (e) { /* ignore */ }
    return list.length ? list : ['zh-CN'];
  }

  function detectLanguage() {
    var tags = browserTags();
    for (var i = 0; i < tags.length; i += 1) {
      var l = languageOfTag(tags[i]);
      if (l) return l;
    }
    return 'zh';
  }

  function jurisdictionFromTag(tag) {
    var region = regionOfTag(tag);
    if (region) return jurisdictionFromRegion(region);
    var l = languageOfTag(tag);
    if (l === 'zh') return 'CN';
    if (l === 'ja') return 'JP';
    return '';
  }

  function timezoneJurisdiction() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* ignore */ }
    for (var i = 0; i < TZ_REGION.length; i += 1) if (TZ_REGION[i][0].test(tz)) return TZ_REGION[i][1];
    return '';
  }

  /** 浏览器语言 tag（含地区）→ 法域：先按语言列表的地区，再按时区兜底。 */
  function detectJurisdiction() {
    var tags = browserTags();
    for (var i = 0; i < tags.length; i += 1) {
      var code = jurisdictionFromTag(tags[i]);
      if (code) return code;
    }
    return timezoneJurisdiction() || 'INT';
  }

  function loadSaved() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function save() {
    try { global.localStorage.setItem(STORAGE_KEY, JSON.stringify({ lang: lang, jurisdiction: jurisdiction, manualJurisdiction: manualJurisdiction })); } catch (e) { /* ignore */ }
  }

  function initSettings() {
    var saved = loadSaved();
    lang = saved && SUPPORTED.indexOf(saved.lang) >= 0 ? saved.lang : detectLanguage();
    if (saved && ORDER.indexOf(saved.jurisdiction) >= 0) {
      jurisdiction = saved.jurisdiction;
      manualJurisdiction = !!saved.manualJurisdiction;
    } else {
      jurisdiction = detectJurisdiction();
      manualJurisdiction = false;
    }
    translatedOnce = lang !== 'zh';
  }

  function t(key, language) {
    var target = language || lang;
    if (target === 'zh') return key;
    if (!global.EnvDicts || !global.EnvDicts[target]) return key; // 词典按需加载中：先返回原文，不写缓存
    var cache = translateCaches[target] || (translateCaches[target] = new Map());
    var hit = cache.get(key);
    if (hit !== undefined) return hit;
    var d = dict(target);
    var out;
    if (Object.prototype.hasOwnProperty.call(d, key)) out = d[key];
    else {
      out = key;
      var patterns = PATTERNS[target] || [];
      for (var i = 0; i < patterns.length; i += 1) {
        if (patterns[i][0].test(key)) { out = key.replace(patterns[i][0], patterns[i][1]); break; }
      }
    }
    if (cache.size >= 6000) cache.clear();
    cache.set(key, out);
    return out;
  }

  function uiString(key) {
    return (STRINGS[key] && STRINGS[key][lang]) || (STRINGS[key] && STRINGS[key].zh) || key;
  }

  function jurisdictionName(code, language) {
    var l = language || lang;
    return (JURISDICTION_NAMES[l] && JURISDICTION_NAMES[l][code]) || (JURISDICTION_NAMES.zh[code]) || code;
  }

  /* ---------------- DOM localization (display-only) ---------------- */

  var textSource = typeof WeakMap === 'function' ? new WeakMap() : null;
  var textApplied = typeof WeakMap === 'function' ? new WeakMap() : null;
  var attrSource = typeof WeakMap === 'function' ? new WeakMap() : null;
  var attrApplied = typeof WeakMap === 'function' ? new WeakMap() : null;
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };

  function translateString(source, target) {
    if (!source) return source;
    if (target === 'zh') return source;
    var trimmed = source.trim();
    if (!trimmed) return source;
    var translated = t(trimmed, target);
    if (translated === trimmed) return source;
    return source.replace(trimmed, translated);
  }

  function localizeTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    if (lang === 'zh' && !translatedOnce) return;
    var parent = node.parentNode;
    if (parent && parent.nodeType === 1 && (SKIP_TAGS[parent.tagName] || parent.hasAttribute('data-i18n-skip'))) return;
    var current = node.nodeValue;
    var raw;
    if (textApplied && textApplied.get(node) === current && textSource && textSource.has(node)) {
      raw = textSource.get(node);
    } else {
      raw = current;
      if (textSource) textSource.set(node, raw);
    }
    var next = translateString(raw, lang);
    if (next !== current) {
      node.nodeValue = next;
      if (textApplied) textApplied.set(node, next);
    } else if (textApplied) {
      textApplied.set(node, current);
    }
  }

  function localizeElementAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    if (lang === 'zh' && !translatedOnce) return;
    if (el.hasAttribute('data-i18n-skip')) return;
    var originals = attrSource && attrSource.get(el);
    for (var i = 0; i < ATTRS.length; i += 1) {
      var name = ATTRS[i];
      if (!el.hasAttribute(name)) continue;
      var current = el.getAttribute(name);
      var applied = attrApplied && attrApplied.get(el);
      var raw;
      if (applied && applied[name] === current && originals && Object.prototype.hasOwnProperty.call(originals, name)) raw = originals[name];
      else {
        raw = current;
        if (!originals) { originals = {}; if (attrSource) attrSource.set(el, originals); }
        if (originals) originals[name] = raw;
      }
      var next = translateString(raw, lang);
      if (next !== current) el.setAttribute(name, next);
      if (attrApplied) {
        var m = attrApplied.get(el);
        if (!m) { m = {}; attrApplied.set(el, m); }
        m[name] = next;
      }
    }
  }

  function localizeRoot(root) {
    if (!root) return;
    if (lang === 'zh' && !translatedOnce) return;
    if (root.nodeType === 3) { localizeTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (root.hasAttribute('data-i18n-skip') || SKIP_TAGS[root.tagName]) return;
      localizeElementAttrs(root);
    }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (node) {
        if (node.nodeType === 1 && (SKIP_TAGS[node.tagName] || node.hasAttribute('data-i18n-skip'))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    var node = walker.nextNode();
    while (node) {
      if (node.nodeType === 3) localizeTextNode(node);
      else if (node.nodeType === 1) localizeElementAttrs(node);
      node = walker.nextNode();
    }
  }

  function localizeMeta() {
    try {
      var title = document.querySelector('title');
      if (title) localizeTextNode(title.firstChild || title.appendChild(document.createTextNode('清源 · 环境合规工作台')));
      var desc = document.querySelector('meta[name="description"]');
      if (desc) localizeElementAttrs(desc);
    } catch (e) { /* ignore */ }
  }

  /* ---------------- language assets: loaded on demand ---------------- */

  var PACK_SRC = {
    dicts: 'assets/i18n-dicts.js',
    jaLaws: 'assets/laws-ja.js',
    report: 'assets/report-i18n.global.js',
  };
  var packRequests = {};

  function loadScriptOnce(src) {
    if (packRequests[src]) return packRequests[src];
    if (typeof document === 'undefined') return Promise.resolve();
    packRequests[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { packRequests[src] = null; reject(new Error('failed to load ' + src)); };
      (document.head || document.documentElement).appendChild(s);
    });
    return packRequests[src];
  }

  function packReady(name) {
    if (name === 'dicts') return !!global.EnvDicts;
    if (name === 'jaLaws') return !!global.JP_LAW_JA;
    if (name === 'report') return !!global.ReportI18n;
    return true;
  }

  /** 按需加载语言资源；加载失败只影响该语言的翻译显示，不阻塞界面。 */
  function ensurePack(name) {
    if (packReady(name)) return Promise.resolve();
    var src = PACK_SRC[name];
    if (!src) return Promise.resolve();
    return loadScriptOnce(src).catch(function () { /* keep original text */ });
  }

  /** 非中文界面需要的资源：界面词典 + 报告翻译器；日语再加日本法令包。 */
  function ensureLanguagePack(language) {
    if (!language || language === 'zh') return Promise.resolve();
    var tasks = [ensurePack('dicts'), ensurePack('report')];
    if (language === 'ja') tasks.push(ensurePack('jaLaws'));
    return Promise.all(tasks);
  }

  function applyLanguage(next) {
    if (SUPPORTED.indexOf(next) < 0) return Promise.resolve();
    lang = next;
    if (lang !== 'zh') translatedOnce = true;
    save();
    return ensureLanguagePack(lang).then(function () {
      if (observer) observer.disconnect();
      try { document.documentElement.setAttribute('lang', HTML_LANG[lang] || 'zh-CN'); } catch (e) { /* ignore */ }
      var html = document.documentElement;
      localizeMeta();
      localizeRoot(html);
      syncControls();
      if (observer) observer.observe(document.documentElement, OBSERVE_OPTS);
      emit('env:languagechange', { lang: lang });
    });
  }

  function applyJurisdiction(code, manual) {
    if (ORDER.indexOf(code) < 0) return;
    jurisdiction = code;
    if (manual) manualJurisdiction = true;
    save();
    syncControls();
    emit('env:jurisdictionchange', { jurisdiction: jurisdiction, manual: !!manual });
  }

  function emit(name, detail) {
    try {
      if (typeof global.CustomEvent === 'function') document.dispatchEvent(new global.CustomEvent(name, { detail: detail }));
    } catch (e) { /* ignore */ }
  }

  /** 语言变化时，重绘与法域相关的控件。 */
  function syncControls() {
    try {
      var langSel = document.getElementById('lang-select');
      if (langSel) {
        langSel.innerHTML = SUPPORTED.map(function (c) { return '<option value="' + c + '">' + NATIVE_LABELS[c] + '</option>'; }).join('');
        langSel.value = lang;
      }
      var jurSel = document.getElementById('jurisdiction-select');
      if (jurSel) {
        jurSel.innerHTML = ORDER.map(function (c) { return '<option value="' + c + '">' + jurisdictionName(c, lang) + '</option>'; }).join('');
        jurSel.value = jurisdiction;
      }
      var controls = document.getElementById('locale-controls');
      if (controls) {
        controls.setAttribute('aria-label', uiString('localeAria'));
        var labels = controls.querySelectorAll('[data-locale-label]');
        for (var i = 0; i < labels.length; i += 1) {
          var key = labels[i].getAttribute('data-locale-label') === 'lang' ? 'language' : 'jurisdiction';
          labels[i].textContent = uiString(key);
          var sel = labels[i].parentNode && labels[i].parentNode.querySelector('select');
          if (sel) sel.setAttribute('aria-label', key === 'language' ? uiString('languageAria') : uiString('jurisdictionAria'));
        }
      }
    } catch (e) { /* ignore */ }
  }

  var pendingMutations = null;
  function flushMutations() {
    var list = pendingMutations;
    pendingMutations = null;
    if (!list) return;
    if (lang === 'zh' && !translatedOnce) return;
    for (var i = 0; i < list.length; i += 1) {
      var m = list[i];
      if (!m.target || !m.target.isConnected) continue;
      if (m.type === 'characterData') {
        if (textApplied && textApplied.get(m.target) === m.target.nodeValue) continue;
        localizeTextNode(m.target);
      } else if (m.type === 'attributes') {
        var applied = attrApplied && attrApplied.get(m.target);
        if (applied && applied[m.attributeName] === m.target.getAttribute(m.attributeName)) continue;
        localizeElementAttrs(m.target);
      } else if (m.type === 'childList') {
        for (var j = 0; j < m.addedNodes.length; j += 1) {
          var node = m.addedNodes[j];
          if (node.nodeType === 3) localizeTextNode(node);
          else if (node.nodeType === 1) {
            if (node.isConnected === false) continue;
            if (node.hasAttribute('data-i18n-skip') || SKIP_TAGS[node.tagName]) continue;
            if (node.parentElement && node.parentElement.closest('[data-i18n-skip]')) continue;
            localizeRoot(node);
          }
        }
      }
    }
  }

  function startObserver() {
    if (observer || typeof MutationObserver !== 'function') return;
    if (lang !== 'zh') translatedOnce = true;
    observer = new MutationObserver(function (mutations) {
      if (lang === 'zh' && !translatedOnce) return;
      if (!pendingMutations) {
        pendingMutations = [];
        Promise.resolve().then(flushMutations);
      }
      for (var i = 0; i < mutations.length; i += 1) pendingMutations.push(mutations[i]);
    });
    observer.observe(document.documentElement, OBSERVE_OPTS);
  }

  initSettings();

  global.EnvLang = {
    SUPPORTED: SUPPORTED,
    ORDER: ORDER,
    get lang() { return lang; },
    get jurisdiction() { return jurisdiction; },
    get manualJurisdiction() { return manualJurisdiction; },
    getLanguage: function () { return lang; },
    getJurisdiction: function () { return jurisdiction; },
    detectLanguage: detectLanguage,
    detectJurisdiction: detectJurisdiction,
    jurisdictionFromRegion: jurisdictionFromRegion,
    jurisdictionFromTag: jurisdictionFromTag,
    regionOfTag: regionOfTag,
    jurisdictionName: jurisdictionName,
    t: t,
    uiString: uiString,
    applyLanguage: applyLanguage,
    ensureLanguagePack: ensureLanguagePack,
    applyJurisdiction: applyJurisdiction,
    localizeRoot: localizeRoot,
    startObserver: startObserver,
    syncControls: syncControls,
  };
})(typeof window !== 'undefined' ? window : globalThis);
