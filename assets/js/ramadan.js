/* عدّاد رمضان — يعمل بلا أي طلب شبكة، ويحدّث نفسه كل ثانية.
   تواريخ بداية رمضان وفق تقويم أم القرى (السعودية، توقيت مكة UTC+3):
   ١٤٤٨هـ: الاثنين ٨ فبراير ٢٠٢٧ م — من الجدول السنوي الرسمي لموقع تقويم أم القرى.
   ١٤٤٩هـ: ٢٨ يناير ٢٠٢٨ م (٢٩ يومًا).
   السنوات التالية محسوبة بإضافة سنة قمرية (٣٥٤ يومًا) للتقريب، والتاريخ تقديري
   ويثبت بدء الشهر بالرؤية الشرعية كما هو مكتوب أسفل الكارت. */
(function () {
  var LIST = [
    { h: 1448, start: '2027-02-08T00:00:00+03:00', days: 30 },
    { h: 1449, start: '2028-01-28T00:00:00+03:00', days: 29 },
    { h: 1450, start: '2029-01-16T00:00:00+03:00', days: 30 },
    { h: 1451, start: '2030-01-06T00:00:00+03:00', days: 29 },
    { h: 1452, start: '2030-12-26T00:00:00+03:00', days: 30 }
  ];
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  var DAY = 86400000;

  function num(n, pad) {
    var s = String(Math.max(0, Math.floor(n)));
    while (pad && s.length < pad) s = '0' + s;
    return s.replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  function pick(now) {
    for (var i = 0; i < LIST.length; i++) {
      var st = Date.parse(LIST[i].start);
      var en = st + LIST[i].days * DAY;
      if (now < en) return { h: LIST[i].h, start: st, end: en };
    }
    return null;
  }

  function init() {
    var box = document.getElementById('ramadanBox');
    if (!box) return;
    var elTitle = box.querySelector('[data-rm="title"]');
    var elLead = box.querySelector('[data-rm="lead"]');
    var elDays = box.querySelector('[data-rm="d"]');
    var elHrs = box.querySelector('[data-rm="h"]');
    var elMin = box.querySelector('[data-rm="m"]');
    var elSec = box.querySelector('[data-rm="s"]');
    var elLeadNum = box.querySelector('[data-rm="leadnum"]');
    var cur = null, timer = null;

    function render() {
      var now = Date.now();
      var t = pick(now);
      if (!t) { box.hidden = true; return; }
      var inside = now >= t.start;
      if (!cur || cur.h !== t.h || cur.inside !== inside) {
        cur = { h: t.h, inside: inside };
        elTitle.textContent = inside
          ? 'رمضان مبارك ' + num(t.h) + ' هـ — تقبّل الله منا ومنكم!'
          : 'اقترب رمضان ' + num(t.h) + ' هـ — اللهم بلغنا رمضان!';
        elLead.firstChild.nodeValue = inside
          ? 'باقي على انتهاء رمضان المبارك '
          : 'باقي على رمضان المبارك ';
      }
      paint(inside ? t.end - now : t.start - now);
    }

    function paint(ms) {
      var total = Math.floor(ms / 1000);
      var d = Math.floor(total / 86400);
      var h = Math.floor((total % 86400) / 3600);
      var m = Math.floor((total % 3600) / 60);
      var s = total % 60;
      elDays.textContent = num(d, 2);
      if (elLeadNum) elLeadNum.textContent = num(d);
      elHrs.textContent = num(h, 2);
      elMin.textContent = num(m, 2);
      elSec.textContent = num(s, 2);
    }

    function loop() {
      render();
      var delay = 1000 - (Date.now() % 1000);
      timer = setTimeout(loop, delay + 12);
    }
    loop();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) render();
    });
    window.addEventListener('pagehide', function () { clearTimeout(timer); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
