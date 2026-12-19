(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const ICONS = {
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    chrome: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    gitBranch: '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    arrows: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    columns: '<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/><line x1="5.5" y1="9" x2="7.5" y2="9"/><line x1="16.5" y1="9" x2="18.5" y2="9"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
    gitMerge: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
    navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    package: '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>'
  };

  const GITHUB_PATH = 'M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.05.78 2.13v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z';

  function icon(name) {
    if (name === 'github') {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + GITHUB_PATH + '"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  const I18N = {
    pageTitle: { zh: 'LocalKit — 本地优先的 macOS 工具集', en: 'LocalKit — Local-first macOS tools' },
    pageDesc: { zh: 'LocalKit — Vela、Markdown Flow Studio、Text Diff Studio 等本地优先的 macOS 应用与 Chrome 扩展合集，完全离线，数据不出本机。', en: 'LocalKit — a local-first collection of macOS apps and Chrome extensions: Vela, Markdown Flow Studio and Text Diff Studio. Fully offline, your data stays on your device.' },
    navProducts: { zh: '产品', en: 'Apps' },
    navDownload: { zh: '下载', en: 'Download' },
    navInstall: { zh: '安装说明', en: 'Install' },
    heroEyebrow: { zh: '本地优先 · 完全离线 · 原生体验', en: 'Local-first · Fully offline · Native' },
    heroTitle: { zh: '好用的本地工具，<br><span class="grad">都在这一个 Dock 里</span>', en: 'Local-first tools,<br><span class="grad">all in one Dock</span>' },
    heroSub: { zh: 'LocalKit 是我独立设计并开发的 macOS 应用与浏览器扩展合集：Vela、Markdown Flow Studio 与 Text Diff Studio。原生手感、断网可用，数据只留在你的设备上。', en: 'LocalKit is a small collection of macOS apps and browser extensions I design and build: Vela, Markdown Flow Studio and Text Diff Studio. Native feel, works offline, and your data never leaves your device.' },
    dockHint: { zh: '悬停放大 · 点击图标直达产品', en: 'Hover to magnify · Click an icon to jump to the app' },
    ctaExplore: { zh: '浏览全部产品', en: 'Explore all apps' },
    githubRepo: { zh: 'GitHub 仓库', en: 'GitHub' },
    value1Title: { zh: '完全离线', en: 'Fully offline' },
    value1Desc: { zh: '零网络请求，断网也能正常使用。', en: 'Zero network requests — works with Wi-Fi off.' },
    value2Title: { zh: '隐私优先', en: 'Privacy first' },
    value2Desc: { zh: '所有内容只在本地处理，不上传任何服务器。', en: 'Everything is processed locally; nothing is uploaded.' },
    value3Title: { zh: '原生体验', en: 'Native feel' },
    value3Desc: { zh: '为 macOS 与 Chromium 深度打磨的细节与快捷键。', en: 'Polished details and shortcuts tailored for macOS and Chromium.' },
    productsKicker: { zh: 'APPS & EXTENSIONS', en: 'APPS & EXTENSIONS' },
    productsTitle: { zh: '三款工具，一个理念', en: 'Three tools, one idea' },
    productsSub: { zh: '都从「本地优先」出发：装好即用、双击即开、越用越顺手。', en: 'All built local-first: install, double-click, and they just work.' },
    featuresTitle: { zh: '功能一览', en: "What's inside" },
    downloadZip: { zh: '下载压缩包', en: 'Download ZIP' },
    quarkPan: { zh: '夸克网盘', en: 'Quark Pan' },
    extractCode: { zh: '提取码', en: 'Code' },
    copyCode: { zh: '复制提取码', en: 'Copy code' },
    viewSource: { zh: '查看源码', en: 'Source' },
    downloadKicker: { zh: 'DOWNLOAD', en: 'DOWNLOAD' },
    downloadTitle: { zh: '下载与安装', en: 'Download & install' },
    downloadSub: { zh: '每个产品打包为一个压缩包，通过夸克网盘分享。点击按钮直达下载，安装步骤见下方。', en: 'Each product ships as a single ZIP shared via Quark Pan. Grab it below, then follow the quick install steps.' },
    installKicker: { zh: 'QUICK START', en: 'QUICK START' },
    installTitle: { zh: '安装说明', en: 'Quick install' },
    macInstallTitle: { zh: 'macOS 应用', en: 'macOS app' },
    macStep1: { zh: '下载并解压压缩包，把 <code>.app</code> 拖进「应用程序」文件夹。', en: 'Download and unzip, then drag the <code>.app</code> into Applications.' },
    macStep2: { zh: '应用为临时签名（ad-hoc）：首次打开若提示无法验证，请右键 → 打开；或在「终端」执行下方命令移除隔离属性。', en: 'Apps are ad-hoc signed. If macOS blocks the first launch, right-click → Open, or run the command below in Terminal to clear the quarantine flag.' },
    chromeInstallTitle: { zh: 'Chrome 扩展', en: 'Chrome extension' },
    chromeInstallNote: { zh: '适用于 Markdown Flow Studio 与 Text Diff Studio', en: 'For Markdown Flow Studio and Text Diff Studio' },
    chromeStep1: { zh: '解压压缩包中的 Chrome 扩展包（<code>.zip</code>）。', en: 'Unzip the Chrome extension package from the archive.' },
    chromeStep2: { zh: '打开 <code>chrome://extensions</code>，开启右上角「开发者模式」。', en: 'Open <code>chrome://extensions</code> and turn on Developer mode.' },
    chromeStep3: { zh: '点击「加载已解压的扩展程序」，选择解压后的扩展目录；点击工具栏图标即可在新标签页打开完整工作区。', en: 'Click Load unpacked and choose the unzipped extension folder; click the toolbar icon to open it in a new tab.' },
    chromeNote: { zh: '扩展仅申请 <code>storage</code> 权限用于记住已打开的标签页，不收集任何数据，断网也可正常使用。', en: 'The extension only requests <code>storage</code> to remember its tab — no data collection, fully usable offline.' },
    footerTagline: { zh: '本地优先的 macOS 应用与 Chrome 扩展合集，由 renzhifan 设计与开发。', en: 'A local-first collection of macOS apps and Chrome extensions, designed & built by renzhifan.' },
    footerCopy: { zh: '© {year} LocalKit · 所有工具均在本地离线运行，数据不出本机。', en: '© {year} LocalKit · All tools run locally and offline — your data never leaves your device.' },
    themeToggle: { zh: '切换亮暗主题', en: 'Toggle light / dark theme' },
    close: { zh: '关闭', en: 'Close' },
    prev: { zh: '上一张', en: 'Previous' },
    next: { zh: '下一张', en: 'Next' },
    copy: { zh: '复制命令', en: 'Copy command' },
    copied: { zh: '已复制到剪贴板', en: 'Copied to clipboard' }
  };

  const state = {
    lang: 'zh',
    theme: 'light',
    gallery: {},
    tokens: {}
  };

  const productMap = {};
  DATA.products.forEach(function (p) { productMap[p.id] = p; });

  const pad = function (n) { return String(n).padStart(2, '0'); };
  const esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  const t = function (key) { return I18N[key][state.lang]; };
  const L = function (obj) { return esc(obj[state.lang]); };

  function accentStyle(p) {
    return '--accent:' + p.accent + ';--accent-rgb:' + p.accentRgb +
      ';--accent-ink-light:' + p.accentInkLight + ';--accent-ink-dark:' + p.accentInkDark;
  }

  function initLang() {
    try {
      const saved = localStorage.getItem('localkit-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || 'zh').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }

  /* ---------- static i18n ---------- */
  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      n.textContent = t(n.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (n) {
      n.innerHTML = t(n.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) {
      n.setAttribute('aria-label', t(n.dataset.i18nAria));
    });
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('pageTitle');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('pageDesc'));
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang));
    });
    const copy = document.getElementById('footerCopy');
    if (copy) copy.textContent = t('footerCopy').replace('{year}', DATA.brand.year);
  }

  /* ---------- dock ---------- */
  function renderDock() {
    const dock = document.getElementById('dock');
    dock.innerHTML = DATA.products.map(function (p) {
      return '<a class="dock-item" href="#' + p.id + '" aria-label="' + esc(p.name) + '">' +
        '<span class="dock-tip">' + esc(p.name) + '</span>' +
        '<img src="' + p.icon + '" alt="' + esc(p.name) + '" draggable="false">' +
        '</a>';
    }).join('');
    attachDockMagnify(dock);
  }

  function attachDockMagnify(dock) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let centers = [];
    const items = function () { return Array.prototype.slice.call(dock.children); };
    const measure = function () {
      centers = items().map(function (el) {
        el.style.transform = '';
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    };
    dock.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse' && !reduced) measure();
    });
    dock.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reduced) return;
      if (!centers.length) measure();
      items().forEach(function (el, i) {
        const d = Math.abs(e.clientX - centers[i]);
        const f = Math.max(0, 1 - d / 150);
        const s = 1 + 0.3 * f * f;
        el.style.transform = 'translateY(' + (-(s - 1) * 40).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
      });
    });
    dock.addEventListener('pointerleave', function () {
      centers = [];
      items().forEach(function (el) { el.style.transform = ''; });
    });
  }

  /* ---------- products ---------- */
  function productHTML(p, idx) {
    const shots = p.shots;
    const multi = shots.length > 1;
    let start = state.gallery[p.id] || 0;
    if (start < 0 || start >= shots.length) start = 0;
    state.gallery[p.id] = start;
    const link = DATA.downloadLinks[p.id] || '#';

    return '<article class="product reveal' + (idx % 2 === 1 ? ' reverse' : '') + '" id="' + p.id + '" style="' + accentStyle(p) + '">' +
      '<div class="product-main">' +
        '<div class="product-info">' +
          '<div class="product-title">' +
            '<img class="product-icon" src="' + p.icon + '" alt="' + esc(p.name) + '" loading="lazy">' +
            '<div><h3>' + esc(p.name) + '</h3><p class="product-tagline">' + L(p.tagline) + '</p></div>' +
          '</div>' +
          '<p class="product-desc">' + L(p.description) + '</p>' +
          '<div class="chips">' + p.platforms.map(function (pl) {
            return '<span class="chip">' + icon(pl.icon) + L(pl.label) + '</span>';
          }).join('') + '</div>' +
          '<ul class="highlights">' + p.highlights.map(function (h) {
            return '<li><span class="hl-icon">' + icon(h.icon) + '</span>' +
              '<div><strong>' + L(h.title) + '</strong><span>' + L(h.desc) + '</span></div></li>';
          }).join('') + '</ul>' +
          '<div class="product-actions">' +
            '<a class="btn btn-primary" href="' + esc(link) + '" target="_blank" rel="noopener">' + icon('download') + t('downloadZip') + '</a>' +
            '<a class="btn btn-ghost" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + icon('github') + t('viewSource') + '</a>' +
          '</div>' +
          codeRowHTML(p.id) +
          '<p class="deliverable">' + icon('package') + L(p.deliverables) + '</p>' +
        '</div>' +
        '<div class="product-media">' +
          '<div class="window">' +
            '<div class="window-bar"><span class="lights"><i></i><i></i><i></i></span>' +
              '<span class="window-title">' + esc(p.windowTitle) + '</span></div>' +
            '<div class="stage" data-stage="' + p.id + '">' +
              '<img class="shot" src="' + shots[start].src + '" alt="' + esc(p.name) + ' — ' + L(shots[start]) + '" data-shot-img="' + p.id + '" loading="lazy" decoding="async">' +
              '<div class="stage-caption">' +
                '<span class="cap-text" data-cap="' + p.id + '">' + L(shots[start]) + '</span>' +
                '<span class="cap-count" data-count="' + p.id + '">' + pad(start + 1) + ' / ' + pad(shots.length) + '</span>' +
              '</div>' +
              (multi
                ? '<button type="button" class="stage-nav prev" data-nav="' + p.id + '" data-dir="-1" aria-label="' + t('prev') + '">' + icon('chevronLeft') + '</button>' +
                  '<button type="button" class="stage-nav next" data-nav="' + p.id + '" data-dir="1" aria-label="' + t('next') + '">' + icon('chevronRight') + '</button>'
                : '') +
            '</div>' +
            (multi
              ? '<div class="thumbs" data-thumbs="' + p.id + '">' + shots.map(function (s, i) {
                  return '<button type="button" class="thumb' + (i === start ? ' active' : '') + '" data-thumb="' + p.id + '" data-i="' + i + '" aria-label="' + esc(p.name) + ' ' + (i + 1) + '">' +
                    '<img src="' + s.src + '" alt="" loading="lazy" decoding="async"></button>';
                }).join('') + '</div>'
              : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="product-features">' +
        '<h4 class="features-title">' + t('featuresTitle') + '</h4>' +
        '<div class="features-grid">' + p.features.map(function (f) {
          return '<div class="feature"><span class="feature-icon">' + icon(f.icon) + '</span>' +
            '<h5>' + L(f.title) + '</h5><p>' + L(f.desc) + '</p></div>';
        }).join('') + '</div>' +
      '</div>' +
    '</article>';
  }

  function renderProducts() {
    document.getElementById('productList').innerHTML = DATA.products.map(productHTML).join('');
  }

  function setShot(id, idx, animate) {
    const p = productMap[id];
    if (!p) return;
    const n = p.shots.length;
    idx = ((idx % n) + n) % n;
    state.gallery[id] = idx;
    const stage = document.querySelector('[data-stage="' + id + '"]');
    const img = document.querySelector('[data-shot-img="' + id + '"]');
    const cap = document.querySelector('[data-cap="' + id + '"]');
    const count = document.querySelector('[data-count="' + id + '"]');
    if (!img) return;
    const s = p.shots[idx];
    const token = (state.tokens[id] || 0) + 1;
    state.tokens[id] = token;

    const apply = function () {
      if (state.tokens[id] !== token) return;
      img.src = s.src;
      img.alt = p.name + ' — ' + s[state.lang];
      if (cap) cap.textContent = s[state.lang];
      if (count) count.textContent = pad(idx + 1) + ' / ' + pad(n);
      document.querySelectorAll('[data-thumb="' + id + '"]').forEach(function (b) {
        const active = Number(b.dataset.i) === idx;
        b.classList.toggle('active', active);
        if (active && b.scrollIntoView) {
          b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
        }
      });
      if (stage) stage.classList.remove('switching');
    };

    if (animate === false || !stage) { apply(); return; }
    stage.classList.add('switching');
    const pre = new Image();
    pre.onload = apply;
    pre.onerror = apply;
    pre.src = s.src;
  }

  function codeRowHTML(id) {
    const code = DATA.downloadCodes && DATA.downloadCodes[id];
    if (!code) return '';
    return '<p class="code-row">' + icon('key') + '<span>' + t('extractCode') + '</span>' +
      '<button type="button" class="code-chip" data-copy="' + esc(code) + '" aria-label="' + t('copyCode') + '">' +
      '<span class="code-val">' + esc(code) + '</span><span class="code-ico">' + icon('copy') + '</span></button></p>';
  }

  /* ---------- download grid & commands ---------- */
  function renderDownloadGrid() {
    const links = DATA.downloadLinks;
    document.getElementById('downloadGrid').innerHTML = DATA.products.map(function (p) {
      const link = links[p.id] || '#';
      return '<div class="download-card reveal" style="' + accentStyle(p) + '">' +
        '<div class="dc-head">' +
          '<img src="' + p.icon + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<div><h3>' + esc(p.name) + '</h3><p>' + L(p.tagline) + '</p></div>' +
        '</div>' +
        '<p class="dc-deliver">' + icon('package') + L(p.deliverables) + '</p>' +
        '<div class="chips">' + p.platforms.map(function (pl) {
          return '<span class="chip">' + icon(pl.icon) + L(pl.label) + '</span>';
        }).join('') + '</div>' +
        '<div class="dc-actions">' +
          '<a class="btn btn-primary btn-block" href="' + esc(link) + '" target="_blank" rel="noopener">' +
            icon('download') + t('downloadZip') + '<span class="btn-meta">· ' + t('quarkPan') + '</span></a>' +
          '<a class="btn btn-ghost btn-block" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + icon('github') + 'GitHub</a>' +
        '</div>' +
        codeRowHTML(p.id) +
      '</div>';
    }).join('');
  }

  function renderMacCommands() {
    document.getElementById('macCommands').innerHTML = DATA.products.map(function (p) {
      return '<div class="cmd">' +
        '<div class="cmd-label"><img src="' + p.icon + '" alt="">' + esc(p.appName) + '</div>' +
        '<div class="cmd-line">' +
          '<code>' + esc(p.macCommand) + '</code>' +
          '<button type="button" class="copy-btn" data-copy="' + esc(p.macCommand) + '" aria-label="' + t('copy') + '">' + icon('copy') + '</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ---------- reveal ---------- */
  let revealObserver = null;
  function setupReveals() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(function (el) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94) {
        el.classList.add('in');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* ---------- lightbox ---------- */
  const lbEls = {
    root: document.getElementById('lightbox'),
    img: document.getElementById('lbImg'),
    cap: document.getElementById('lbCap'),
    count: document.getElementById('lbCount'),
    close: document.getElementById('lbClose'),
    prev: document.getElementById('lbPrev'),
    next: document.getElementById('lbNext')
  };
  const lb = { open: false, productId: null, index: 0, lastFocus: null };

  function renderLightbox() {
    const p = productMap[lb.productId];
    if (!p) return;
    const s = p.shots[lb.index];
    lbEls.img.src = s.src;
    lbEls.img.alt = p.name + ' — ' + s[state.lang];
    lbEls.cap.textContent = s[state.lang];
    lbEls.count.textContent = pad(lb.index + 1) + ' / ' + pad(p.shots.length);
    const multi = p.shots.length > 1;
    lbEls.prev.hidden = !multi;
    lbEls.next.hidden = !multi;
  }

  function openLightbox(id, idx) {
    const p = productMap[id];
    if (!p) return;
    lb.open = true;
    lb.productId = id;
    lb.index = Math.min(Math.max(0, idx || 0), p.shots.length - 1);
    lb.lastFocus = document.activeElement;
    renderLightbox();
    lbEls.root.hidden = false;
    document.body.classList.add('lb-open');
    lbEls.close.focus();
  }

  function closeLightbox() {
    if (!lb.open) return;
    lb.open = false;
    lbEls.root.hidden = true;
    document.body.classList.remove('lb-open');
    if (lb.lastFocus && lb.lastFocus.focus) lb.lastFocus.focus();
  }

  function stepLightbox(dir) {
    if (!lb.open) return;
    const p = productMap[lb.productId];
    lb.index = (lb.index + dir + p.shots.length) % p.shots.length;
    renderLightbox();
  }

  lbEls.close.addEventListener('click', closeLightbox);
  lbEls.prev.addEventListener('click', function () { stepLightbox(-1); });
  lbEls.next.addEventListener('click', function () { stepLightbox(1); });
  lbEls.root.addEventListener('click', function (e) {
    if (e.target === lbEls.root) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.open) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------- toast & copy ---------- */
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, fallbackCopy);
    }
    return Promise.resolve(fallbackCopy());
    function fallbackCopy() {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (e) {
        return false;
      }
    }
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener('click', function (e) {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copy).then(function (ok) {
        if (!ok) return;
        toast(t('copied'));
        const prev = copyBtn.innerHTML;
        copyBtn.classList.add('copied');
        if (copyBtn.classList.contains('code-chip')) {
          const ico = copyBtn.querySelector('.code-ico');
          if (ico) ico.innerHTML = icon('check');
          setTimeout(function () {
            copyBtn.classList.remove('copied');
            if (ico) ico.innerHTML = icon('copy');
          }, 1600);
        } else {
          copyBtn.innerHTML = icon('check');
          setTimeout(function () {
            copyBtn.classList.remove('copied');
            copyBtn.innerHTML = prev;
          }, 1600);
        }
      });
      return;
    }
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      setShot(navBtn.dataset.nav, (state.gallery[navBtn.dataset.nav] || 0) + Number(navBtn.dataset.dir));
      return;
    }
    const thumb = e.target.closest('[data-thumb]');
    if (thumb) {
      setShot(thumb.dataset.thumb, Number(thumb.dataset.i));
      return;
    }
    const shot = e.target.closest('[data-shot-img]');
    if (shot) {
      const id = shot.dataset.shotImg;
      openLightbox(id, state.gallery[id] || 0);
    }
  });

  /* ---------- theme & language ---------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#090b12' : '#f4f6fb');
  }

  document.getElementById('themeToggle').addEventListener('click', function () {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('localkit-theme', next); } catch (e) {}
  });

  document.querySelectorAll('.lang-switch button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const lang = btn.dataset.lang;
      if (lang === state.lang) return;
      state.lang = lang;
      try { localStorage.setItem('localkit-lang', lang); } catch (e) {}
      renderAll();
    });
  });

  /* ---------- render ---------- */
  function renderAll() {
    applyStaticI18n();
    renderDock();
    renderProducts();
    renderDownloadGrid();
    renderMacCommands();
    setupReveals();
    if (lb.open) renderLightbox();
  }

  state.lang = initLang();
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  renderAll();
})();
