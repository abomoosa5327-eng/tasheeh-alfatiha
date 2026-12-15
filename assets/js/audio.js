/* مشغّل التلاوة — صوت الشيخ محمود خليل الحصري، تظليل كلمة بكلمة،
   مع تكرار الآية والدورات (+ / − تُحفظ في المتصفح).
   الصوت: assets/audio/husary-fatiha.mp3 — والتوقيتات من نفس الملف
   (Quran.com QDC API, reciter 6, chapter 1, verse_timings.segments). */
(function () {
  const VERSES = [
    { n: 1, src: 'assets/audio/v1.mp3?v=c91d7fa3e4', from: 0, to: 5220, seg: [[0, 540], [540, 1350], [1350, 2356], [2356, 4810]] },
    { n: 2, src: 'assets/audio/v2.mp3?v=c91d7fa3e4', from: 5220, to: 11570, seg: [[5220, 6690], [6690, 7570], [7570, 8130], [8130, 10530]] },
    { n: 3, src: 'assets/audio/v3.mp3?v=c91d7fa3e4', from: 11570, to: 16140, seg: [[11570, 13040], [13040, 15370]] },
    { n: 4, src: 'assets/audio/v4.mp3?v=c91d7fa3e4', from: 16140, to: 20840, seg: [[16140, 17190], [17190, 17840], [17840, 19820]] },
    { n: 5, src: 'assets/audio/v5.mp3?v=c91d7fa3e4', from: 20840, to: 27760, seg: [[20840, 22210], [22210, 23120], [23120, 24390], [24390, 26780]] },
    { n: 6, src: 'assets/audio/v6.mp3?v=c91d7fa3e4', from: 27760, to: 33190, seg: [[27760, 28660], [28660, 29670], [29670, 32510]] },
    { n: 7, src: 'assets/audio/v7.mp3?v=c91d7fa3e4', from: 33190, to: 48210, seg: [[33190, 34400], [34400, 35350], [35350, 36380], [36380, 37440], [37440, 38170], [38170, 39500], [39500, 40650], [40650, 40970], [40970, 47039]] }
  ];
  const STEPS_A = [1, 2, 3, 5, 10, Infinity];
  const STEPS_R = [1, 3, 5, 10, Infinity];
  const L = () => document.documentElement.lang || 'ar';
  const TXT = {
    title: { ar: 'تلاوة سورة الفاتحة', en: 'Recitation of Al-Fatihah', es: 'Recitación de Al-Fátiha', pt: 'Recitação da sura Al-Fátiha', fr: 'Récitation de la sourate Al-Fâtiha', sw: 'Usomaji wa Sura Al-Fatiha' },
    ready: { ar: 'بصوت الشيخ محمود خليل الحصري — كلمة كلمة', en: 'Sheikh Mahmoud Khalil Al-Husary — word by word', es: 'Sheij Mahmud Jalil Al-Husari — palabra por palabra', pt: 'Xeque Mahmoud Khalil Al-Husary — palavra por palavra', fr: 'Cheikh Mahmoud Khalil Al-Housari — mot à mot', sw: 'Kwa sauti ya Sheikh Mahmoud Khalil Al-Husary — neno kwa neno' },
    done:  { ar: 'انتهت السورة. اضغط للتلاوة من جديد.', en: 'End of the surah. Press play to listen again.', es: 'Fin de la sura. Pulsa reproducir para escucharla otra vez.', pt: 'Fim da sura. Pressione reproduzir para ouvir de novo.', fr: 'Fin de la sourate. Appuyez sur lecture pour la réécouter.', sw: 'Sura imekamilika. Bonyeza kuendelea kusikiliza.' },
    verse: { ar: n => 'الآية ' + n + ' من ٧', en: n => 'Verse ' + n + ' of 7', es: n => 'Aleya ' + n + ' de 7', pt: n => 'Versículo ' + n + ' de 7', fr: n => 'Verset ' + n + ' sur 7', sw: n => 'Aya ' + n + ' kati ya 7' },
    round: { ar: (a, b) => 'الدورة ' + a + ' من ' + b, en: (a, b) => 'Round ' + a + ' of ' + b, es: (a, b) => 'Vuelta ' + a + ' de ' + b, pt: (a, b) => 'Volta ' + a + ' de ' + b, fr: (a, b) => 'Tour ' + a + ' sur ' + b, sw: (a, b) => 'Mzunguko ' + a + ' kati ya ' + b },
    ayahRep: { ar: (a, b) => 'تكرار الآية ' + a + ' من ' + b, en: (a, b) => 'Ayah repeat ' + a + ' of ' + b, es: (a, b) => 'Repetición ' + a + ' de ' + b, pt: (a, b) => 'Repetição do versículo ' + a + ' de ' + b, fr: (a, b) => 'Répétition du verset ' + a + ' sur ' + b, sw: (a, b) => 'Kurudia aya ' + a + ' kati ya ' + b },
    inf: { ar: 'بلا نهاية', en: '∞', es: '∞', sw: '∞' },
    play:  { ar: 'تشغيل التلاوة', en: 'Play the recitation', es: 'Reproducir la recitación', pt: 'Reproduzir a recitação', fr: 'Lire la récitation', sw: 'Sikiliza usomaji' },
    pause: { ar: 'إيقاف مؤقت', en: 'Pause the recitation', es: 'Pausar la recitación', pt: 'Pausar a recitação', fr: 'Mettre en pause', sw: 'Simamisha kwa muda' },
    restart: { ar: 'من أول السورة', en: 'From the start', es: 'Desde el principio', pt: 'Desde o início', fr: 'Depuis le début', sw: 'Kuanzia mwanzo wa sura' },
    reset: { ar: 'إرجاع للافتراضي', en: 'Reset', es: 'Restablecer', pt: 'Repor', fr: 'Réinitialiser', sw: 'Rejesha kwa kawaida' }
  };
  const txt = (k, a, b) => { const v = (TXT[k] || {})[L()] || (TXT[k] || {}).ar; return typeof v === 'function' ? v(a, b) : v; };
  const arNum = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const num = v => (v === Infinity ? txt('inf') : (L() === 'ar' ? arNum(v) : String(v)));
  let off = 0;
  VERSES.forEach(v => { v.g0 = off; off += v.seg.length; });
  const audio = new Audio();
  audio.preload = 'none';
  document.addEventListener('DOMContentLoaded', () => { audio.style.display = 'none'; document.body.appendChild(audio); });
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  let playing = false, curVerse = 0, curWord = -1;
  let ia = 0, ir = 0, timer = null;
  let vIdx = 0, aDone = 0, round = 1, busy = false;
  let speed = 1;
  try {
    const saved = (window.FATIHA_SET ? window.FATIHA_SET.load() : {}) || {};
    if (typeof saved.a === 'number') ia = Math.max(0, Math.min(STEPS_A.length - 1, saved.a));
    if (typeof saved.r === 'number') ir = Math.max(0, Math.min(STEPS_R.length - 1, saved.r));
    if (typeof saved.speed === 'number') speed = Math.min(1.5, Math.max(0.5, saved.speed));
  } catch (e) {}
  const repA = () => STEPS_A[ia], repR = () => STEPS_R[ir];
  const saveRep = () => { if (window.FATIHA_SET) window.FATIHA_SET.save({ a: ia, r: ir, speed }); };
  const applySpeed = () => { try { audio.playbackRate = speed; } catch (e) {} };
  function status(text) { const el = $('#audioStatus'); if (el) el.textContent = text; }
  function paint(verse, word, frac) {
    curVerse = verse; curWord = word;
    $$('#ayahs .ayah').forEach(el => el.classList.toggle('on', Number(el.dataset.n) === verse));
    if (window.SYNC) {
      const k = (verse && word >= 0) ? word - VERSES[verse - 1].g0 : -1;
      window.SYNC.set(verse, k, frac || 0);
    }
    const box = $('#ayahs');
    if (box) box.classList.toggle('focus', !!verse);
    follow();
  }

  /* ---------- سكرول مؤدب: يتبع الآية، ويسيب المستخدم لو لمس ---------- */
  const HOLD_MS = 3600;
  let userHold = false, holdTimer = null, progUntil = 0;

  function centerEl(el) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || 700;
    if (r.top > vh * 0.2 && r.bottom < vh * 0.88) return;
    progUntil = Date.now() + 1200;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  function followTarget() {
    const m = $('#mushafWrap');
    if (m && !m.hidden) {
      return m.querySelector('#mushafBody .w.on') || m.querySelector('.mushaf');
    }
    const cards = $$('#ayahs .ayah');
    if (!cards.length) return null;
    return curVerse ? (cards.find(c => Number(c.dataset.n) === curVerse) || cards[0]) : cards[0];
  }

  function follow() {
    if (!playing || userHold) return;
    centerEl(followTarget());
  }

  function userTouched() {
    if (!playing) return;
    userHold = true;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { userHold = false; follow(); }, HOLD_MS);
  }

  ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(ev =>
    window.addEventListener(ev, e => {
      const t = e.target;
      if (t && t.closest && t.closest('.audio, .seg, .lang, button, summary, a, input')) return;
      userTouched();
    }, { passive: true }));

  window.addEventListener('scroll', () => {
    if (!playing) return;
    if (Date.now() < progUntil) return;
    userTouched();
  }, { passive: true });
  function ui() {
    const bar = $('#audioBar');
    if (bar) bar.classList.toggle('playing', playing);
    const btn = $('#audioPlay');
    if (btn) btn.setAttribute('aria-label', txt(playing ? 'pause' : 'play'));
    const rb = $('#audioRestart');
    if (rb) rb.setAttribute('aria-label', txt('restart'));
    const ttl = $('#audioTitle'); if (ttl) ttl.textContent = txt('title');
    const cnt = $('#audioCount');
    if (cnt) {
      const parts = [];
      if (repR() !== 1) parts.push(txt('round', num(round), num(repR())));
      if (repA() !== 1) parts.push(txt('ayahRep', num(repA() === Infinity ? aDone + 1 : Math.min(aDone + 1, repA())), num(repA())));
      cnt.textContent = parts.join(' · ');
      cnt.hidden = parts.length === 0;
    }
    const sv = $('#speedVal'), sr = $('#speedRange');
    if (sv) { const v = Math.round(speed * 100) / 100; sv.textContent = (Number.isInteger(v * 10) ? v.toFixed(1) : v.toFixed(2)) + '×'; }
    if (sr && Math.abs(Number(sr.value) - speed) > 0.001) sr.value = String(speed);
    const rb2 = $('#audioReset');
    if (rb2) {
      const lbl = txt('reset');
      if (rb2.textContent !== lbl) rb2.textContent = lbl;
      rb2.setAttribute('aria-label', lbl);
      rb2.disabled = ia === 0 && ir === 0 && Math.abs(speed - 1) < 0.001;
    }
    const av = $('#repAyahVal'), rv = $('#repRoundsVal');
    if (av) av.textContent = num(repA());
    if (rv) rv.textContent = num(repR());
    status(curVerse ? txt('verse', L() === 'ar' ? arNum(curVerse) : curVerse) : txt('ready'));
  }
  function verseAt(ms) {
    let v = VERSES[0];
    for (const x of VERSES) { if (ms >= x.from) v = x; }
    return v;
  }
  function sync() {
    const v = VERSES[vIdx];
    const ms = v.from + audio.currentTime * 1000;
    const t = Math.max(v.from, Math.min(ms, v.to));
    let w = -1, frac = 0;
    for (let k = 0; k < v.seg.length; k++) {
      const s = v.seg[k][0], e = v.seg[k][1];
      if (t >= s) { w = v.g0 + k; frac = Math.max(0, Math.min(1, (t - s) / Math.max(1, e - s))); }
      if (t >= s && t < e) break;
    }
    paint(v.n, w, frac);
    const pr = $('#audioProg');
    const full = VERSES[6].to;
    if (pr) pr.style.width = Math.min(100, ((VERSES[vIdx].from + audio.currentTime * 1000) / full) * 100) + '%';
  }
  function verseLen() { const v = VERSES[vIdx]; return (v.to - v.from) / 1000; }
  function atVerseEnd() { return audio.currentTime >= verseLen() - 0.06 || audio.ended; }
  function playVerse(i) {
    if (!playing) return;
    vIdx = i;
    const v = VERSES[i];
    if (!audio.src.endsWith(v.src)) audio.src = v.src;
    try { audio.currentTime = 0; } catch (e) {}
    applySpeed();
    audio.play().catch(() => { playing = false; ui(); });
  }
  function advance() {
    if (busy) return;
    busy = true;
    aDone++;
    if (aDone < repA()) {
      playVerse(vIdx);
    } else {
      aDone = 0;
      if (vIdx < VERSES.length - 1) { playVerse(vIdx + 1); }
      else if (round < repR()) { round++; playVerse(0); }
      else { finish(); busy = false; return; }
    }
    ui(); sync();
    busy = false;
  }
  function finish() {
    audio.pause();
    playing = false;
    clearInterval(timer);
    try { audio.currentTime = 0; } catch (e) {}
    vIdx = 0; aDone = 0; round = 1;
    paint(0, -1);
    const pr = $('#audioProg'); if (pr) pr.style.width = '0%';
    ui();
    status(txt('done'));
  }
  window.__DBG = () => ({ vIdx, aDone, round, t: +audio.currentTime.toFixed(2), repA: repA(), repR: repR(), playing });
  function tick() {
    if (!playing) return;
    if (atVerseEnd()) { advance(); return; }
    sync();
  }
  function play() {
    playing = true;
    playVerse(vIdx);
    clearInterval(timer);
    timer = setInterval(tick, 50);
    ui(); sync(); userHold = false; follow();
  }
  let stopGen = 0;
  function stopPlayback(done) {
    stopGen++;
    audio.pause();
    playing = false;
    clearInterval(timer);
    paint(0, -1);
    const pr = $('#audioProg'); if (pr) pr.style.width = '0%';
    ui();
    if (done) status(txt('done'));
  }
  audio.addEventListener('timeupdate', () => { if (!playing) sync(); });
  audio.addEventListener('ended', () => { if (playing) advance(); });
  audio.addEventListener('error', () => { playing = false; clearInterval(timer); ui(); });
  document.addEventListener('DOMContentLoaded', () => {
    const btn = $('#audioPlay'), rb = $('#audioRestart'), gear = $('#audioGear'), panel = $('#audioPanel');
    if (btn) btn.addEventListener('click', () => {
      if (playing) { audio.pause(); playing = false; clearInterval(timer); ui(); return; }
      if (audio.ended) { aDone = 0; round = 1; }
      play();
    });
    if (rb) rb.addEventListener('click', () => {
      audio.pause(); playing = false; clearInterval(timer);
      round = 1; aDone = 0;
      paint(0, -1);
      const pr = $('#audioProg'); if (pr) pr.style.width = '0%';
      userHold = false; playing = true; playVerse(0); ui();
    });
    if (gear && panel) gear.addEventListener('click', () => {
      const open = panel.hidden;
      panel.hidden = !open;
      gear.setAttribute('aria-expanded', String(open));
    });
    const rst = $('#audioReset');
    if (rst) rst.addEventListener('click', () => {
      ia = 0; ir = 0; speed = 1;
      applySpeed();
      saveRep();
      ui();
    });
    const sr = $('#speedRange');
    if (sr) {
      const onSpeed = () => {
        speed = Math.min(1.5, Math.max(0.5, Number(sr.value) || 1));
        applySpeed(); saveRep(); ui();
      };
      sr.addEventListener('input', onSpeed);
      sr.addEventListener('change', onSpeed);
    }
    $$('[data-step]').forEach(b => b.addEventListener('click', () => {
      const dir = Number(b.dataset.dir);
      if (b.dataset.step === 'ayah') {
        ia = Math.max(0, Math.min(STEPS_A.length - 1, ia + dir));
      } else {
        ir = Math.max(0, Math.min(STEPS_R.length - 1, ir + dir));
      }
      saveRep(); ui();
    }));
    window.FATIHA_AUDIO = {
      stop() {
        stopGen++;
        try { audio.pause(); } catch (e) {}
        playing = false;
        clearInterval(timer);
        const box = $('#ayahs');
        if (box) box.classList.remove('focus');
        ui();
      },
      resume() { if (!playing) play(); },
      state() { return { playing, vIdx, aDone, round, speed }; }
    };
    new MutationObserver(ui).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    ui();
  });
})();
