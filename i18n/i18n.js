(function () {
  'use strict';

  const STORAGE_KEY = 'gc_site_lang_v1';

  const LANGUAGES = [
    { code: 'en', short: 'EN', name: 'English', rtl: false },
    { code: 'ro', short: 'RO', name: 'Română', rtl: false },
    { code: 'es', short: 'ES', name: 'Español', rtl: false },
    { code: 'fr', short: 'FR', name: 'Français', rtl: false },
    { code: 'de', short: 'DE', name: 'Deutsch', rtl: false },
    { code: 'it', short: 'IT', name: 'Italiano', rtl: false },
    { code: 'pt', short: 'PT', name: 'Português', rtl: false },
    { code: 'ru', short: 'RU', name: 'Русский', rtl: false },
    { code: 'uk', short: 'UK', name: 'Українська', rtl: false },
    { code: 'pl', short: 'PL', name: 'Polski', rtl: false },
    { code: 'nl', short: 'NL', name: 'Nederlands', rtl: false },
    { code: 'el', short: 'EL', name: 'Ελληνικά', rtl: false },
    { code: 'sv', short: 'SV', name: 'Svenska', rtl: false },
    { code: 'cs', short: 'CS', name: 'Čeština', rtl: false },
    { code: 'da', short: 'DA', name: 'Dansk', rtl: false },
    { code: 'ar', short: 'AR', name: 'العربية', rtl: true },
    { code: 'zh', short: '中文', name: '简体中文', rtl: false },
    { code: 'zh_Hant', short: '繁體', name: '繁體中文', rtl: false },
  ];

  const langByCode = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));
  const dictCache = {};
  const originalsText = new WeakMap();
  const originalsHtml = new WeakMap();
  const originalsPlaceholder = new WeakMap();
  let currentLang = 'en';

  function getBasePath() {
    const script = document.currentScript ||
      document.querySelector('script[src*="i18n/i18n.js"]');
    if (script && script.getAttribute('src')) {
      return script.getAttribute('src').replace(/i18n\.js(\?.*)?$/, '');
    }
    return 'i18n/';
  }

  const BASE_PATH = getBasePath();
  const EXTRA_PACK = (document.documentElement.getAttribute('data-i18n-extra') || '').trim();

  function injectStyles() {
    if (document.getElementById('gc-i18n-styles')) return;
    const style = document.createElement('style');
    style.id = 'gc-i18n-styles';
    style.textContent = `
      .gc-lang-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      .gc-lang-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.42rem;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #F8FAFC;
        padding: 0.44rem 0.8rem;
        border-radius: 999px;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.2s ease;
        white-space: nowrap;
      }
      .gc-lang-btn:hover {
        border-color: rgba(0, 240, 255, 0.45);
        background: rgba(0, 240, 255, 0.10);
        color: #00F0FF;
      }
      .gc-lang-menu {
        position: absolute;
        top: calc(100% + 10px);
        right: 0;
        width: 210px;
        max-height: 340px;
        overflow-y: auto;
        background: rgba(14, 12, 34, 0.97);
        backdrop-filter: blur(22px);
        -webkit-backdrop-filter: blur(22px);
        border: 1px solid rgba(121, 40, 202, 0.4);
        border-radius: 16px;
        padding: 0.4rem;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.82);
        display: none;
        z-index: 500;
      }
      [dir="rtl"] .gc-lang-menu {
        right: auto;
        left: 0;
      }
      .gc-lang-menu.open {
        display: block;
      }
      .gc-lang-menu::-webkit-scrollbar { width: 5px; }
      .gc-lang-menu::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.16);
        border-radius: 8px;
      }
      .gc-lang-opt {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 0.55rem 0.75rem;
        border: none;
        background: transparent;
        color: #CBD5E1;
        font-family: inherit;
        font-size: 0.84rem;
        font-weight: 500;
        border-radius: 10px;
        cursor: pointer;
        text-align: left;
        transition: background 0.15s, color 0.15s;
      }
      .gc-lang-opt:hover {
        background: rgba(121, 40, 202, 0.22);
        color: #FFF;
      }
      .gc-lang-opt.active {
        background: rgba(0, 240, 255, 0.14);
        color: #00F0FF;
        font-weight: 700;
      }
      .gc-lang-code {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.7rem;
        opacity: 0.7;
      }
      .gc-mobile-lang-select {
        width: 100%;
        padding: 0.72rem 0.95rem;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #F8FAFC;
        font-family: inherit;
        font-size: 0.88rem;
        font-weight: 600;
        outline: none;
      }
      .gc-mobile-lang-select option {
        background: #0E0C22;
        color: #F8FAFC;
      }
      .gc-legal-en-note {
        display: none;
        margin-bottom: 1.25rem;
        padding: 0.75rem 1rem;
        border-radius: 12px;
        background: rgba(0, 240, 255, 0.07);
        border: 1px solid rgba(0, 240, 255, 0.25);
        color: #CBD5E1;
        font-size: 0.86rem;
      }
      .gc-legal-en-note.visible {
        display: block;
      }
    `;
    document.head.appendChild(style);
  }

  function snapshotOriginals() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!originalsText.has(el)) originalsText.set(el, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      if (!originalsHtml.has(el)) originalsHtml.set(el, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      if (!originalsPlaceholder.has(el)) {
        originalsPlaceholder.set(el, el.getAttribute('placeholder') || '');
      }
    });
  }

  async function loadDict(code) {
    if (code === 'en') return null;
    const cacheKey = EXTRA_PACK ? code + ':' + EXTRA_PACK : code;
    if (dictCache[cacheKey]) return dictCache[cacheKey];
    try {
      const urls = [BASE_PATH + code + '.json'];
      if (EXTRA_PACK) urls.push(BASE_PATH + EXTRA_PACK + '/' + code + '.json');
      const results = await Promise.all(
        urls.map((u) => fetch(u, { cache: 'default' }).then((r) => (r.ok ? r.json() : null)).catch(() => null))
      );
      if (!results[0] && !results[1]) return null;
      const merged = Object.assign({}, results[0] || {}, results[1] || {});
      dictCache[cacheKey] = merged;
      dictCache[code] = merged;
      return merged;
    } catch (_) {
      return null;
    }
  }

  function updateControlsUI(code) {
    const info = langByCode[code] || langByCode.en;
    document.querySelectorAll('.gc-lang-btn-label').forEach((el) => {
      el.textContent = info.short;
    });
    document.querySelectorAll('.gc-lang-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === code);
    });
    document.querySelectorAll('.gc-mobile-lang-select').forEach((sel) => {
      if (sel.value !== code) sel.value = code;
    });
    document.querySelectorAll('.gc-legal-en-note').forEach((note) => {
      note.classList.toggle('visible', code !== 'en');
    });
  }

  async function setLanguage(code, { persist = true } = {}) {
    if (!langByCode[code]) code = 'en';
    snapshotOriginals();
    const dict = await loadDict(code);
    currentLang = code;

    const info = langByCode[code];
    document.documentElement.lang = code === 'zh_Hant' ? 'zh-Hant' : code;
    document.documentElement.dir = info.rtl ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict && typeof dict[key] === 'string') {
        el.textContent = dict[key];
      } else if (originalsText.has(el)) {
        el.textContent = originalsText.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict && typeof dict[key] === 'string') {
        el.innerHTML = dict[key];
      } else if (originalsHtml.has(el)) {
        el.innerHTML = originalsHtml.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict && typeof dict[key] === 'string') {
        el.setAttribute('placeholder', dict[key]);
      } else if (originalsPlaceholder.has(el)) {
        el.setAttribute('placeholder', originalsPlaceholder.get(el));
      }
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch (_) {}
    }

    updateControlsUI(code);
    window.__ghostI18nDict = dict || {};
    window.dispatchEvent(
      new CustomEvent('gc:languagechange', { detail: { lang: code, dict: dict || {} } })
    );
  }

  function mountSwitchers() {
    document.querySelectorAll('[data-lang-switcher]').forEach((host) => {
      if (host.dataset.mounted === '1') return;
      host.dataset.mounted = '1';

      if (host.getAttribute('data-lang-switcher') === 'mobile') {
        const sel = document.createElement('select');
        sel.className = 'gc-mobile-lang-select';
        sel.setAttribute('aria-label', 'Select language');
        LANGUAGES.forEach((l) => {
          const opt = document.createElement('option');
          opt.value = l.code;
          opt.textContent = '🌐 ' + l.name + ' (' + l.short + ')';
          sel.appendChild(opt);
        });
        sel.addEventListener('change', () => setLanguage(sel.value));
        host.appendChild(sel);
        return;
      }

      const wrap = document.createElement('div');
      wrap.className = 'gc-lang-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gc-lang-btn';
      btn.setAttribute('aria-label', 'Select language');
      btn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' +
        ' <span class="gc-lang-btn-label">EN</span> ' +
        '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.8" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

      const menu = document.createElement('div');
      menu.className = 'gc-lang-menu';

      LANGUAGES.forEach((l) => {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'gc-lang-opt';
        opt.dataset.lang = l.code;
        opt.innerHTML = '<span>' + l.name + '</span><span class="gc-lang-code">' + l.short + '</span>';
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          menu.classList.remove('open');
          setLanguage(l.code);
        });
        menu.appendChild(opt);
      });

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.gc-lang-menu.open').forEach((m) => {
          if (m !== menu) m.classList.remove('open');
        });
        menu.classList.toggle('open');
      });

      wrap.appendChild(btn);
      wrap.appendChild(menu);
      host.appendChild(wrap);
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.gc-lang-menu.open').forEach((m) => m.classList.remove('open'));
    });
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').trim();
      if (q && langByCode[q]) return q;
    } catch (_) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && langByCode[saved]) return saved;
    } catch (_) {}
    // Default is always English as requested
    return 'en';
  }

  window.GhostI18n = {
    languages: LANGUAGES,
    setLanguage,
    getLanguage: () => currentLang,
    t: (key, fallback) => {
      const d = dictCache[currentLang];
      return (d && typeof d[key] === 'string') ? d[key] : fallback;
    },
  };

  function boot() {
    injectStyles();
    snapshotOriginals();
    mountSwitchers();
    const initial = resolveInitialLang();
    if (initial !== 'en') {
      setLanguage(initial, { persist: false });
    } else {
      updateControlsUI('en');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
