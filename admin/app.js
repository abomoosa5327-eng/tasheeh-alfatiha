/* لوحة تحكم تصحيح الفاتحة — إعادة بناء: كل روابط الموقع ونصوصه في مكان واحد.
   الباسورد والجلسة على السيرفر (/api/admin/*)، والتخزين في KV (المخزن نفسه اللي الموقع شغال بيه). */
(function () {
  'use strict';

  var LANGS = ['ar', 'en', 'es', 'pt', 'fr', 'sw'];
  var LANG_NAMES = { ar: 'العربية', en: 'English', es: 'Español', pt: 'Português', fr: 'Français', sw: 'Kiswahili' };
  var COLORS = { green: 'أخضر', white: 'أبيض', red: 'أحمر' };
  var AR_D = '٠١٢٣٤٥٦٧٨٩';
  var arNum = function (n) { return String(n).replace(/\d/g, function (d) { return AR_D[+d]; }); };

  var DEFAULT_BUTTONS = [
    { id: 'b1', url: 'https://youtu.be/CZTgTVrjuoY', color: 'green', i18n: 'hero.b1' },
    { id: 'b2', url: 'https://youtu.be/vFzbRabpVls', color: 'white', i18n: 'hero.b2' },
    { id: 'b3', url: 'https://youtu.be/gHCvfC-5FDo', color: 'white', i18n: 'hero.b3' },
    { id: 'b4', url: 'https://youtu.be/DQbgu7IaZMQ', color: 'green', i18n: 'hero.b4' },
    { id: 'b5', url: '#mistakes', color: 'red', i18n: 'hero.b5' }
  ];

  var DEFAULT_PLATFORMS = {
    p1: { name: 'منصة ختمتي الشهرية', url: 'https://khatma.islamic1.workers.dev/#/app', hidden: false, order: 0, labels: { ar: 'منصة ختمتي الشهرية' } },
    p2: { name: 'بداية المقرئ', url: 'https://ikhtibarayn.pages.dev/', hidden: false, order: 1, labels: { ar: 'بداية المقرئ' } }
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var S = {
    defaults: null,
    saved: null,
    updatedAt: {},
    passwordUpdatedAt: null,
    buttons: [],
    groups: null,
    telegram: null,
    platforms: null,
    texts: { lang: 'ar', edits: {} },
    dirty: { buttons: false, groups: false, telegram: false, platforms: false, texts: false },
    tab: 'buttons'
  };

  /* ====================== أدوات ====================== */
  var toastTimer;
  function toast(msg, isErr) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast on' + (isErr ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 'toast'; }, 2800);
  }

  function api(path, opts) {
    opts = opts || {};
    var init = { method: opts.method || 'GET', credentials: 'same-origin', cache: 'no-store', headers: { 'x-admin': '1' } };
    if (opts.body) { init.headers['content-type'] = 'application/json'; init.body = JSON.stringify(opts.body); }
    return fetch('/api/' + path, init)
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) {
          return { ok: r.ok, status: r.status, data: data };
        });
      })
      .catch(function () { return { ok: false, status: 0, data: {} }; });
  }

  function clone(o) { return JSON.parse(JSON.stringify(o || {})); }

  function defItem(key) {
    if (!S.defaults || !S.defaults.items) return null;
    for (var i = 0; i < S.defaults.items.length; i++) if (S.defaults.items[i].k === key) return S.defaults.items[i];
    return null;
  }

  function defLabels(key) {
    var it = defItem(key);
    return it && it.d ? clone(it.d) : {};
  }

  function defVal(key, lang) {
    var it = defItem(key);
    if (!it || !it.d) return '';
    return it.d[lang] || it.d.ar || '';
  }

  function groupName(g) {
    if (S.defaults && S.defaults.groups && S.defaults.groups[g]) return S.defaults.groups[g];
    return g || '';
  }

  /* ====================== تحميل وبناء الحالة ====================== */
  function loadDefaults() {
    if (S.defaults) return Promise.resolve();
    return fetch('/admin/texts.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { S.defaults = j; })
      .catch(function () { S.defaults = { groups: {}, items: [] }; });
  }

  function build() {
    var saved = S.saved || {};

    /* الأزرار */
    if (saved.buttons && Array.isArray(saved.buttons.items) && saved.buttons.items.length) {
      S.buttons = saved.buttons.items.map(function (b) {
        return {
          id: b.id,
          url: b.url || '',
          color: b.color || 'green',
          hidden: !!b.hidden,
          i18n: b.i18n || '',
          labels: clone(b.labels || {})
        };
      });
    } else {
      S.buttons = DEFAULT_BUTTONS.map(function (b) {
        return { id: b.id, url: b.url, color: b.color, hidden: false, i18n: b.i18n, labels: {} };
      });
    }

    /* واتساب */
    var g = saved.groups || {};
    S.groups = {
      men: g.men || '',
      women: g.women || '',
      labels: {
        men: clone((g.labels && g.labels.men) || {}),
        women: clone((g.labels && g.labels.women) || {})
      }
    };

    /* تليجرام */
    var t = saved.telegram || {};
    S.telegram = {
      men: t.men || '',
      women: t.women || '',
      channel: t.channel || '',
      title: t.title || '',
      desc: t.desc || '',
      labels: {
        men: clone((t.labels && t.labels.men) || {}),
        women: clone((t.labels && t.labels.women) || {}),
        channel: clone((t.labels && t.labels.channel) || {})
      }
    };

    /* المنصات */
    var p = saved.platforms || {};
    S.platforms = {};
    ['p1', 'p2'].forEach(function (k, i) {
      var d = DEFAULT_PLATFORMS[k], s = p[k];
      if (s) {
        var lab = clone(s.labels || {});
        if (!lab.ar && s.name) lab.ar = s.name;
        S.platforms[k] = {
          name: s.name || '',
          labels: lab,
          url: s.url || '',
          hidden: !!s.hidden,
          order: Number.isFinite(Number(s.order)) ? Number(s.order) : i
        };
      } else {
        S.platforms[k] = { name: d.name, labels: {}, url: d.url, hidden: false, order: i };
      }
    });
  }

  function mark(section) {
    S.dirty[section] = true;
    paintSaveBar();
  }

  function dirtyCount() {
    return Object.keys(S.dirty).filter(function (k) { return S.dirty[k]; }).length;
  }

  function paintSaveBar() {
    var n = dirtyCount();
    var bar = $('#savebar');
    bar.hidden = n === 0;
    $('#sbTxt').textContent = n ? 'تغييرات غير محفوظة' : '';
  }

  /* ====================== رسم: الأزرار ====================== */
  function swatches(current) {
    return Object.keys(COLORS).map(function (c) {
      return '<button type="button" class="swatch ' + c + (current === c ? ' on' : '') + '"' +
        ' data-act="color" data-color="' + c + '" title="' + COLORS[c] + '" aria-label="' + COLORS[c] + '"></button>';
    }).join('');
  }

  function langInputs(prefix, labels, lang) {
    return LANGS.filter(function (l) { return l !== 'ar'; }).map(function (l) {
      return '<label><span>' + l + '</span><input class="in" dir="auto" data-' + prefix + '="labels.' + l + '"' +
        ' value="' + esc(labels[l] || '') + '" placeholder="' + LANG_NAMES[l] + '"></label>';
    }).join('');
  }

  function renderButtons() {
    var box = $('#btnList');
    if (!S.buttons.length) {
      box.innerHTML = '<div class="card2 sub">مفيش أزرار. اضغط «إضافة زر».</div>';
      return;
    }
    box.innerHTML = S.buttons.map(function (b, i) {
      var on = !b.hidden;
      return '<div class="row' + (on ? '' : ' off') + '" data-i="' + i + '">' +
        '<div class="row-top">' +
          '<span class="num">' + arNum(i + 1) + '</span>' +
          '<input class="in in-title" data-f="labels.ar" value="' + esc(b.labels.ar || '') + '" placeholder="' + esc(defLabels(b.i18n || '').ar || 'نص الزر') + '" aria-label="نص الزر">' +
        '<div class="tools">' +
          '<div class="swatches" role="group" aria-label="لون الزر">' + swatches(b.color) + '</div>' +
          '<label class="switch" title="ظاهر على الموقع"><input type="checkbox" data-act="hidden"' + (on ? ' checked' : '') + '><i></i></label>' +
          '<button type="button" class="ic" data-act="up" aria-label="لأعلى"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button type="button" class="ic" data-act="down" aria-label="لأسفل"' + (i === S.buttons.length - 1 ? ' disabled' : '') + '>▼</button>' +
          '<button type="button" class="ic del" data-act="del" aria-label="حذف">✕</button>' +
        '</div></div>' +
        '<input class="in in-url" dir="ltr" data-f="url" value="' + esc(b.url) + '" placeholder="https://youtu.be/…" aria-label="رابط الزر">' +
        '<div class="row-foot"><button type="button" class="more" data-act="langs">نصوص باقي اللغات</button></div>' +
        '<div class="langs" hidden>' + langInputs('f', b.labels) + '</div>' +
      '</div>';
    }).join('');
  }

  /* ====================== رسم: واتساب ====================== */
  function renderGroups() {
    var html = ['men', 'women'].map(function (k) {
      var g = S.groups;
      var title = k === 'men' ? 'مسار الرجال' : 'مسار النساء';
      return '<div class="row" data-g="' + k + '">' +
        '<div class="row-top"><span class="num">' + (k === 'men' ? '♂' : '♀') + '</span>' +
          '<input class="in in-title" data-gf="labels.ar" value="' + esc(g.labels[k].ar || '') + '" placeholder="نص الزر (افتراضي: ' + esc(defVal(k === 'men' ? 'wa.men.title' : 'wa.women.title', 'ar')) + ')" aria-label="نص الزر">' +
        '</div>' +
        '<div class="sub">' + title + ' — لينك مجموعة الواتساب</div>' +
        '<input class="in in-url" dir="ltr" data-gf="' + k + '" value="' + esc(g[k]) + '" placeholder="https://chat.whatsapp.com/…" aria-label="لينك المجموعة">' +
        '<div class="row-foot"><button type="button" class="more" data-glangs="' + k + '">نصوص باقي اللغات</button></div>' +
        '<div class="langs" hidden>' + langInputs('gf', g.labels[k]) + '</div>' +
      '</div>';
    }).join('');
    $('#groupsList').innerHTML = html;
  }

  /* ====================== رسم: تليجرام ====================== */
  function renderTelegram() {
    var names = { men: 'مجموعة الرجال', women: 'مجموعة النساء', channel: 'القناة العامة' };
    var html = ['men', 'women', 'channel'].map(function (k) {
      var t = S.telegram;
      return '<div class="row" data-t="' + k + '">' +
        '<div class="row-top"><span class="num">✈</span>' +
          '<input class="in in-title" data-tf="labels.ar" value="' + esc(t.labels[k].ar || '') + '" placeholder="نص (افتراضي: ' + esc(defVal('tg.' + k, 'ar')) + ')" aria-label="نص الرابط">' +
        '</div>' +
        '<div class="sub">' + names[k] + '</div>' +
        '<input class="in in-url" dir="ltr" data-tf="' + k + '" value="' + esc(t[k]) + '" placeholder="https://t.me/…" aria-label="لينك التليجرام">' +
        '<div class="row-foot"><button type="button" class="more" data-tlangs="' + k + '">نصوص باقي اللغات</button></div>' +
        '<div class="langs" hidden>' + langInputs('tf', t.labels[k]) + '</div>' +
      '</div>';
    }).join('');
    $('#tgList').innerHTML = html;
    $('#tgTitle').value = S.telegram.title;
    $('#tgDesc').value = S.telegram.desc;
  }

  /* ====================== رسم: المنصات ====================== */
  function renderPlatforms() {
    var order = Object.keys(S.platforms).sort(function (a, b) { return S.platforms[a].order - S.platforms[b].order; });
    $('#platList').innerHTML = order.map(function (k, i) {
      var p = S.platforms[k];
      var on = !p.hidden;
      return '<div class="row' + (on ? '' : ' off') + '" data-p="' + k + '">' +
        '<div class="row-top"><span class="num">' + arNum(i + 1) + '</span>' +
          '<input class="in in-title" data-pf="labels.ar" value="' + esc(p.labels.ar || '') + '" placeholder="' + esc(DEFAULT_PLATFORMS[k].name) + '" aria-label="اسم المنصة">' +
        '<div class="tools">' +
          '<label class="switch" title="ظاهرة على الموقع"><input type="checkbox" data-pact="hidden"' + (on ? ' checked' : '') + '><i></i></label>' +
          '<button type="button" class="ic" data-pact="up" aria-label="لأعلى"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button type="button" class="ic" data-pact="down" aria-label="لأسفل"' + (i === order.length - 1 ? ' disabled' : '') + '>▼</button>' +
        '</div></div>' +
        '<input class="in in-url" dir="ltr" data-pf="url" value="' + esc(p.url) + '" placeholder="https://…" aria-label="رابط المنصة">' +
        '<div class="row-foot"><button type="button" class="more" data-plangs="' + k + '">نصوص باقي اللغات</button></div>' +
        '<div class="langs" hidden>' + langInputs('pf', p.labels) + '</div>' +
      '</div>';
    }).join('');
  }

  /* ====================== رسم: النصوص ====================== */
  function renderLangChips() {
    $('#langChips').innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" class="' + (S.texts.lang === l ? 'on' : '') + '">' + LANG_NAMES[l] + '</button>';
    }).join('');
  }

  function currentTextValue(key, lang) {
    if (S.texts.edits[lang] && typeof S.texts.edits[lang][key] === 'string') return S.texts.edits[lang][key];
    var saved = S.saved && S.saved.texts && S.saved.texts[lang];
    return (saved && typeof saved[key] === 'string') ? saved[key] : '';
  }

  function renderTexts() {
    renderLangChips();
    var lang = S.texts.lang;
    var q = String(($('#textSearch') && $('#textSearch').value) || '').trim().toLowerCase();
    var items = ((S.defaults && S.defaults.items) || []).filter(function (it) {
      if (!q) return true;
      var d = (it.d && (it.d[lang] || it.d.ar)) || '';
      return (it.k + ' ' + d + ' ' + groupName(it.g)).toLowerCase().indexOf(q) >= 0;
    });
    $('#textList').innerHTML = items.map(function (it) {
      var def = (it.d && it.d[lang]) || '';
      var val = currentTextValue(it.k, lang);
      var long = def.length > 70;
      var field = long
        ? '<textarea data-k="' + esc(it.k) + '" rows="2" placeholder="' + esc(def) + '">' + esc(val) + '</textarea>'
        : '<input class="in" data-k="' + esc(it.k) + '" value="' + esc(val) + '" placeholder="' + esc(def) + '">';
      return '<div class="trow">' +
        '<span class="tk">' + esc(it.k) + '<span class="tg-name">' + esc(groupName(it.g)) + '</span></span>' +
        field +
        (val ? '<span class="td">الأصلي: ' + esc(def || '—') + '</span>' : '') +
      '</div>';
    }).join('');
    $('#textCount').textContent = arNum(items.length) + ' نص';
  }

  /* ====================== أحداث: الأزرار ====================== */
  function wireButtons() {
    var box = $('#btnList');

    box.addEventListener('input', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var b = S.buttons[+row.dataset.i]; if (!b) return;
      var f = e.target.dataset.f;
      if (!f) return;
      if (f === 'url') b.url = e.target.value;
      else if (f.indexOf('labels.') === 0) {
        var l = f.slice(7);
        if (e.target.value.trim()) b.labels[l] = e.target.value;
        else delete b.labels[l];
      }
      mark('buttons');
    });

    box.addEventListener('change', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var b = S.buttons[+row.dataset.i]; if (!b) return;
      if (e.target.dataset.act === 'hidden') {
        b.hidden = !e.target.checked;
        row.classList.toggle('off', b.hidden);
        mark('buttons');
      }
    });

    box.addEventListener('click', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var i = +row.dataset.i;
      var b = S.buttons[i]; if (!b) return;
      var act = e.target.closest('[data-act]');
      if (!act) return;
      var a = act.dataset.act;
      if (a === 'langs') { var l = row.querySelector('.langs'); l.hidden = !l.hidden; return; }
      if (a === 'color') { b.color = act.dataset.color; renderButtons(); mark('buttons'); return; }
      if (a === 'up' && i > 0) { S.buttons.splice(i - 1, 0, S.buttons.splice(i, 1)[0]); mark('buttons'); renderButtons(); return; }
      if (a === 'down' && i < S.buttons.length - 1) { S.buttons.splice(i + 1, 0, S.buttons.splice(i, 1)[0]); mark('buttons'); renderButtons(); return; }
      if (a === 'del') { S.buttons.splice(i, 1); mark('buttons'); renderButtons(); return; }
    });

    $('#btnAdd').addEventListener('click', function () {
      var id = 'c' + Math.random().toString(16).slice(2, 8);
      S.buttons.push({ id: id, url: '', color: 'green', hidden: false, i18n: '', labels: {} });
      mark('buttons');
      renderButtons();
      var rows = $$('.row', box);
      var last = rows[rows.length - 1];
      if (last) last.querySelector('.in-url').focus();
    });
  }

  /* ====================== أحداث: واتساب / تليجرام / المنصات ====================== */
  function wireLinks() {
    $('#groupsList').addEventListener('input', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var k = row.dataset.g;
      var f = e.target.dataset.gf;
      if (f === 'labels.ar') {
        if (e.target.value.trim()) S.groups.labels[k].ar = e.target.value; else delete S.groups.labels[k].ar;
      } else if (f && f.indexOf('labels.') === 0) {
        var l = f.slice(7);
        if (e.target.value.trim()) S.groups.labels[k][l] = e.target.value; else delete S.groups.labels[k][l];
      } else if (f) {
        S.groups[f] = e.target.value;
      }
      mark('groups');
    });
    $('#groupsList').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-glangs]');
      if (!btn) return;
      var box = btn.closest('.row').querySelector('.langs');
      box.hidden = !box.hidden;
    });

    $('#tgList').addEventListener('input', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var k = row.dataset.t;
      var f = e.target.dataset.tf;
      if (f === 'labels.ar') {
        if (e.target.value.trim()) S.telegram.labels[k].ar = e.target.value; else delete S.telegram.labels[k].ar;
      } else if (f && f.indexOf('labels.') === 0) {
        var l = f.slice(7);
        if (e.target.value.trim()) S.telegram.labels[k][l] = e.target.value; else delete S.telegram.labels[k][l];
      } else if (f) {
        S.telegram[f] = e.target.value;
      }
      mark('telegram');
    });
    $('#tgList').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-tlangs]');
      if (!btn) return;
      var box = btn.closest('.row').querySelector('.langs');
      box.hidden = !box.hidden;
    });
    $('#tgTitle').addEventListener('input', function (e) { S.telegram.title = e.target.value; mark('telegram'); });
    $('#tgDesc').addEventListener('input', function (e) { S.telegram.desc = e.target.value; mark('telegram'); });

    $('#platList').addEventListener('input', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var p = S.platforms[row.dataset.p]; if (!p) return;
      var f = e.target.dataset.pf;
      if (f === 'labels.ar') {
        if (e.target.value.trim()) p.labels.ar = e.target.value; else delete p.labels.ar;
        p.name = e.target.value.trim() || DEFAULT_PLATFORMS[row.dataset.p].name;
      } else if (f && f.indexOf('labels.') === 0) {
        var l = f.slice(7);
        if (e.target.value.trim()) p.labels[l] = e.target.value; else delete p.labels[l];
      } else if (f === 'url') {
        p.url = e.target.value;
      }
      mark('platforms');
    });
    $('#platList').addEventListener('change', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var p = S.platforms[row.dataset.p]; if (!p) return;
      if (e.target.dataset.pact === 'hidden') {
        p.hidden = !e.target.checked;
        row.classList.toggle('off', p.hidden);
        mark('platforms');
      }
    });
    $('#platList').addEventListener('click', function (e) {
      var row = e.target.closest('.row'); if (!row) return;
      var p = S.platforms[row.dataset.p]; if (!p) return;
      var btn = e.target.closest('[data-plangs]');
      if (btn) { var box = row.querySelector('.langs'); box.hidden = !box.hidden; return; }
      var act = e.target.closest('[data-pact]');
      if (!act) return;
      var order = Object.keys(S.platforms).sort(function (a, b) { return S.platforms[a].order - S.platforms[b].order; });
      var i = order.indexOf(row.dataset.p);
      if (act.dataset.pact === 'up' && i > 0) {
        var a = order[i - 1];
        var t = S.platforms[a].order; S.platforms[a].order = S.platforms[row.dataset.p].order; S.platforms[row.dataset.p].order = t;
        mark('platforms'); renderPlatforms();
      }
      if (act.dataset.pact === 'down' && i < order.length - 1) {
        var b = order[i + 1];
        var t2 = S.platforms[b].order; S.platforms[b].order = S.platforms[row.dataset.p].order; S.platforms[row.dataset.p].order = t2;
        mark('platforms'); renderPlatforms();
      }
    });
  }

  /* ====================== أحداث: النصوص ====================== */
  function wireTexts() {
    $('#langChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      S.texts.lang = b.dataset.lang;
      renderTexts();
    });
    $('#textSearch').addEventListener('input', renderTexts);
    $('#textList').addEventListener('input', function (e) {
      var k = e.target.dataset.k;
      if (!k) return;
      var lang = S.texts.lang;
      S.texts.edits[lang] = S.texts.edits[lang] || {};
      S.texts.edits[lang][k] = e.target.value;
      mark('texts');
    });
  }

  /* ====================== الحفظ ====================== */
  function save() {
    var btn = $('#saveBtn');
    btn.disabled = true;
    var jobs = [];

    if (S.dirty.buttons) jobs.push(api('admin/save', { method: 'POST', body: { buttons: S.buttons } }));
    if (S.dirty.groups) jobs.push(api('admin/save', { method: 'POST', body: { groups: S.groups } }));
    if (S.dirty.telegram) jobs.push(api('admin/save', { method: 'POST', body: { telegram: S.telegram } }));
    if (S.dirty.platforms) jobs.push(api('admin/save', { method: 'POST', body: { platforms: S.platforms } }));
    if (S.dirty.texts) {
      Object.keys(S.texts.edits).forEach(function (lang) {
        jobs.push(api('admin/texts', { method: 'POST', body: { lang: lang, values: S.texts.edits[lang] } }));
      });
    }

    Promise.all(jobs).then(function (res) {
      btn.disabled = false;
      var failed = res.filter(function (r) { return !r.ok; });
      if (failed.length) {
        var err = failed[0].data && failed[0].data.error;
        if (failed[0].status === 401) { toast('الجلسة انتهت، سجّل الدخول تاني', true); showLogin(); return; }
        toast(err === 'bad_buttons' ? 'فيه زر فيه رابط غير مقبول' : 'مشكلة في الحفظ — جرّب تاني', true);
        return;
      }
      S.dirty = { buttons: false, groups: false, telegram: false, platforms: false, texts: false };
      S.texts.edits = {};
      paintSaveBar();
      toast('تم الحفظ ✓');
      reload(true);
    });
  }

  function reload(keepTab) {
    return api('admin/state').then(function (r) {
      if (!r.ok) { if (r.status === 401) showLogin(); return; }
      S.saved = r.data.saved;
      S.updatedAt = r.data.updatedAt || {};
      S.passwordUpdatedAt = r.data.passwordUpdatedAt || null;
      build();
      renderAll(keepTab);
      paintSavedNote();
    });
  }

  function paintSavedNote() {
    var times = Object.keys(S.updatedAt || {}).map(function (k) { return S.updatedAt[k]; }).filter(Boolean).sort();
    var last = times[times.length - 1];
    $('#savedNote').textContent = last ? 'آخر حفظ: ' + fmtTime(last) : 'لسه مفيش تعديلات محفوظة';
    $('#stateNote').textContent = last ? ('آخر تعديل محفوظ: ' + fmtTime(last)) : 'مفيش تعديلات محفوظة من اللوحة لحد دلوقتي.';
  }

  function fmtTime(iso) {
    try {
      var d = new Date(iso);
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return arNum(d.getDate()) + '/' + arNum(d.getMonth() + 1) + '/' + arNum(d.getFullYear()) + ' — ' + arNum(pad(d.getHours()) + ':' + pad(d.getMinutes()));
    } catch (e) { return iso; }
  }

  /* ====================== التنقل والعرض ====================== */
  function showLogin() {
    $('#dashView').hidden = true;
    $('#loginView').hidden = false;
    $('#savebar').hidden = true;
    setTimeout(function () { var p = $('#pw'); if (p) p.focus(); }, 60);
  }

  function showDash() {
    $('#loginView').hidden = true;
    $('#dashView').hidden = false;
  }

  function renderAll(keepTab) {
    renderButtons();
    renderGroups();
    renderTelegram();
    renderPlatforms();
    renderTexts();
    selectTab(S.tab || 'buttons');
    paintSaveBar();
  }

  function selectTab(tab) {
    S.tab = tab;
    $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
    ['buttons', 'groups', 'telegram', 'platforms', 'texts', 'settings'].forEach(function (t) {
      var p = $('#panel-' + t);
      if (p) p.hidden = t !== tab;
    });
  }

  /* ====================== الدخول والخروج ====================== */
  function wireAuth() {
    $('#loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('#loginMsg');
      var btn = $('#loginBtn');
      var pw = $('#pw').value;
      msg.className = 'msg';
      msg.textContent = '';
      btn.disabled = true;
      api('admin/login', { method: 'POST', body: { password: pw } }).then(function (r) {
        btn.disabled = false;
        if (r.ok) {
          $('#pw').value = '';
          boot();
          return;
        }
        if (r.data.error === 'too_many_tries') { msg.textContent = 'محاولات كتير — استنى ربع ساعة وجرّب تاني.'; return; }
        if (r.data.error === 'bad_password') {
          msg.textContent = 'كلمة السر غلط.' + (typeof r.data.triesLeft === 'number' ? ' باقي ' + arNum(r.data.triesLeft) + ' محاولات.' : '');
          return;
        }
        msg.textContent = 'حصلت مشكلة، جرّب تاني.';
      });
    });

    $('#eye').addEventListener('click', function () {
      var p = $('#pw');
      p.type = p.type === 'password' ? 'text' : 'password';
    });

    function logout() {
      api('admin/logout', { method: 'POST' }).then(function () {
        S.saved = null;
        S.dirty = { buttons: false, groups: false, telegram: false, platforms: false, texts: false };
        showLogin();
        toast('تم الخروج');
      });
    }
    $('#logoutBtn').addEventListener('click', logout);
    $('#logoutBtn2').addEventListener('click', logout);

    $('#pwForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('#pwMsg');
      var cur = $('#curPw').value, next = $('#newPw').value, again = $('#newPw2').value;
      msg.className = 'msg';
      if (next !== again) { msg.textContent = 'كلمتا السر الجديدتان غير متطابقتين.'; return; }
      if (next.length < 8) { msg.textContent = 'كلمة السر الجديدة قصيرة (٨ أحرف على الأقل).'; return; }
      $('#pwBtn').disabled = true;
      api('admin/password', { method: 'POST', body: { current: cur, next: next } }).then(function (r) {
        $('#pwBtn').disabled = false;
        if (r.ok) {
          msg.className = 'msg ok';
          msg.textContent = 'تم تغيير كلمة السر ✓';
          $('#curPw').value = $('#newPw').value = $('#newPw2').value = '';
          return;
        }
        if (r.data.error === 'bad_password') { msg.textContent = 'كلمة السر الحالية غير صحيحة.'; return; }
        if (r.data.error === 'weak_password') { msg.textContent = 'كلمة السر الجديدة قصيرة (٨ أحرف على الأقل).'; return; }
        msg.textContent = 'تعذّر التغيير، جرّب تاني.';
      });
    });
  }

  /* ====================== التشغيل ====================== */
  function boot() {
    loadDefaults().then(function () {
      api('admin/state').then(function (r) {
        if (r.status === 401) { showLogin(); return; }
        if (!r.ok) { showLogin(); toast('تعذّر الوصول للوحة', true); return; }
        S.saved = r.data.saved;
        S.updatedAt = r.data.updatedAt || {};
        S.passwordUpdatedAt = r.data.passwordUpdatedAt || null;
        build();
        showDash();
        renderAll();
        paintSavedNote();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    $$('#tabs button').forEach(function (b) {
      b.addEventListener('click', function () { selectTab(b.dataset.tab); });
    });
    wireAuth();
    wireButtons();
    wireLinks();
    wireTexts();
    $('#saveBtn').addEventListener('click', save);
    $('#undoBtn').addEventListener('click', function () { S.texts.edits = {}; S.dirty = { buttons: false, groups: false, telegram: false, platforms: false, texts: false }; reload(true); toast('تم التراجع'); });
    window.addEventListener('beforeunload', function (e) {
      if (dirtyCount()) { e.preventDefault(); e.returnValue = ''; }
    });
    boot();
  });
})();
