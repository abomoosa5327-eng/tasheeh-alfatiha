/* إعدادات الموقع: تثبيت التطبيق (PWA)، استخدام بدون إنترنت، ومشاركة الموقع.
   كل النصوص بخمس لغات، وبتتغير مع لغة الصفحة. */
(function () {
  const BUILD = (() => { try { const s = document.currentScript && document.currentScript.src; return new URL(s).searchParams.get('v') || '0'; } catch (e) { return '0'; } })();
  try { console.info('[tasheeh-alfatiha] build ' + BUILD); } catch (e) {}
  document.addEventListener('DOMContentLoaded', () => { const el = document.getElementById('buildTag'); if (el) el.textContent = 'build ' + BUILD; });
  const $ = s => document.querySelector(s);
  const L = () => document.documentElement.lang || 'ar';
  const TXT = {
    gear: { ar: 'الإعدادات', en: 'Settings', es: 'Ajustes', pt: 'Ajustes', fr: 'Réglages' },
    title: { ar: 'الإعدادات', en: 'Settings', es: 'Ajustes', pt: 'Ajustes', fr: 'Réglages' },
    installTitle: { ar: 'ثبّت التطبيق على الشاشة الرئيسية', en: 'Install the app on your home screen', es: 'Instala la app en tu pantalla de inicio', pt: 'Instale o app na tela inicial', fr: 'Installez l’application sur l’écran d’accueil' },
    installLead: {
      ar: 'يفتح زي تطبيق مستقل، بأيقونة على شاشتك، وبلون الموقع.',
      en: 'It opens like a standalone app, with its own icon on your screen and the site colours.',
      es: 'Se abre como una app independiente, con su icono en tu pantalla y los colores del sitio.',
      pt: 'Abre como um app independente, com ícone na sua tela e as cores do site.',
      fr: 'Elle s’ouvre comme une application autonome, avec son icône sur votre écran et les couleurs du site.'
    },
    installBtn: { ar: 'ثبّت التطبيق', en: 'Install the app', es: 'Instalar la app', pt: 'Instalar o app', fr: 'Installer l’application' },
    installAndroid: {
      ar: 'على أندرويد كروم: اضغط الزر فوق، أو من قائمة ⋮ اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
      en: 'On Android Chrome: press the button above, or open the ⋮ menu and choose “Install app” or “Add to Home screen”.',
      es: 'En Chrome de Android: pulsa el botón de arriba, o abre el menú ⋮ y elige «Instalar app» o «Añadir a pantalla de inicio».',
      pt: 'No Chrome do Android: toque no botão acima, ou abra o menu ⋮ e escolha “Instalar app” ou “Adicionar à tela inicial”.',
      fr: 'Sur Chrome Android : appuyez sur le bouton ci-dessus, ou ouvrez le menu ⋮ et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».'
    },
    installIos: {
      ar: 'على الآيفون (سفاري): اضغط زر المشاركة (المربع مع السهم)، ثم «إضافة إلى الشاشة الرئيسية»، ثم «إضافة».',
      en: 'On iPhone (Safari): tap the Share button (square with an arrow), then “Add to Home Screen”, then “Add”.',
      es: 'En iPhone (Safari): toca Compartir (el cuadrado con la flecha), luego «Añadir a pantalla de inicio» y «Añadir».',
      pt: 'No iPhone (Safari): toque em Compartilhar (o quadrado com a seta), depois “Adicionar à Tela Inicial” e “Adicionar”.',
      fr: 'Sur iPhone (Safari) : touchez Partager (le carré avec la flèche), puis « Sur l’écran d’accueil », puis « Ajouter ».'
    },
    installed: { ar: 'التطبيق مثبّت عندك بالفعل.', en: 'The app is already installed.', es: 'La app ya está instalada.', pt: 'O app já está instalado.', fr: 'L’application est déjà installée.' },
    offlineTitle: { ar: 'تشغيل بدون إنترنت', en: 'Use without internet', es: 'Usar sin internet', pt: 'Usar sem internet', fr: 'Utiliser sans internet' },
    offlineLead: {
      ar: 'نزّل كل حاجة مرة واحدة: الصفحة، والتلاوة، وملفات الكلمات، عشان تشتغل من غير نت.',
      en: 'Download everything once: the page, the recitation and the word files, so it works with no connection.',
      es: 'Descarga todo una vez: la página, la recitación y los archivos de palabras, para que funcione sin conexión.',
      pt: 'Baixe tudo uma vez: a página, a recitação e os arquivos das palavras, para funcionar sem conexão.',
      fr: 'Téléchargez tout une fois : la page, la récitation et les fichiers des mots, pour que tout fonctionne hors connexion.'
    },
    offlineBtn: { ar: 'حمّل الموقع للاستخدام بدون إنترنت', en: 'Download the site for offline use', es: 'Descargar el sitio para uso sin conexión', pt: 'Baixar o site para uso offline', fr: 'Télécharger le site pour un usage hors connexion' },
    offlineVideo: {
      ar: 'ملاحظة: فيديو يوتيوب مش هيشتغل بدون إنترنت، ومحتاج اتصال في كل مرة.',
      en: 'Note: the YouTube video will not work offline; it needs a connection every time.',
      es: 'Nota: el vídeo de YouTube no funciona sin conexión; necesita conexión cada vez.',
      pt: 'Nota: o vídeo do YouTube não funciona offline; precisa de conexão sempre.',
      fr: 'Remarque : la vidéo YouTube ne fonctionne pas hors connexion ; elle nécessite une connexion à chaque fois.'
    },
    progress: { ar: (d, t) => 'بننزّل ' + d + ' من ' + t, en: (d, t) => 'Downloading ' + d + ' of ' + t, es: (d, t) => 'Descargando ' + d + ' de ' + t, pt: (d, t) => 'Baixando ' + d + ' de ' + t, fr: (d, t) => 'Téléchargement ' + d + ' sur ' + t },
    dlStart: { ar: 'بنحمّل الصوتيات مرة واحدة للاستخدام بدون إنترنت…', en: 'Downloading the audio once for offline use…', es: 'Descargando el audio una vez para uso sin conexión…', pt: 'Baixando o áudio uma vez para uso offline…', fr: 'Téléchargement de l’audio une fois pour un usage hors connexion…' },
    done: { ar: 'تم التحميل. الموقع شغال بدون إنترنت دلوقتي.', en: 'Done. The site works offline now.', es: 'Listo. El sitio funciona sin conexión ahora.', pt: 'Pronto. O site funciona offline agora.', fr: 'Terminé. Le site fonctionne hors connexion maintenant.' },
    already: { ar: 'الموقع محمّل عندك بالفعل.', en: 'The site is already downloaded.', es: 'El sitio ya está descargado.', pt: 'O site já está baixado.', fr: 'Le site est déjà téléchargé.' },
    partial: { ar: n => 'اتنزّل ' + n + ' ملف. جرّب تاني لو النت قطع.', en: n => n + ' files failed. Try again if the connection dropped.', es: n => 'Fallaron ' + n + ' archivos. Inténtalo de nuevo si se cortó la conexión.', pt: n => n + ' arquivos falharam. Tente de novo se a conexão caiu.', fr: n => n + ' fichiers ont échoué. Réessayez si la connexion a coupé.' },
    updating: { ar: (d, t) => 'بننزّل النسخة الجديدة ' + d + ' من ' + t, en: (d, t) => 'Downloading the new version ' + d + ' of ' + t, es: (d, t) => 'Descargando la nueva versión ' + d + ' de ' + t, pt: (d, t) => 'Baixando a nova versão ' + d + ' de ' + t, fr: (d, t) => 'Téléchargement de la nouvelle version ' + d + ' sur ' + t },
    updateReady: { ar: 'النسخة الجديدة جاهزة.', en: 'A new version is ready.', es: 'Hay una nueva versión lista.', pt: 'Uma nova versão está pronta.', fr: 'Une nouvelle version est prête.' },
    updateBtn: { ar: 'حدّث دلوقتي', en: 'Update now', es: 'Actualizar ahora', pt: 'Atualizar agora', fr: 'Mettre à jour' },
    shareTitle: { ar: 'شارك الموقع', en: 'Share the site', es: 'Comparte el sitio', pt: 'Compartilhe o site', fr: 'Partagez le site' },
    shareBtn: { ar: 'شارك الموقع', en: 'Share the site', es: 'Comparte el sitio', pt: 'Compartilhe o site', fr: 'Partagez le site' },
    copied: { ar: 'اتنسخ. الصقه في أي مكان.', en: 'Copied. Paste it anywhere.', es: 'Copiado. Pégalo donde quieras.', pt: 'Copiado. Cole em qualquer lugar.', fr: 'Copié. Collez-le où vous voulez.' },
    shareText: {
      ar: 'تصحيح الفاتحة: تسمع سورة الفاتحة بصوت الشيخ محمود خليل الحصري، كلمة كلمة، مع النقل اللاتيني والترجمة، وتكرر الآيات وتتحكم في السرعة، وتشتغل بدون إنترنت. والتصحيح مع معلم على واتساب هيفتح قريبًا.',
      en: 'Al-Fatihah Correction: hear Surat Al-Fatihah in the voice of Sheikh Mahmoud Khalil Al-Husary, word by word, with transliteration and translation; repeat the verses and control the speed, and it works offline. Correction with a teacher on WhatsApp is opening soon.',
      es: 'Corrección de Al-Fátiha: escucha la sura Al-Fátiha con la voz del sheij Mahmud Jalil Al-Husari, palabra por palabra, con transliteración y traducción; repite las aleyas y controla la velocidad, y funciona sin conexión. La corrección con un maestro por WhatsApp abrirá pronto.',
      pt: 'Correção de Al-Fátiha: ouça a sura Al-Fátiha na voz do xeque Mahmoud Khalil Al-Husary, palavra por palavra, com transliteração e tradução; repita os versículos e controle a velocidade, e funciona sem internet. A correção com um professor pelo WhatsApp abrirá em breve.',
      fr: 'Correction d’Al-Fâtiha : écoutez la sourate Al-Fâtiha dans la voix du cheikh Mahmoud Khalil Al-Housari, mot à mot, avec translittération et traduction ; répétez les versets et réglez la vitesse, et elle fonctionne hors connexion. La correction avec un enseignant sur WhatsApp ouvrira bientôt.'
    }
  };
  /* السواحلي: نصوص لوحة الإعدادات جاية من assets/js/lang-sw.js */
  function swMerge() {
    if (!window.SW_SETTINGS) return;
    Object.keys(window.SW_SETTINGS).forEach(k => { TXT[k] = Object.assign({}, TXT[k] || {}, { sw: window.SW_SETTINGS[k] }); });
    window.SW_SETTINGS = null;
  }
  const t = k => {
    swMerge();
    /* نص معدّل من لوحة التحكم بيغلب نص ملف الإعدادات */
    const ov = window.I18N_OVERRIDE && window.I18N_OVERRIDE[L()];
    const custom = ov && ov['set.' + k];
    if (typeof custom === 'string' && custom.trim()) return custom;
    const v = (TXT[k] || {})[L()] || (TXT[k] || {}).ar;
    return v;
  };

  const btn = $('#setBtn'), panel = $('#setPanel');
  if (!btn || !panel) return;

  let downloadState = null;

  function paint() {
    swMerge();
    document.querySelectorAll('[data-set]').forEach(el => {
      const k = el.dataset.set; const v = TXT[k]; if (!v) return;
      if (k === 'installBtn' || k === 'offlineBtn' || k === 'shareBtn' || k === 'gear' || k === 'title') el.textContent = t(k);
      else if (k !== 'offlineVideo') el.textContent = t(k);
    });
    const dlLabel = $('#dlText');
    if (dlLabel && !$('#dlBar').hidden) dlLabel.textContent = downloadState ? t('progress')(downloadState.done, downloadState.total) : t('dlStart');
    btn.setAttribute('aria-label', t('gear'));
    if ($('#pwaHint') && !deferred && !isStandalone()) $('#pwaHint').textContent = isIOS() ? t('installIos') : t('installAndroid');
  }
  window.fatihaSettingsPaint = paint;

  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  /* ---------- فتح/قفل اللوحة ---------- */
  function open(v) { panel.hidden = !v; btn.setAttribute('aria-expanded', String(v)); }
  btn.addEventListener('click', e => { e.stopPropagation(); open(panel.hidden); });
  document.addEventListener('click', e => { if (!panel.hidden && !e.target.closest('#setPick')) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });

  /* ---------- التثبيت ---------- */
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const b = $('#pwaInstall'); if (b) { b.hidden = false; } });
  const instBtn = $('#pwaInstall');
  if (instBtn) instBtn.addEventListener('click', async () => {
    if (isStandalone()) { toast(t('installed')); return; }
    if (!deferred) { $('#pwaHint').textContent = isIOS() ? t('installIos') : t('installAndroid'); return; }
    deferred.prompt();
    try { await deferred.userChoice; } catch (e) {}
    deferred = null; instBtn.hidden = true;
  });
  window.addEventListener('appinstalled', () => { const b = $('#pwaInstall'); if (b) b.hidden = true; toast(t('installed')); });

  /* ---------- عامل الخدمة: أوفلاين + تحديث لا يكسر النسخة الشغالة ---------- */
  let reg = null, pendingUpdate = false;

  async function register() {
    if (!('serviceWorker' in navigator)) return null;
    /* لما نسخة جديدة تاخد السيطرة، الصفحة المفتوحة تتحدّث لوحدها من غير أي ضغطة */
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (window.__swReloading) return;
      window.__swReloading = true;
      const playing = document.querySelector('.vbtn.is-playing');
      if (playing) { window.__reloadWhenIdle = true; return; }
      location.reload();
    });
    try { reg = await navigator.serviceWorker.register('sw.js');   /* عنوان ثابت: يخلّي اكتشاف التحديث شغال */ } catch (e) { return null; }
    watch(reg);
    setInterval(() => { try { reg && reg.update(); } catch (e) {} }, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { try { reg && reg.update(); } catch (e) {} } });
    return reg;
  }

  function watch(r) {
    if (r.waiting && navigator.serviceWorker.controller) prepareUpdate(r.waiting);
    r.addEventListener('updatefound', () => {
      const nw = r.installing;
      if (!nw) return;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) prepareUpdate(nw);
      });
    });
  }

  /* النسخة الجديدة بتتحمّل بالكامل في الخلفية، والقديمة تفضل شغالة لحد ما تخلص */
  async function prepareUpdate(worker) {
    if (pendingUpdate) return;
    pendingUpdate = true;
    updateLine(t('updating')(0, 1), false);
    try {
      const urls = await (await fetch('offline.json?v=' + BUILD, { cache: 'no-store' })).json();
      worker.postMessage({ type: 'precache', urls });
    } catch (e) { updateLine(t('updateReady'), true); }
  }

  function updateLine(text, showBtn) {
    const line = $('#updateLine'), b = $('#updateBtn');
    if (line) { line.hidden = !text; line.textContent = text || ''; }
    if (b) b.hidden = !showBtn;
  }

  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', ev => {
    const d = ev.data || {};
    const st = $('#offlineState'), prog = $('#offlineProg');
    if (d.type === 'progress') {
      downloadState = d;
      if (pendingUpdate) { updateLine(t('updating')(d.done, d.total), false); return; }
      const fill = document.getElementById('dlFill'), dtxt = document.getElementById('dlText');
      const bar = document.getElementById('dlBar');
      if (bar && !bar.hidden) {
        if (fill) fill.style.width = Math.round((d.done / d.total) * 100) + '%';
        if (dtxt) dtxt.textContent = t('progress')(d.done, d.total);
      }
      if (prog) { prog.hidden = false; prog.querySelector('i').style.width = Math.round((d.done / d.total) * 100) + '%'; }
      if (st) st.textContent = t('progress')(d.done, d.total);
    }
    if (d.type === 'done') {
      if (pendingUpdate) {
        pendingUpdate = false;
        const w = reg && (reg.waiting || reg.installing);
        if (w) w.postMessage({ type: 'skip' });
        updateLine(t('updateReady'), true);
        toast(t('updateReady'));
        return;
      }
      if (prog) prog.hidden = true;
      if (st) st.textContent = d.failed ? t('partial')(d.failed) : t('done');
      const dbar = document.getElementById('dlBar');
      if (dbar) { const fill = document.getElementById('dlFill'); if (fill) fill.style.width = '100%'; setTimeout(() => { dbar.hidden = true; }, 1800); }
      if (!navigator.serviceWorker.controller) {
        const w = reg && (reg.waiting || reg.installing);
        if (w) w.postMessage({ type: 'skip' });
      }
      toast(d.failed ? t('partial')(d.failed) : t('done'));
    }
  });

  const offBtn = $('#offlineBtn');
  if (offBtn) offBtn.addEventListener('click', async () => {
    const st = $('#offlineState');
    if (!('serviceWorker' in navigator)) { if (st) st.textContent = t('partial')(1); return; }
    const r = reg || await register();
    if (!r) { if (st) st.textContent = t('partial')(1); return; }
    let urls;
    try { urls = await (await fetch('offline.json?v=' + BUILD, { cache: 'no-store' })).json(); }
    catch (e) { if (st) st.textContent = t('partial')(1); return; }
    const target = r.active || r.waiting || r.installing;
    if (!target) { if (st) st.textContent = t('partial')(1); return; }
    target.postMessage({ type: 'precache', urls });
    if (st) st.textContent = t('progress')(0, urls.length);
  });


  /* ---------- تحميل مسبق تلقائي في أول زيارة: كل الصوتيات مرة واحدة ---------- */
  function dlBar() {
    let el = document.getElementById('dlBar');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dlBar';
      el.className = 'dl-bar';
      el.hidden = true;
      el.innerHTML = '<p id="dlText"></p><div class="track"><i id="dlFill"></i></div>';
      document.body.appendChild(el);
    }
    return el;
  }

  function cacheCount(target) {
    return new Promise(resolve => {
      let settled = false;
      try {
        const ch = new MessageChannel();
        ch.port1.onmessage = ev => { if (!settled) { settled = true; resolve((ev.data && ev.data.count) || 0); } };
        target.postMessage({ type: 'status' }, [ch.port2]);
      } catch (e) { resolve(0); return; }
      setTimeout(() => { if (!settled) { settled = true; resolve(0); } }, 1500);
    });
  }

  async function autoPrecache() {
    if (!('serviceWorker' in navigator)) return;
    const r = reg || await register();
    if (!r) return;
    const target = r.active || r.waiting || r.installing;
    if (!target) return;
    let urls = [];
    try { urls = await (await fetch('offline.json?v=' + BUILD, { cache: 'no-store' })).json(); } catch (e) { return; }
    if (!Array.isArray(urls) || !urls.length) return;
    const have = await cacheCount(target);
    if (have >= urls.length) return;          /* محمّل بالكامل من قبل */
    const bar = dlBar();
    downloadState = null;
    bar.hidden = false;
    const txt = document.getElementById('dlText');
    if (txt) txt.textContent = t('dlStart');
    target.postMessage({ type: 'precache', urls });
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(() => { setTimeout(autoPrecache, 1000); });
  }

  const upBtn = $('#updateBtn');
  if (upBtn) upBtn.addEventListener('click', () => location.reload());

  /* ---------- المشاركة ---------- */
  const shareBtn = $('#shareBtn');
  if (shareBtn) shareBtn.addEventListener('click', async () => {
    const url = location.origin + location.pathname;
    const text = t('shareText') + ' ' + url;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text: t('shareText'), url }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text); toast(t('copied')); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(t('copied')); } catch (e2) {}
      ta.remove();
    }
  });

  function toast(msg) { const el = $('#toast'); if (!el) return; el.textContent = msg; el.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), 2400); }

  /* ---------- تسجيل عامل الخدمة ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { register(); });
  }

  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
