/* أزرار الصفحة الرئيسية: تعرض اللي محفوظ في لوحة التحكم (/api/active)،
   ولو الاتصال فشل تفضل الأزرار الافتراضية المكتوبة في الصفحة كما هي.
   وكل زر فيديو ينزل على الفيديو بتاعه المدمج تحت في قسم الفيديوهات ويشغّله. */
(function () {
  'use strict';
  var COLOR = { green: 'btn-go', white: 'btn-line', red: 'btn-red' };
  var box = null, defaults = null, current = [], signature = null, player = null;

  function ytId(input) {
    var s = String(input || '').trim();
    if (!s) return '';
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    var url;
    try { url = new URL(s); } catch (e) { return ''; }
    var host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be', 'youtube-nocookie.com'].indexOf(host) < 0) return '';
    var id = '';
    if (host === 'youtu.be') id = url.pathname.split('/')[1] || '';
    else if (url.pathname === '/watch') id = url.searchParams.get('v') || '';
    else {
      var m = /^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/.exec(url.pathname);
      if (m) id = m[1];
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
  }

  function captureDefaults() {
    box = document.getElementById('heroBtns');
    if (!box) return;
    defaults = {};
    [].slice.call(box.querySelectorAll('[data-b]')).forEach(function (el) {
      var span = el.querySelector('[data-i18n]') || el.querySelector('span');
      defaults[el.getAttribute('data-b')] = {
        el: el,
        url: el.dataset.yt || el.getAttribute('href'),
        color: el.classList.contains('btn-red') ? 'red' : el.classList.contains('btn-line') ? 'white' : 'green',
        i18n: span ? span.getAttribute('data-i18n') : '',
        text: span ? span.textContent : ''
      };
    });
  }

  function makeButton() {
    var a = document.createElement('a');
    a.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4-2.5z"/></svg><span class="lbl"></span>';
    return a;
  }

  function labelFor(item, base) {
    if (item.title) return item.title;
    return base ? base.text : '';
  }

  function apply(list) {
    if (!box) captureDefaults();
    if (!box || !Array.isArray(list)) return;
    current = list;
    var keep = {};
    var frag = document.createDocumentFragment();
    list.forEach(function (item) {
      var base = defaults && defaults[item.id];
      var el = base ? base.el : makeButton();
      if (!base) el.setAttribute('data-b', item.id);
      var span = el.querySelector('[data-i18n]') || el.querySelector('span');
      var vid = ytId(item.url);
      el.className = 'btn ' + (COLOR[item.color] || 'btn-go');
      el.hidden = false;
      if (vid) {
        /* فيديو مدمج تحت: الزرار ينزل عليه ويشغّله بدل ما يفتح يوتيوب */
        el.setAttribute('href', '#video-' + item.id);
        el.setAttribute('data-embed', item.id);
        el.removeAttribute('target');
        el.removeAttribute('rel');
      } else {
        el.removeAttribute('data-embed');
        el.setAttribute('href', item.url || '#send');
        if (/^https?:/i.test(item.url || '')) {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener');
        } else {
          el.removeAttribute('target');
          el.removeAttribute('rel');
        }
      }
      if (span) {
        if (item.title) {
          span.textContent = item.title;
          span.removeAttribute('data-i18n');
        } else {
          var key = item.i18n || (base && base.i18n) || '';
          if (key) span.setAttribute('data-i18n', key);
          if (base && base.text) span.textContent = base.text;
        }
      }
      keep[item.id] = true;
      frag.appendChild(el);
    });
    if (defaults) {
      Object.keys(defaults).forEach(function (id) {
        if (!keep[id]) defaults[id].el.hidden = true;
      });
    }
    box.appendChild(frag);
    if (window.fatihaRelabel) window.fatihaRelabel();
  }

  /* ---------- قسم الفيديوهات: بطاقة لكل زر فيه لينك يوتيوب ---------- */
  function cardHtml(item) {
    var title = labelFor(item, defaults && defaults[item.id]);
    var key = item.title ? '' : (item.i18n || '');
    var tmp = document.createElement('span');
    tmp.textContent = title;
    var safeTitle = tmp.innerHTML;
    return '<div class="video-card" id="video-' + item.id + '" data-bid="' + item.id + '">' +
      '<div class="frame">' +
        '<button class="facade" type="button" data-play="' + item.id + '" aria-label="' + safeTitle.replace(/"/g, '&quot;') + '">' +
          '<svg class="facade-arch" viewBox="0 0 430 560" aria-hidden="true"><path d="M14 560 V214 C14 118 120 62 215 14 C310 62 416 118 416 214 V560" fill="none" stroke="#C49A52" stroke-width="8"/></svg>' +
          '<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5v15l13-7.5z"/></svg></span>' +
          '<span class="facade-lbl" data-i18n="video.play">شاهد الفيديو</span>' +
        '</button>' +
      '</div>' +
      '<div class="cap"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4-2.5z"/></svg>' +
        '<span' + (key ? ' data-i18n="' + key + '"' : '') + '>' + safeTitle + '</span></div>' +
      '</div>';
  }

  function buildGrid(list) {
    var grid = document.getElementById('vgrid');
    if (!grid) return;
    var html = '';
    var n = 0;
    list.forEach(function (item) {
      if (!ytId(item.url)) return;
      html += cardHtml(item);
      n++;
    });
    if (!n) { grid.hidden = true; return; }
    grid.hidden = false;
    player = null;
    grid.innerHTML = html;
    if (window.fatihaRelabel) window.fatihaRelabel();
  }

  function playCard(card) {
    if (player && player.card !== card) {
      player.frame.replaceWith(player.facade);
      player = null;
    }
    var facade = card && card.querySelector('.facade');
    if (!facade) {
      var frame = card && card.querySelector('iframe');
      if (frame) frame.src = frame.src;
      return;
    }
    var id = '';
    for (var i = 0; i < current.length; i++) {
      if ('video-' + current[i].id === card.id) id = ytId(current[i].url);
    }
    if (!id) return;
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&modestbranding=1&playsinline=1&autoplay=1';
    iframe.title = (card.querySelector('.cap span') || {}).textContent || '';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    facade.replaceWith(iframe);
    player = { card: card, frame: iframe, facade: facade };
  }

  document.addEventListener('click', function (e) {
    var play = e.target.closest && e.target.closest('[data-play]');
    if (play) {
      e.preventDefault();
      playCard(play.closest('.video-card'));
      return;
    }
    var btn = e.target.closest && e.target.closest('#heroBtns a[data-embed]');
    if (!btn) return;
    var card = document.getElementById('video-' + btn.getAttribute('data-embed'));
    if (!card) return;
    e.preventDefault();
    playCard(card);
    if (card.scrollIntoView) card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
    if (history.replaceState) history.replaceState(null, '', '#' + card.id);
  });

  function paint(list) {
    list = list.filter(function (item) { return item && !item.hidden && /^[A-Za-z0-9_-]+$/.test(item.id); });
    var next = JSON.stringify(list.map(function (item) { return [item.id, ytId(item.url) || item.url, item.color, item.title || '', item.i18n || '']; }));
    if (next === signature) return;
    signature = next;
    apply(list);
    buildGrid(list);
  }

  function init() {
    captureDefaults();
    if (!defaults) return;
    paint(Object.keys(defaults).map(function (id) {
      var b = defaults[id];
      return { id: id, url: b.url, color: b.color, i18n: b.i18n };
    }));
  }

  document.addEventListener('fatiha:active', function (e) {
    var d = e && e.detail;
    if (d && Array.isArray(d.buttons)) paint(d.buttons);
  });

  /* Keep the four embedded players available in the default or offline version. */
  init();
})();
