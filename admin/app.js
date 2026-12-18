/* لوحة تحكم تصحيح الفاتحة — أزرار الصفحة، روابط المجموعات، تليجرام، نصوص الموقع، وكلمة السر.
   مفيش أرقام واتساب في اللوحة خالص: التواصل كله بلينكات مجموعات. */
(function () {
  'use strict';

  var LANGS = ['ar', 'en', 'es', 'pt', 'fr', 'sw'];
  var LANG_NAMES = { ar: 'العربية', en: 'English', es: 'Español', pt: 'Português', fr: 'Français', sw: 'Kiswahili' };
  var AR_D = '٠١٢٣٤٥٦٧٨٩';
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return AR_D[+d]; }); }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var loginView = $('#loginView'), dashView = $('#dashView'), toastEl = $('#toast');
  var toastTimer;

  function toast(msg, isErr) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.className = 'toast on' + (isErr ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.className = 'toast'; }, 2600);
  }

  function api(path, opts) {
    opts = opts || {};
    var headers = { 'x-admin': '1' };
    if (opts.body) headers['content-type'] = 'application/json';
    return fetch('/api/' + path, {
      method: opts.method || 'GET',
      headers: headers,
      credentials: 'same-origin',
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        return { ok: r.ok, status: r.status, data: data };
      });
    });
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function setPanelMsg(id, text, ok) {
    var el = $('#' + id);
    if (!el) return;
    el.className = 'msg' + (ok ? ' ok' : '');
    el.textContent = text || '';
  }

  var view = { groups: null, telegram: null, videos: null, texts: null, platforms: null };

  /* ============ الأزرار ============ */
  var btnDraft = [];
  var btnTitlesAr = {};
  var COLOR_NAME = { green: 'أخضر', white: 'أبيض', red: 'أحمر' };

  function swatches(current) {
    return ['green', 'white', 'red'].map(function (c) {
      return '<button type="button" class="swatch ' + c + (current === c ? ' on' : '') + '"' +
        ' data-color="' + c + '" aria-label="' + COLOR_NAME[c] + '" title="' + COLOR_NAME[c] + '"></button>';
    }).join('');
  }

  function renderButtons() {
    var box = $('#btnList');
    if (!box) return;
    if (!btnDraft.length) {
      box.innerHTML = '<div class="empty">لا أزرار. اضغط «إضافة زر».</div>';
      return;
    }
    var html = '';
    btnDraft.forEach(function (b, i) {
      var ph = esc(btnTitlesAr[b.id] || 'عنوان الزر');
      html += '<div class="brow' + (b.hidden ? ' off' : '') + '" data-i="' + i + '">' +
        '<div class="brow-top">' +
          '<span class="bnum">' + arNum(i + 1) + '</span>' +
          '<input class="btitle" type="text" maxlength="120" value="' + esc(b.title || '') + '" placeholder="' + ph + '" data-f="title" aria-label="عنوان الزر">' +
          '<div class="ctrls">' +
            '<div class="ord">' +
              '<button type="button" class="up" aria-label="لأعلى"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
              '<button type="button" class="down" aria-label="لأسفل"' + (i === btnDraft.length - 1 ? ' disabled' : '') + '>▼</button>' +
            '</div>' +
            '<label class="sw" title="ظاهر أو مخفي"><input type="checkbox" data-f="hidden"' + (b.hidden ? '' : ' checked') + ' aria-label="ظاهر على الموقع"></label>' +
            '<button type="button" class="x del" aria-label="حذف الزر">✕</button>' +
          '</div>' +
        '</div>' +
        '<input class="burl" type="text" dir="ltr" inputmode="url" autocomplete="off" spellcheck="false" value="' + esc(b.url || '') + '" placeholder="https://youtu.be/..." data-f="url" aria-label="رابط الزر">' +
        '<div class="brow-bot">' +
          '<span class="blbl">لون الزر</span>' + swatches(b.color) +
          '<span class="bstate">' + (b.hidden ? 'مخفي' : 'ظاهر') + '</span>' +
        '</div>' +
      '</div>';
    });
    box.innerHTML = html;
  }

  function newButtonId() {
    return 'c' + Math.random().toString(16).slice(2, 8);
  }

  function saveButtons(btn) {
    btn.disabled = true;
    setPanelMsg('btnMsg', '');
    api('admin/buttons', { method: 'POST', body: { items: btnDraft } }).then(function (r) {
      btn.disabled = false;
      if (!r.ok) { setPanelMsg('btnMsg', r.data.message || 'تعذّر الحفظ', false); toast(r.data.message || 'تعذّر الحفظ', true); return; }
      btnDraft = (r.data.buttons || []).slice();
      renderButtons();
      setPanelMsg('btnMsg', 'تم حفظ الأزرار ✓', true);
      toast('تم حفظ الأزرار ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('btnMsg', 'مشكلة في الاتصال', false); });
  }

  (function wireButtons() {
    var box = $('#btnList'), add = $('#btnAdd'), save = $('#btnSave');
    if (!box) return;
    box.addEventListener('input', function (e) {
      var row = e.target.closest('.brow');
      if (!row) return;
      var i = Number(row.dataset.i), b = btnDraft[i];
      if (!b) return;
      var f = e.target.dataset.f;
      if (f === 'title') b.title = e.target.value;
      else if (f === 'url') b.url = e.target.value.trim();
    });
    box.addEventListener('change', function (e) {
      var row = e.target.closest('.brow');
      if (!row) return;
      var i = Number(row.dataset.i), b = btnDraft[i];
      if (b && e.target.dataset.f === 'hidden') { b.hidden = !e.target.checked; renderButtons(); }
    });
    box.addEventListener('click', function (e) {
      var row = e.target.closest('.brow');
      if (!row) return;
      var i = Number(row.dataset.i), b = btnDraft[i];
      if (!b) return;
      var t = e.target;
      if (t.dataset.color) { b.color = t.dataset.color; renderButtons(); return; }
      if (t.classList.contains('del')) {
        if (!window.confirm('حذف الزر «' + (b.title || btnTitlesAr[b.id] || '') + '»؟')) return;
        btnDraft.splice(i, 1); renderButtons(); return;
      }
      if (t.classList.contains('up') || t.classList.contains('down')) {
        var to = t.classList.contains('up') ? i - 1 : i + 1;
        if (to < 0 || to >= btnDraft.length) return;
        var tmp = btnDraft[i]; btnDraft[i] = btnDraft[to]; btnDraft[to] = tmp;
        renderButtons(); return;
      }
    });
    if (add) add.addEventListener('click', function () {
      btnDraft.push({ id: newButtonId(), title: '', i18n: '', url: '', color: 'green', hidden: false });
      renderButtons();
      var rows = $$('#btnList .btitle');
      if (rows.length) { rows[rows.length - 1].focus(); rows[rows.length - 1].scrollIntoView({ block: 'center' }); }
    });
    if (save) save.addEventListener('click', function () { saveButtons(save); });
  })();

  /* ============ التابات ============ */
  function showTab(name) {
    $$('.tnav').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === name); });
    $$('.tabpane').forEach(function (p) { p.hidden = p.id !== 'tab-' + name; });
  }
  $$('.tnav').forEach(function (b) {
    b.addEventListener('click', function () { showTab(b.dataset.tab); });
  });

  /* ============ مجموعات واتساب ============ */
  var WA_TEXT_FIELDS = [['l_men', 'waLMen'], ['l_women', 'waLWomen']];

  function renderGroups() {
    var g = view.groups || {};
    var a = $('#groupMen'), b = $('#groupWomen');
    if (a) a.value = g.men || '';
    if (b) b.value = g.women || '';
    WA_TEXT_FIELDS.forEach(function (p) { var el = $('#' + p[1]); if (el) el.value = g[p[0]] || ''; });
  }

  function saveGroup(route, btn) {
    var inp = $('#' + (route === 'men' ? 'groupMen' : 'groupWomen'));
    var link = inp.value.trim();
    if (link && !/^https?:\/\/[^\s]+$/i.test(link)) { setPanelMsg('groupsMsg', 'الرابط لازم يبدأ بـ http:// أو https://', false); return; }
    btn.disabled = true;
    api('admin/groups', { method: 'POST', body: { route: route, link: link } }).then(function (r) {
      btn.disabled = false;
      if (!r.ok) { setPanelMsg('groupsMsg', r.data.message || 'تعذّر الحفظ', false); return; }
      view.groups = r.data.groups || view.groups;
      renderGroups();
      setPanelMsg('groupsMsg', 'تم حفظ رابط ' + (route === 'men' ? 'الرجال' : 'النساء') + ' ✓', true);
      toast('تم حفظ الرابط ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('groupsMsg', 'مشكلة في الاتصال', false); });
  }

  function saveGroupsText(btn) {
    btn.disabled = true;
    var failed = null, seq = Promise.resolve();
    WA_TEXT_FIELDS.forEach(function (p) {
      var el = $('#' + p[1]); var v = el ? el.value.trim() : '';
      seq = seq.then(function () {
        return api('admin/groups-text', { method: 'POST', body: { field: p[0], value: v } }).then(function (r) {
          if (!r.ok) failed = r.data.message || 'تعذّر الحفظ';
          else view.groups = r.data.groups || view.groups;
        });
      });
    });
    seq.then(function () {
      btn.disabled = false; renderGroups();
      if (failed) { setPanelMsg('waTextMsg', failed, false); return; }
      setPanelMsg('waTextMsg', 'تم حفظ النصوص ✓', true);
      toast('تم حفظ نصوص واتساب ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('waTextMsg', 'مشكلة في الاتصال', false); });
  }

  /* ============ تليجرام ============ */
  var TG_TEXT_FIELDS = [['title', 'tgTitle'], ['desc', 'tgDesc'], ['l_men', 'tgLMen'], ['l_women', 'tgLWomen'], ['l_channel', 'tgLChannel']];

  function renderTelegram() {
    var t = view.telegram || {};
    [['Men', 'men'], ['Women', 'women'], ['Channel', 'channel']].forEach(function (pair) {
      var el = $('#tg' + pair[0]);
      if (el) el.value = t[pair[1]] || '';
    });
    TG_TEXT_FIELDS.forEach(function (p) { var el = $('#' + p[1]); if (el) el.value = t[p[0]] || ''; });
  }

  function saveTelegram(key, btn) {
    var el = $('#tg' + key.charAt(0).toUpperCase() + key.slice(1));
    var link = el ? el.value.trim() : '';
    if (link && !/^https?:\/\/[^\s]+$/i.test(link)) { setPanelMsg('telegramMsg', 'الرابط لازم يبدأ بـ http:// أو https://', false); return; }
    btn.disabled = true;
    api('admin/telegram', { method: 'POST', body: { route: key, link: link } }).then(function (r) {
      btn.disabled = false;
      if (!r.ok) { setPanelMsg('telegramMsg', r.data.message || 'تعذّر الحفظ', false); return; }
      view.telegram = r.data.telegram || view.telegram;
      renderTelegram();
      setPanelMsg('telegramMsg', 'تم حفظ الرابط ✓', true);
      toast('تم حفظ رابط تليجرام ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('telegramMsg', 'مشكلة في الاتصال', false); });
  }

  function saveTelegramText(btn) {
    btn.disabled = true;
    var failed = null, seq = Promise.resolve();
    TG_TEXT_FIELDS.forEach(function (p) {
      var el = $('#' + p[1]);
      var v = el ? el.value.trim() : '';
      seq = seq.then(function () {
        return api('admin/telegram-text', { method: 'POST', body: { field: p[0], value: v } }).then(function (r) {
          if (!r.ok) failed = r.data.message || 'تعذّر الحفظ';
          else view.telegram = r.data.telegram || view.telegram;
        });
      });
    });
    seq.then(function () {
      btn.disabled = false;
      renderTelegram();
      if (failed) { setPanelMsg('tgTextMsg', failed, false); return; }
      setPanelMsg('tgTextMsg', 'تم حفظ النصوص ✓', true);
      toast('تم حفظ نصوص تليجرام ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('tgTextMsg', 'مشكلة في الاتصال', false); });
  }

  (function wireLinks() {
    var wts = $('#waTextSave');
    if (wts) wts.addEventListener('click', function () { saveGroupsText(wts); });
    var tgs = $('#tgTextSave');
    if (tgs) tgs.addEventListener('click', function () { saveTelegramText(tgs); });
    [['men', 'tgMen'], ['women', 'tgWomen'], ['channel', 'tgChannel']].forEach(function (pair) {
      var key = pair[0], id = pair[1];
      var open = $('#' + id + 'Open'), sv = $('#' + id + 'Save');
      if (open) open.addEventListener('click', function () {
        var v = $('#' + id).value.trim();
        if (v) window.open(v, '_blank', 'noopener');
      });
      if (sv) sv.addEventListener('click', function () { saveTelegram(key, sv); });
    });
    [['men', 'groupMen'], ['women', 'groupWomen']].forEach(function (pair) {
      var route = pair[0];
      var open = $('#' + pair[1] + 'Open'), sv = $('#' + pair[1] + 'Save');
      if (open) open.addEventListener('click', function () {
        var v = $('#' + pair[1]).value.trim();
        if (v) window.open(v, '_blank', 'noopener');
      });
      if (sv) sv.addEventListener('click', function () { saveGroup(route, sv); });
    });
  })();

  /* ============ منصتان أسفل الصفحة ============ */
  function renderPlatforms() {
    var p = view.platforms || {};
    [['1', 'p1'], ['2', 'p2']].forEach(function (pair) {
      var it = p[pair[1]] || {};
      var n = $('#pl' + pair[0] + 'Name'), u = $('#pl' + pair[0] + 'Url'), h = $('#pl' + pair[0] + 'Hide');
      if (n) n.value = it.name || '';
      if (u) u.value = it.url || '';
      if (h) h.checked = !!it.hidden;
    });
  }

  function savePlatform(id, btn) {
    var n = $('#pl' + id + 'Name'), u = $('#pl' + id + 'Url'), h = $('#pl' + id + 'Hide');
    var name = n ? n.value.trim() : '';
    var url = u ? u.value.trim() : '';
    if (url && !/^https?:\/\/[^\s]+$/i.test(url)) { setPanelMsg('plMsg', 'الرابط لازم يبدأ بـ http:// أو https://', false); return; }
    btn.disabled = true;
    api('admin/platforms', { method: 'POST', body: { id: 'p' + id, name: name, url: url, hidden: !!(h && h.checked) } }).then(function (r) {
      btn.disabled = false;
      if (!r.ok) { setPanelMsg('plMsg', r.data.message || 'تعذّر الحفظ', false); return; }
      view.platforms = r.data.platforms || view.platforms;
      renderPlatforms();
      setPanelMsg('plMsg', 'تم حفظ بيانات المنصة ✓', true);
      toast('تم حفظ بيانات المنصة ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('plMsg', 'مشكلة في الاتصال', false); });
  }

  (function wirePlatforms() {
    ['1', '2'].forEach(function (id) {
      var sv = $('#pl' + id + 'Save'), open = $('#pl' + id + 'Open');
      if (sv) sv.addEventListener('click', function () { savePlatform(id, sv); });
      if (open) open.addEventListener('click', function () {
        var v = $('#pl' + id + 'Url');
        if (v && v.value.trim()) window.open(v.value.trim(), '_blank', 'noopener');
      });
    });
  })();

  /* ============ نصوص الموقع ============ */
  var CATALOG = null;          // [{k, g, d:{ar,en,...}}]
  var GROUPS_AR = {};          // اسم المجموعة بالعربي
  var txLang = 'ar';
  var txDraft = {};            // lang -> {key: value}  (المعدّل من اللوحة)

  function catDefault(item, lang) {
    var d = item.d || {};
    return (d[lang] != null && d[lang] !== '') ? d[lang] : (d.ar || '');
  }
  function txValue(item, lang) {
    var m = txDraft[lang] || {};
    var v = m[item.k];
    return (typeof v === 'string' && v.trim()) ? v : catDefault(item, lang);
  }
  function isEdited(item, lang) {
    var m = txDraft[lang] || {};
    var v = m[item.k];
    return typeof v === 'string' && v.trim() && v !== catDefault(item, lang);
  }

  function renderTxLangs() {
    var box = $('#txLangs');
    if (!box) return;
    box.innerHTML = LANGS.map(function (l) {
      var n = Object.keys(txDraft[l] || {}).filter(function (k) { return String(txDraft[l][k] || '').trim(); }).length;
      return '<button type="button" class="txlang' + (l === txLang ? ' on' : '') + '" data-lang="' + l + '" role="tab">' +
        LANG_NAMES[l] + (n ? '<span class="txn">' + arNum(n) + '</span>' : '') + '</button>';
    }).join('');
  }

  /* الصندوق بيكبر مع النص عشان النص الطويل يبان كله */
  function growTa(ta) {
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.max(52, ta.scrollHeight + 4) + 'px';
  }

  function renderTxList() {
    var box = $('#txList');
    if (!box || !CATALOG) return;
    var q = ($('#txSearch') && $('#txSearch').value || '').trim().toLowerCase();
    var byGroup = {};
    var shown = 0;
    CATALOG.forEach(function (item) {
      if (q) {
        var hay = (item.k + ' ' + (item.d && item.d.ar || '') + ' ' + txValue(item, txLang)).toLowerCase();
        if (hay.indexOf(q) < 0) return;
      }
      (byGroup[item.g] = byGroup[item.g] || []).push(item);
      shown++;
    });
    var html = '';
    Object.keys(byGroup).forEach(function (g) {
      html += '<h3 class="txgrp">' + esc(GROUPS_AR[g] || g) + '</h3>';
      byGroup[g].forEach(function (item) {
        var val = txValue(item, txLang);
        var edited = isEdited(item, txLang);
        var label = (item.d && item.d.ar) ? item.d.ar : item.k;
        html += '<div class="txrow' + (edited ? ' edited' : '') + '" data-k="' + esc(item.k) + '">' +
          '<div class="txrow-head">' +
            '<span class="txname" title="' + esc(item.k) + '">' + esc(label.length > 70 ? label.slice(0, 70) + '…' : label) + '</span>' +
            '<button type="button" class="txdef" data-k="' + esc(item.k) + '" aria-label="إرجاع للأصلي">افتراضي</button>' +
          '</div>' +
          '<textarea rows="2" dir="' + (txLang === 'ar' ? 'rtl' : 'ltr') + '" data-k="' + esc(item.k) + '" spellcheck="false">' + esc(val) + '</textarea>' +
        '</div>';
      });
    });
    box.innerHTML = html || '<div class="empty">مفيش نص بالبحث ده.</div>';
    $$('#txList textarea').forEach(growTa);
    var cnt = $('#txCount');
    if (cnt) cnt.textContent = arNum(shown) + ' من ' + arNum(CATALOG.length) + ' نص';
  }

  function loadCatalog() {
    return fetch('/admin/texts.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      CATALOG = j.items || [];
      GROUPS_AR = j.groups || {};
      return true;
    }).catch(function () { CATALOG = []; return false; });
  }

  function saveTexts(btn) {
    if (!CATALOG) return;
    var values = {};
    var map = {};
    CATALOG.forEach(function (item) {
      var el = $('#txList textarea[data-k="' + item.k + '"]');
      if (!el) { var cur = (txDraft[txLang] || {})[item.k]; if (typeof cur === 'string') values[item.k] = cur; return; }
      var v = el.value;
      var def = catDefault(item, txLang);
      if (v.trim() === (def || '').trim()) { values[item.k] = ''; return; }
      values[item.k] = v;
      map[item.k] = v;
    });
    btn.disabled = true;
    setPanelMsg('txMsg', '');
    api('admin/texts', { method: 'POST', body: { lang: txLang, values: values } }).then(function (r) {
      btn.disabled = false;
      if (!r.ok) { setPanelMsg('txMsg', r.data.message || 'تعذّر الحفظ', false); toast('تعذّر حفظ النصوص', true); return; }
      var saved = (r.data.texts && r.data.texts.langs) || {};
      LANGS.forEach(function (l) { txDraft[l] = saved[l] || {}; });
      renderTxLangs(); renderTxList();
      setPanelMsg('txMsg', 'تم حفظ نصوص ' + LANG_NAMES[txLang] + ' ✓ — ظهرت على الموقع', true);
      toast('تم حفظ النصوص ✓');
    }).catch(function () { btn.disabled = false; setPanelMsg('txMsg', 'مشكلة في الاتصال', false); });
  }

  (function wireTexts() {
    var langsBox = $('#txLangs'), list = $('#txList'), search = $('#txSearch');
    var saveBtn = $('#txSave'), resetBtn = $('#txResetLang');
    if (!langsBox) return;

    langsBox.addEventListener('click', function (e) {
      var b = e.target.closest('.txlang');
      if (!b) return;
      txLang = b.dataset.lang;
      setPanelMsg('txMsg', '');
      renderTxLangs(); renderTxList();
    });

    if (search) search.addEventListener('input', function () { renderTxList(); });

    list.addEventListener('input', function (e) {
      var ta = e.target.closest('textarea[data-k]');
      if (!ta) return;
      var k = ta.dataset.k;
      var item = CATALOG && CATALOG.filter(function (x) { return x.k === k; })[0];
      txDraft[txLang] = txDraft[txLang] || {};
      if (item && ta.value.trim() === catDefault(item, txLang).trim()) delete txDraft[txLang][k];
      else txDraft[txLang][k] = ta.value;
      growTa(ta);
      var row = ta.closest('.txrow');
      if (row) row.classList.toggle('edited', !!(item && isEdited(item, txLang)));
    });

    list.addEventListener('click', function (e) {
      var b = e.target.closest('.txdef');
      if (!b) return;
      var k = b.dataset.k;
      var item = CATALOG && CATALOG.filter(function (x) { return x.k === k; })[0];
      if (!item) return;
      if (txDraft[txLang]) delete txDraft[txLang][k];
      var ta = $('#txList textarea[data-k="' + k + '"]');
      if (ta) { ta.value = catDefault(item, txLang); growTa(ta); }
      var row = b.closest('.txrow');
      if (row) row.classList.remove('edited');
    });

    if (saveBtn) saveBtn.addEventListener('click', function () { saveTexts(saveBtn); });

    if (resetBtn) resetBtn.addEventListener('click', function () {
      if (!window.confirm('إرجاع كل نصوص ' + LANG_NAMES[txLang] + ' للأصل؟')) return;
      resetBtn.disabled = true;
      api('admin/texts-reset', { method: 'POST', body: { lang: txLang } }).then(function (r) {
        resetBtn.disabled = false;
        if (!r.ok) { setPanelMsg('txMsg', r.data.message || 'تعذّر', false); return; }
        var saved = (r.data.texts && r.data.texts.langs) || {};
        LANGS.forEach(function (l) { txDraft[l] = saved[l] || {}; });
        renderTxLangs(); renderTxList();
        setPanelMsg('txMsg', 'رجعت نصوص ' + LANG_NAMES[txLang] + ' للأصل ✓', true);
        toast('رجعت للأصل ✓');
      }).catch(function () { resetBtn.disabled = false; setPanelMsg('txMsg', 'مشكلة في الاتصال', false); });
    });
  })();

  /* ============ كلمة السر ============ */
  $('#pwForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = $('#pwMsg');
    msg.className = 'msg'; msg.textContent = '';
    if ($('#newPw').value !== $('#newPw2').value) { msg.textContent = 'كلمتا السر غير متطابقتين.'; return; }
    api('admin/password', { method: 'POST', body: { current: $('#curPw').value, next: $('#newPw').value } }).then(function (r) {
      if (r.ok) { msg.className = 'msg ok'; msg.textContent = 'تم تغيير كلمة السر ✓'; $('#pwForm').reset(); }
      else if (r.data.error === 'bad_password') msg.textContent = 'كلمة السر الحالية غير صحيحة.';
      else if (r.data.error === 'weak_password') msg.textContent = 'كلمة السر الجديدة قصيرة (٨ أحرف على الأقل).';
      else msg.textContent = 'تعذّر التغيير.';
    }).catch(function () { msg.textContent = 'مشكلة في الاتصال.'; });
  });

  /* ============ الدخول والتحميل ============ */
  function showLogin() { dashView.hidden = true; loginView.hidden = false; $('#pw').value = ''; setTimeout(function () { $('#pw').focus(); }, 60); }
  function showDash() { loginView.hidden = true; dashView.hidden = false; }

  $('#eye').addEventListener('click', function () {
    var pw = $('#pw'); pw.type = pw.type === 'password' ? 'text' : 'password';
  });

  $('#loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = $('#loginMsg'), btn = $('#loginBtn');
    msg.textContent = ''; btn.disabled = true;
    api('admin/login', { method: 'POST', body: { password: $('#pw').value } }).then(function (r) {
      btn.disabled = false;
      if (r.ok) { showDash(); reload(); return; }
      if (r.data.error === 'not_setup') { msg.textContent = 'اللوحة غير مهيأة بعد: لم تُضبط كلمة السر.'; return; }
      if (r.data.error === 'locked') { msg.textContent = 'محاولات كثيرة. حاول بعد ' + Math.ceil((r.data.retryInSeconds || 0) / 60) + ' دقيقة.'; return; }
      if (r.data.error === 'bad_password') { msg.textContent = 'كلمة السر غير صحيحة.' + (typeof r.data.triesLeft === 'number' ? ' بقيت ' + r.data.triesLeft + ' محاولات.' : ''); return; }
      msg.textContent = 'تعذّر الدخول.';
    }).catch(function () { btn.disabled = false; msg.textContent = 'مشكلة في الاتصال.'; });
  });

  $('#logoutBtn').addEventListener('click', function () {
    api('admin/logout', { method: 'POST' }).then(function () { showLogin(); });
  });

  function reload() {
    return api('admin/state').then(function (r) {
      if (r.status === 401) { showLogin(); return false; }
      if (!r.ok) { toast('تعذّر تحميل البيانات', true); return false; }
      view.groups = r.data.groups || null;
      view.telegram = r.data.telegram || null;
      view.videos = r.data.videos || null;
      view.texts = r.data.texts || null;
      view.platforms = r.data.platforms || null;
      var now = $('#nowClock'); if (now) now.textContent = r.data.now || '—:—';
      var saved = $('#savedNote');
      var at = (view.texts && view.texts.updatedAt) || (view.groups && view.groups.updatedAt) || null;
      if (saved) saved.textContent = at ? ('آخر حفظ ' + new Date(at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })) : '—';
      btnDraft = (r.data.buttons || []).slice();
      btnTitlesAr = r.data.buttonTitlesAr || {};
      txDraft = {};
      LANGS.forEach(function (l) { txDraft[l] = (view.texts && view.texts.langs && view.texts.langs[l]) || {}; });
      renderButtons();
      renderGroups();
      renderTelegram();
      renderPlatforms();
      renderTxLangs();
      if (!CATALOG) loadCatalog().then(renderTxList);
      else renderTxList();
      return true;
    });
  }

  loadCatalog().then(function () {
    reload().then(function (ok) { if (!ok) showLogin(); else showDash(); });
  });
})();
