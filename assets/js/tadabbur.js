/* بطاقة التدبرات: فائدة مختلفة كل دخول أو تحديث، وتتبدّل وحدها كل ٣ دقائق،
   وزرار «فائدة أخرى» بيبدّل فورًا من غير أي تأخير.
   الترتيب عشوائي بلا تكرار: بنخلط كل الفوائد ونمشي عليها بالترتيب (deck)،
   ولما تخلص نعيد الخلط مع ضمان إن أول واحدة في الدفعة الجديدة مش نفس آخر واحدة ظهرت. */
(function () {
  var KEY = 'fatiha.tadabbur.last';
  var EVERY = 180000; /* ٣ دقائق */
  var items = (window.TADABBUR && window.TADABBUR.length) ? window.TADABBUR : null;
  if (!items) return;
  var deck = [], timer = null, last = -1;

  function readLast() { try { return parseInt(sessionStorage.getItem(KEY), 10); } catch (e) { return NaN; } }
  function saveLast(i) { try { sessionStorage.setItem(KEY, String(i)); } catch (e) {} }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function refill() {
    var idx = [];
    for (var i = 0; i < items.length; i++) idx.push(i);
    deck = shuffle(idx);
    if (deck.length > 1 && deck[0] === last) { var t = deck[0]; deck[0] = deck[1]; deck[1] = t; }
  }

  function el(name) {
    var box = document.getElementById('tadabburBox');
    return box ? box.querySelector('[data-tb="' + name + '"]') : null;
  }

  function paint(i) {
    var it = items[i];
    if (!it || !it.t) return;
    last = i;
    var tx = el('text'), ct = el('cat'), sr = el('src'), ix = el('idx');
    if (tx) tx.textContent = it.t;
    if (ct) ct.textContent = it.c;
    if (sr) sr.textContent = it.s;
    if (ix) ix.textContent = (i + 1) + ' / ' + items.length;
    saveLast(i);
  }

  function next() {
    if (!deck.length) refill();
    var i = deck.shift();
    if (i === last && deck.length) { var t = i; i = deck.shift(); deck.push(t); }
    paint(i);
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(function () { if (!document.hidden) next(); }, EVERY);
  }

  /* خطوط البطاقة تتجهّز قبل أول رسم، فمفيش تبديل خط ولا تغيّر مقاسات بعد الظهور */
  function preloadTextFonts(sample) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var t = String(sample || '').slice(0, 40);
    return Promise.race([
      Promise.all([
        document.fonts.load('700 22px "Scheherazade New"', t),
        document.fonts.load('400 18px Lalezar', t),
        document.fonts.load('700 14px Tajawal', t)
      ]).catch(function () {}),
      new Promise(function (res) { setTimeout(res, 900); })
    ]);
  }

  function first() {
    if (!deck.length) refill();
    var i = deck.shift();
    if (i === last && deck.length) { var t = i; i = deck.shift(); deck.push(t); }
    preloadTextFonts(items[i] && items[i].t).then(function () { paint(i); }, function () { paint(i); });
  }

  function init() {
    var box = document.getElementById('tadabburBox');
    if (!box) return;
    var stored = readLast();
    last = isNaN(stored) ? -1 : stored;
    first();               /* أول فائدة تظهر بعد ما خطها يجهز، ومختلفة عن آخر مرة */
    var btn = el('next');
    if (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); next(); restart(); });
    }
    restart();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) { next(); restart(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
