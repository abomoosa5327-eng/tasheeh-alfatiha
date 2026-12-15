/* =====================================================================
   تصحيح الفاتحة — كل ما تحتاج تعديله في هذا الملف يوجد في CONFIG أدناه.
   ===================================================================== */

/* =====================================================================
   ⚙️ الإعدادات — عدّل من هنا فقط
   ===================================================================== */
const CONFIG = {

  // ① معرّف فيديو يوتيوب (الجزء بعد youtu.be/ أو بعد watch?v=)
  VIDEO_ID: 'vFzbRabpVls',
  VIDEO_LINK: 'https://youtu.be/vFzbRabpVls',

  // ② مدة الرد المتوقعة (تظهر في الخطوة الرابعة)
  REPLY_TIME: { ar: '٢٤ إلى ٧٢ ساعة', en: '24 to 72 hours', es: '24 a 72 horas', pt: '24 a 72 horas', fr: '24 à 72 heures' },

  // ③ رقما واتساب (WHATSAPP_OPEN=false معناها الاستقبال مقفول: مفيش روابط واتساب شغالة):
  WHATSAPP_OPEN: true,

  // ③ رقما واتساب: الرقم بصيغة دولية، بلا + وبلا مسافات ولا شرطات.
  //    مثال لمصر: 201234567890
  WHATSAPP: {
    // ——— واتساب الرجال ———
    men: {
      number: '966560539978',
      message: {
        ar: "السلام عليكم ورحمة الله وبركاته\nأحسن الله إليكم، أودّ إرسال تلاوتي لسورة الفاتحة للتصحيح - مسار الرجال.\n\nنعم:\nشاهدت الأخطاء الشائعة ✅\nواستمعت للتلاوة من الشيخ ✅\nوتدرّبت مع نفسي بالقراءة الذاتية ✅\nوالآن أرسل لكم تلاوتي لتصحيحها 🎙️\nجزاكم الله خيرًا\n\nعلمًا بأنّ الردّ يكون خلال ٢٤ إلى ٧٢ ساعة.\n\nإليكم التلاوة ⬇️",
        en: "Assalamu alaikum wa rahmatullahi wa barakatuh.\nMay Allah reward you. I would like to send my recitation of Surat Al-Fatihah for correction - men's track.\n\nYes:\nI have watched the common mistakes ✅\nI have listened to the sheikh's recitation ✅\nI have practised on my own ✅\nAnd now I am sending you my recitation to be corrected 🎙️\nJazakum Allahu khairan\n\nPlease note that the reply takes 24 to 72 hours.\n\nHere is my recitation ⬇️",
        es: "As-salamu alaykum wa rahmatullahi wa barakatuh.\nQue Allah os recompense. Quisiera enviar mi recitación de la sura Al-Fátiha para su corrección - vía de hombres.\n\nSí:\nHe visto los errores comunes ✅\nHe escuchado la recitación del sheij ✅\nHe practicado por mi cuenta ✅\nY ahora os envío mi recitación para que la corrijáis 🎙️\nQue Allah os recompense\n\nTened en cuenta que la respuesta tarda de 24 a 72 horas.\n\nAquí está mi recitación ⬇️",
        pt: "As-salamu alaykum wa rahmatullahi wa barakatuh.\nQue Allah vos recompense. Gostaria de enviar a minha recitação da sura Al-Fátiha para correção - via dos homens.\n\nSim:\nVi os erros comuns ✅\nOuvi a recitação do xeque ✅\nPratiquei por conta própria ✅\nE agora envio a minha recitação para ser corrigida 🎙️\nQue Allah vos recompense\n\nInformo que a resposta leva de 24 a 72 horas.\n\nAqui está a minha recitação ⬇️",
        fr: "As-salâmou ‘alaykoum wa rahmatoullâhi wa barakâtouh.\nQu’Allah vous récompense. Je souhaite envoyer ma récitation de la sourate Al-Fâtiha pour correction - canal hommes.\n\nOui :\nJ’ai regardé les erreurs fréquentes ✅\nJ’ai écouté la récitation du cheikh ✅\nJe me suis entraîné seul ✅\nEt maintenant je vous envoie ma récitation pour qu’elle soit corrigée 🎙️\nQu’Allah vous récompense\n\nVeuillez noter que la réponse prend de 24 à 72 heures.\n\nVoici ma récitation ⬇️"
      }
    },
    // ——— واتساب النساء ———
    women: {
      number: '966556223073',
      message: {
        ar: "السلام عليكم ورحمة الله وبركاته\nأحسن الله إليكم، أودّ إرسال تلاوتي لسورة الفاتحة للتصحيح - مسار النساء.\n\nنعم:\nشاهدت الأخطاء الشائعة ✅\nواستمعت للتلاوة من الشيخ ✅\nوتدرّبت مع نفسي بالقراءة الذاتية ✅\nوالآن أرسل لكم تلاوتي لتصحيحها 🎙️\nجزاكم الله خيرًا\n\nعلمًا بأنّ الردّ يكون خلال ٢٤ إلى ٧٢ ساعة.\n\nإليكم التلاوة ⬇️",
        en: "Assalamu alaikum wa rahmatullahi wa barakatuh.\nMay Allah reward you. I would like to send my recitation of Surat Al-Fatihah for correction - women's track.\n\nYes:\nI have watched the common mistakes ✅\nI have listened to the sheikh's recitation ✅\nI have practised on my own ✅\nAnd now I am sending you my recitation to be corrected 🎙️\nJazakum Allahu khairan\n\nPlease note that the reply takes 24 to 72 hours.\n\nHere is my recitation ⬇️",
        es: "As-salamu alaykum wa rahmatullahi wa barakatuh.\nQue Allah os recompense. Quisiera enviar mi recitación de la sura Al-Fátiha para su corrección - vía de mujeres.\n\nSí:\nHe visto los errores comunes ✅\nHe escuchado la recitación del sheij ✅\nHe practicado por mi cuenta ✅\nY ahora os envío mi recitación para que la corrijáis 🎙️\nQue Allah os recompense\n\nTened en cuenta que la respuesta tarda de 24 a 72 horas.\n\nAquí está mi recitación ⬇️",
        pt: "As-salamu alaykum wa rahmatullahi wa barakatuh.\nQue Allah vos recompense. Gostaria de enviar a minha recitação da sura Al-Fátiha para correção - via das mulheres.\n\nSim:\nVi os erros comuns ✅\nOuvi a recitação do xeque ✅\nPratiquei por conta própria ✅\nE agora envio a minha recitação para ser corrigida 🎙️\nQue Allah vos recompense\n\nInformo que a resposta leva de 24 a 72 horas.\n\nAqui está a minha recitação ⬇️",
        fr: "As-salâmou ‘alaykoum wa rahmatoullâhi wa barakâtouh.\nQu’Allah vous récompense. Je souhaite envoyer ma récitation de la sourate Al-Fâtiha pour correction - canal femmes.\n\nOui :\nJ’ai regardé les erreurs fréquentes ✅\nJ’ai écouté la récitation du cheikh ✅\nJe me suis entraînée seule ✅\nEt maintenant je vous envoie ma récitation pour qu’elle soit corrigée 🎙️\nQu’Allah vous récompense\n\nVeuillez noter que la réponse prend de 24 à 72 heures.\n\nVoici ma récitation ⬇️"
      }
    }
  },

  // ④ اللغة الافتراضية عند أول زيارة: 'ar' أو 'en' أو 'es'
  DEFAULT_LANG: 'ar',

};

/* ---------- السواحلي: مدة الرد ورسائل واتساب ---------- */
CONFIG.REPLY_TIME.sw = 'saa 24 hadi 72';
CONFIG.WHATSAPP.men.message.sw = "Assalamu alaikum wa rahmatullahi wa barakatuh.\nAllah awape kheri. Ningependa kutuma usomaji wangu wa Sura Al-Fatiha ili usahihishwe - njia ya wanaume.\n\nNdiyo:\nNimeona makosa ya kawaida \u2705\nNimesikiliza usomaji wa shehe \u2705\nNimejizoeza peke yangu kwa kusoma \u2705\nNa sasa ninawatumia usomaji wangu ili usahihishwe \ud83c\udf99\ufe0f\nAllah awape kheri\n\nKumbuka kwamba jibu huja ndani ya saa 24 hadi 72.\n\nHuu hapa usomaji wangu \u2b07\ufe0f";
CONFIG.WHATSAPP.women.message.sw = "Assalamu alaikum wa rahmatullahi wa barakatuh.\nAllah awape kheri. Ningependa kutuma usomaji wangu wa Sura Al-Fatiha ili usahihishwe - njia ya wanawake.\n\nNdiyo:\nNimeona makosa ya kawaida \u2705\nNimesikiliza usomaji wa shehe \u2705\nNimejizoeza peke yangu kwa kusoma \u2705\nNa sasa ninawatumia usomaji wangu ili usahihishwe \ud83c\udf99\ufe0f\nAllah awape kheri\n\nKumbuka kwamba jibu huja ndani ya saa 24 hadi 72.\n\nHuu hapa usomaji wangu \u2b07\ufe0f";

/* ---------- مخزن إعدادات واحد للمستخدم ---------- */
/* لغة المتصفح عند أول زيارة: en/es/pt/fr، وأي لغة تانية أو غير معروفة → عربي.
   الاختيار اليدوي بيتحفظ في fatiha.settings وبيغلب الاكتشاف دايمًا. */
function detectLang() {
  const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
  for (const tag of list) {
    const p = String(tag || '').toLowerCase().split('-')[0];
    if (['en', 'es', 'pt', 'fr', 'sw', 'ar'].includes(p)) return p;
  }
  return CONFIG.DEFAULT_LANG;
}
const SET_DEFAULTS = { lang: detectLang(), mode: 'ayah', a: 0, r: 0, speed: 1, legend: false };
function setLoad() {
  try {
    const raw = localStorage.getItem('fatiha.settings');
    const o = raw ? JSON.parse(raw) : {};
    const out = Object.assign({}, SET_DEFAULTS);
    if (o && typeof o === 'object') Object.keys(SET_DEFAULTS).forEach(k => { if (o[k] !== undefined && o[k] !== null) out[k] = o[k]; });
    if (!['ar','en','es','pt','fr','sw'].includes(out.lang)) out.lang = SET_DEFAULTS.lang;
    if (!['ayah','full','mushaf'].includes(out.mode)) out.mode = 'ayah';
    out.speed = Math.min(1.5, Math.max(0.5, Number(out.speed) || 1));
    out.a = Math.min(5, Math.max(0, Number(out.a) || 0));
    out.r = Math.min(4, Math.max(0, Number(out.r) || 0));
    out.legend = !!out.legend;
    return out;
  } catch (e) { return Object.assign({}, SET_DEFAULTS); }
}
function setSave(patch) {
  try { const cur = setLoad(); Object.assign(cur, patch || {}); localStorage.setItem('fatiha.settings', JSON.stringify(cur)); } catch (e) {}
}
window.FATIHA_SET = { load: setLoad, save: setSave };

/* =====================================================================
   نص سورة الفاتحة: الرسم العثماني + النقل اللاتيني + الترجمة
   المصادر: النص العثماني، والترجمات الإنجليزية والإسبانية والفرنسية من
   «مركز نور الدولية» (quranenc.com)، والنقل اللاتيني من alquran.cloud
   من Quran.com (رقم الترجمة 199). لا تعدّل الآيات إلا بمقابلة مصحف.
   ===================================================================== */
const AYAHS = [
  { n: 1,
    ar: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    tr: 'Bismi llāhi r-Raḥmāni r-Raḥīm',
    en: "In the name of Allāh, the Entirely Merciful, the Especially Merciful.",
    es: "Empiezo con el nombre de Al-lah, el Clemente, el Misericordioso." },
  { n: 2,
    ar: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
    tr: 'Al-ḥamdu lillāhi Rabbi l-ʿālamīn',
    en: "All praise is due to Allāh, Lord of the worlds.",
    es: "¡Alabado sea Al-lah, Señor de toda la creación!" },
  { n: 3,
    ar: 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    tr: 'Ar-Raḥmāni r-Raḥīm',
    en: "The Entirely Merciful, the Especially Merciful.",
    es: "El Clemente, el Misericordioso." },
  { n: 4,
    ar: 'مَٰلِكِ يَوْمِ ٱلدِّينِ',
    tr: 'Māliki yawmi d-dīn',
    en: "Sovereign of the Day of Recompense.",
    es: "Soberano del Día del Juicio Final." },
  { n: 5,
    ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    tr: 'Iyyāka naʿbudu wa-iyyāka nastaʿīn',
    en: "It is You we worship and You we ask for help.",
    es: "Solo a Ti adoramos y solo a Ti pedimos ayuda." },
  { n: 6,
    ar: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ',
    tr: 'Ihdinā ṣ-ṣirāṭa l-mustaqīm',
    en: "Guide us to the straight path.",
    es: "Guíanos por el camino recto." },
  { n: 7,
    ar: 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ',
    tr: 'Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa-lā ḍ-ḍāllīn',
    en: "The path of those upon whom You have bestowed favor, not of those who have earned Your anger or of those who are astray.",
    es: "El camino de quienes has agraciado, no el de quienes han incurrido en Tu ira ni el de quienes se han extraviado." }
];

/* =====================================================================
   الأخطاء الشائعة (bad / good اختيارية للمقارنة)
   ===================================================================== */
const MISTAKES = [
  {
    bad: 'إِيَاكَ', good: 'إِيَّاكَ',
    ar: { t: 'ترك الشدّة', d: 'الشدّة حرف مضاعف يُنطق مرتين: «إِيَّاكَ» و«رَبِّ» و«ٱلضَّآلِّينَ». من تركها نطق حرفًا واحدًا فنقص حرفًا من الآية.' },
    en: { t: 'Dropping the shaddah', d: 'A shaddah doubles the letter: “iyyāka”, “rabbi”, “aḍ-ḍāllīn”. Dropping it removes a letter from the verse.' },
    es: { t: 'Omitir la shaddah', d: 'La shaddah duplica la letra: «iyyāka», «rabbi», «aḍ-ḍāllīn». Omitirla quita una letra de la aleya.' }
  },
  {
    bad: 'ٱلْعَٰلَمِينْ', good: 'ٱلْعَٰلَمِينَ',
    ar: { t: 'تسكين آخر الآية', d: 'آخر كلمة تُنطق بحركتها: «ٱلْعَٰلَمِينَ» لا «ٱلْعَٰلَمِينْ»، و«نَسْتَعِينُ» لا «نَسْتَعِينْ».' },
    en: { t: 'Silencing the last letter', d: 'The final word keeps its vowel: “al-ʿālamīn”, not the same word with a silent nūn; “nastaʿīn”, not “nastaʿīn” cut short.' },
    es: { t: 'Silenciar la última letra', d: 'La última palabra conserva su vocal: «al-ʿālamīn», no la misma palabra con la nūn sorda; «nastaʿīn», no «nastaʿīn» cortada.' }
  },
  {
    ar: { t: 'قصر المدّ في «ٱلضَّآلِّينَ»', d: 'فيها مدّ لازم يُمدّ ست حركات. من قرأها بحركتين فقط نقص حرفًا من الآية.' },
    en: { t: 'Shortening the madd in “aḍ-ḍāllīn”', d: 'This word carries a required madd held for six counts. Reading it in two counts removes a letter from the verse.' },
    es: { t: 'Acortar la madd en «aḍ-ḍāllīn»', d: 'Esta palabra lleva una madd obligatoria de seis tiempos. Leerla en dos tiempos quita una letra de la aleya.' }
  },
  {
    bad: 'نَعَمْتَ', good: 'أَنْعَمْتَ',
    ar: { t: 'إسقاط همزة «أَنْعَمْتَ»', d: 'الهمزة مقطوعة تُنطق؛ من أسقطها قرأ «نَعَمْتَ» فاختلف المعنى.' },
    en: { t: 'Dropping the hamzah in “anʿamta”', d: 'The hamzah is pronounced. Dropping it turns the word into “naʿamta”, and the meaning changes.' },
    es: { t: 'Omitir la hamza en «anʿamta»', d: 'La hamza se pronuncia. Omitirla convierte la palabra en «naʿamta» y cambia el sentido.' }
  },
  {
    bad: 'ٱلظَّآلِّينَ', good: 'ٱلضَّآلِّينَ',
    ar: { t: 'الخلط بين الضاد والظاء', d: '«ٱلضَّآلِّينَ» و«ٱلْمَغْضُوبِ» بالضاد لا بالظاء. الضاد من حافة اللسان مع الأضراس.' },
    en: { t: 'Mixing up ḍād and ẓāʾ', d: '“aḍ-ḍāllīn” and “al-maghḍūb” take ḍād, not ẓāʾ. Ḍād comes from the side of the tongue against the molars.' },
    es: { t: 'Confundir ḍād y ẓāʾ', d: '«aḍ-ḍāllīn» y «al-maghḍūb» llevan ḍād, no ẓāʾ. La ḍād sale del borde de la lengua contra los molares.' }
  },
  {
    bad: 'ٱلْهَمْدُ', good: 'ٱلْحَمْدُ',
    ar: { t: 'نطق الحاء هاءً', d: '«ٱلْحَمْدُ» بحاء من وسط الحلق، لا هاء. الفرق يسمعه من يستمع إلى تلاوتك.' },
    en: { t: 'Pronouncing ḥāʾ as hāʾ', d: '“al-ḥamdu” takes ḥāʾ from the middle of the throat, not hāʾ. Whoever listens to your recitation hears the difference.' },
    es: { t: 'Pronunciar ḥāʾ como hāʾ', d: '«al-ḥamdu» lleva ḥāʾ desde el centro de la garganta, no hāʾ. Quien escucha tu recitación nota la diferencia.' }
  },
  {
    ar: { t: 'إخفاء النون الساكنة في «أَنْعَمْتَ»', d: 'النون الساكنة قبل العين تُظهر: أَنْعَمْتَ، بلا غنّة ولا إخفاء.' },
    en: { t: 'Hiding the nūn in “anʿamta”', d: 'The nūn before ʿayn is pronounced clearly: anʿamta, with no nasalisation and no hiding.' },
    es: { t: 'Ocultar la nūn en «anʿamta»', d: 'La nūn antes de ʿayn se pronuncia con claridad: anʿamta, sin nasalización ni ocultamiento.' }
  },
  {
    ar: { t: 'ترقيق الراء المكسورة', d: '«غَيْرِ» راؤها مكسورة تُرقّق، و«ٱلصِّرَٰطَ» و«ٱلْمُسْتَقِيمَ» فيهما تفخيم؛ المهم أن تسمع الفرق بين الحالتين.' },
    en: { t: 'Heavy and light letters', d: 'The rāʾ in “ghayri” is light because it carries a kasrah, while “aṣ-ṣirāṭ” and “al-mustaqīm” carry heavy letters. What matters is hearing the difference.' },
    es: { t: 'Letras graves y ligeras', d: 'La rāʾ de «ghayri» es ligera porque lleva kasra, mientras que «aṣ-ṣirāṭ» y «al-mustaqīm» llevan letras graves. Lo importante es oír la diferencia.' }
  },
  {
    ar: { t: 'الوقف في غير موضعه', d: 'الوقف على «أَنْعَمْتَ» يجعل المعنى: أنعمتَ غيرَ المغضوب عليهم. الوقف الصحيح على «عَلَيْهِمْ».' },
    en: { t: 'Stopping in the wrong place', d: 'Stopping on “anʿamta” makes the meaning “You favoured those who did not earn anger”. The correct stop is on “ʿalayhim”.' },
    es: { t: 'Detenerse en el lugar equivocado', d: 'Detenerse en «anʿamta» hace que el sentido sea «favoreciste a quienes no incurrieron en ira». La pausa correcta es en «ʿalayhim».' }
  },
  {
    ar: { t: 'الاستعجال وعدم إشباع الحركات', d: 'القراءة السريعة تخلط الحروف وتبتلع الحركات. اقرأ على سكتة، وأعطِ كل حرف مخرجه ووقته.' },
    en: { t: 'Rushing and clipping the vowels', d: 'Fast recitation blurs letters and swallows vowels. Read calmly, and give every letter its place and its time.' },
    es: { t: 'Apresurarse y recortar las vocales', d: 'La recitación rápida mezcla letras y se come las vocales. Recita con calma y da a cada letra su punto y su tiempo.' }
  }
];

/* =====================================================================
   صوتيات الأخطاء الشائعة: لكل آية تسجيلان — «الخطأ» و«الصواب»
   التسجيلات من صاحب الموقع، مضغوطة AAC أحادي 48 كيلوبت/ثانية في
   assets/audio/mistakes/ لتخفيف التحميل الأول مع بقاء الكلام واضحًا.
   ===================================================================== */
const MISTAKE_AUDIO = [
  /* لكل آية تسجيلان من تسجيلات صاحب الموقع: الأول «الخطأ» والثاني «الصواب» */
  /* البسملة: رجعت لترتيبها الأصلي — «الخطأ» = m1-t1 و«الصواب» = m1-t2 (تأكيد حسام بالسمع) */
  { key: 'm1',  n: 1, wrong: { f: 'm1-t1-full.m4a', id: 'm1-t1' }, right: { f: 'm1-t2-frag.m4a', id: 'm1-t2' } },
  /* «الحمد لله رب العالمين»: التسجيلان كانا معكوسين — الملف اللي بيبدأ بكلمة «الصواب» جواه تدريب الخطأ، والعكس */
  { key: 'm2',  n: 2, wrong: { f: 'm2-t2-frag.m4a', id: 'm2-t2' }, right: { f: 'm2-t1-full.m4a', id: 'm2-t1' } },
  { key: 'm3',  n: 3, wrong: { f: 'm3-t1-full.m4a', id: 'm3-t1' }, right: { f: 'm3-t2-frag.m4a', id: 'm3-t2' } },
  /* «مالك يوم الدين»: رجعت لترتيبها الأصلي (تأكيد حسام بالسمع) */
  { key: 'm4',  n: 4, wrong: { f: 'm4-t1-frag.m4a', id: 'm4-t1' }, right: { f: 'm4-t2-frag.m4a', id: 'm4-t2' } },
  { key: 'm5',  n: 5, wrong: { f: 'm5-t1-frag.m4a', id: 'm5-t1' }, right: { f: 'm5-t2-frag.m4a', id: 'm5-t2' } },
  { key: 'm6',  n: 6, wrong: { f: 'm6-t1-frag.m4a', id: 'm6-t1' }, right: { f: 'm6-t2-frag.m4a', id: 'm6-t2' } },
  { key: 'm7a', n: 7, wrong: { f: 'm7a-t1-frag.m4a', id: 'm7a-t1' }, right: { f: 'm7a-t2-frag.m4a', id: 'm7a-t2' } },
  { key: 'm7b', n: 7, wrong: { f: 'm7b-t1-frag.m4a', id: 'm7b-t1' }, right: { f: 'm7b-t2-frag.m4a', id: 'm7b-t2' } }
];

const ICO_SPEAKER_SM = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.4L13 5.2v13.6L7.4 14.5H4z"/><path d="M16.4 8.6a5 5 0 010 6.8"/></svg>';
const ICO_SPEAKER = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.4L13 5.2v13.6L7.4 14.5H4z"/><path d="M16.4 8.6a5 5 0 010 6.8"/><path d="M18.9 6.2a8.6 8.6 0 010 11.6"/></svg>';



let MA_AUDIO = null, MA_BTN = null, maRAF = null;

function kwWords(ayah) { return ayah.split(/\s+/).map((w, i) => `<span class="kw" data-i="${i}">${w}</span>`).join(' '); }

function stopMistake() {
  if (window.__reloadWhenIdle) { window.__reloadWhenIdle = false; location.reload(); return; }
  if (MA_AUDIO) { try { MA_AUDIO.pause(); } catch (e) {} MA_AUDIO = null; }
  if (maRAF) { cancelAnimationFrame(maRAF); maRAF = null; }
  if (MA_BTN) { MA_BTN.classList.remove('is-playing'); MA_BTN = null; }
  $$('#maudio .vq .kw.on, #maudio .vtr .tw.on').forEach(el => el.classList.remove('on'));
  $$('#maudio .vcard.live').forEach(el => el.classList.remove('live'));
}


/* النص القرآني يُؤخذ من AYAHS نفسها (الرسم العثماني المستخدم في الموقع) — لا نص مكتوب يدويًا */
const WRONG_WORD_INDEX = { m1: 0, m4: 0, m7b: 1 };   // موضع الكلمة التي فيها زيادة ياء في التسجيلات

function verseTextOf(it) {
  const ay = AYAHS.find(a => a.n === it.n) || {};
  const full = String(ay.ar || '').trim();
  if (it.key !== 'm7a' && it.key !== 'm7b') return full;
  const words = full.split(/\s+/);
  if (words.length < 5) return full;
  return it.key === 'm7a' ? words.slice(0, 4).join(' ') : words.slice(4).join(' ');
}

function wrongVerseHtml(it, txt) {
  const idx = WRONG_WORD_INDEX[it.key];
  if (typeof idx !== 'number') return '';
  const words = txt.split(/\s+/);
  if (!words[idx]) return '';
  const bad = words[idx].replace(/\u0650$/, '\u0650\u064A');
  words[idx] = '<span class="wr">' + bad + '</span>';
  return words.join(' ');
}


/* ---------- كلمات التسجيل مكتوبة، ولكل كلمة سماعة تسمّع جزئها ---------- */
/* كارت الآية: النص في الوسط + زرارين (الخطأ / الصواب)، والسماعة على شمال كل زرار */
/* الترانسليتريشن اللاتيني لكلمات الكارت — مأخوذ من نقل الموقع نفسه (AYAHS[].tr)،
   ومقسوم كلمة بكلمة بنفس ترتيب الكلمات العربية عشان يتزامن مع الصوت. */
function trWordsOf(it) {
  const ay = AYAHS.find(a => a.n === it.n) || {};
  const arWords = String(ay.ar || '').trim().split(/\s+/);
  let toks = String(trOf(ay) || ay.tr || '').trim().split(/\s+/).filter(Boolean);
  if (toks.length !== arWords.length) toks = String(ay.tr || '').trim().split(/\s+/).filter(Boolean);
  if (it.key === 'm7a') toks = toks.slice(0, 4);
  else if (it.key === 'm7b') toks = toks.slice(4);
  return toks.length ? toks : null;
}
function trLineHtml(it) {
  if (LANG === 'ar') return '';
  const toks = trWordsOf(it);
  if (!toks || !toks.length) return '';
  return `<p class="vtr" dir="ltr">${toks.map((w, i) => `<span class="tw" data-i="${i}">${w}</span>`).join(' ')}</p>`;
}

function verseCardHtml(it) {
  const txt = verseTextOf(it);
  const w = it.wrong || {}, g = it.right || {};
  const badBtn = `<button type="button" class="vbtn bad" data-src="assets/audio/mistakes/takes/${w.f}" data-take="${w.id}">
      <span class="vb-t">${t('ma.bad', LANG)}</span><span class="mark">&#10007;</span>${ICO_SPEAKER_SM}</button>`;
  const goodBtn = `<button type="button" class="vbtn good" data-src="assets/audio/mistakes/takes/${g.f}" data-take="${g.id}">
      <span class="vb-t">${t('ma.good', LANG)}</span><span class="mark">&#10003;</span>${ICO_SPEAKER_SM}</button>`;
  return `<article class="vcard" data-key="${it.key}">
      <p class="vq">${kwWords(txt)}</p>
      ${trLineHtml(it)}
      <div class="vacts">${badBtn}${goodBtn}</div>
    </article>`;
}
function renderMistakesAudio() {
  const box = $('#maudio');
  if (!box) return;
  stopMistake();

  box.innerHTML = MISTAKE_AUDIO.map(it => verseCardHtml(it)).join('');
}


/* عنصر صوت واحد لكل ملف، محفوظ ومعمول له preload — عشان الصوت يبدأ فورًا من غير انتظار شبكة */
const TAKE_AUDIO = new Map();
function takeAudio(src) {
  let a = TAKE_AUDIO.get(src);
  if (!a) {
    a = new Audio();
    a.preload = 'auto';
    a.src = src + '?v=' + ASSET_V;
    TAKE_AUDIO.set(src, a);
  }
  return a;
}
function warmTake(src) {
  if (!src) return;
  const a = takeAudio(src);
  try { if (a.readyState === 0) a.load(); } catch (e) {}
}
['pointerenter', 'pointerdown', 'focusin', 'touchstart'].forEach(ev => {
  document.addEventListener(ev, e => {
    const b = e.target.closest && e.target.closest('.vbtn[data-src]');
    if (b) warmTake(b.dataset.src);
  }, { passive: true, capture: true });
});

function playTake(btn) {
  const was = btn.classList.contains('is-playing');
  stopMistake();
  if (was) return;
  const a = takeAudio(btn.dataset.src);
  try { a.currentTime = 0; } catch (e) {}
  MA_AUDIO = a;
  MA_BTN = btn;
  const wrap = btn.closest('.vcard');
  const tid = btn.dataset.take;
  const kind = btn.classList.contains('bad') ? 'wrong' : 'right';
  if (wrap) { wrap.dataset.kind = kind; wrap.classList.add('live'); }
  a.addEventListener('play', () => { if (tid && wrap) startTakeSync(wrap, a, tid); });
  a.addEventListener('ended', () => stopMistake());
  a.addEventListener('error', () => { stopMistake(); toast(t('audio.error', LANG)); });
  btn.classList.add('is-playing');
  const p = a.play();
  if (p && p.catch) p.catch(() => btn.classList.remove('is-playing'));
}


/* تشغيل جزء محدد من تسجيل (كلمة واحدة) */
let SLICE_AUDIO = null, SLICE_END = 0;
function playSlice(src, a, b) {
  if (SLICE_AUDIO) { try { SLICE_AUDIO.pause(); } catch (e) {} SLICE_AUDIO = null; }
  stopMistake();
  const audio = new Audio(src + '?v=' + ASSET_V);
  SLICE_AUDIO = audio;
  SLICE_END = b;
  audio.currentTime = a;
  audio.addEventListener('timeupdate', () => {
    if (SLICE_AUDIO === audio && audio.currentTime >= SLICE_END) { audio.pause(); SLICE_AUDIO = null; }
  });
  audio.addEventListener('error', () => { SLICE_AUDIO = null; });
  const p = audio.play(); if (p && p.catch) p.catch(() => { SLICE_AUDIO = null; });
}

/* تزامن: تعليم الكلمة اللي بتتنطق أثناء تشغيل التسجيل كامل */
function startTakeSync(card, audio, tid) {
  const tim = (window.TAKE_TIMING || {})[tid];
  const spans = [...card.querySelectorAll('.vq .kw')];
  const trSpans = [...card.querySelectorAll('.vtr .tw')];
  if (!tim) return;
  const tick = () => {
    if (MA_AUDIO !== audio) return;
    const ct = audio.currentTime;
    let on = -1;
    for (let i = 0; i < tim.w.length; i++) {
      if (ct >= tim.w[i][0] - 0.02 && ct <= tim.w[i][1] + 0.06) { on = tim.w[i][2]; break; }
    }
    spans.forEach((sp, i) => sp.classList.toggle('on', i === on));
    if (trSpans.length) trSpans.forEach((sp, i) => sp.classList.toggle('on', i === on));
    if (!audio.paused && !audio.ended) maRAF = requestAnimationFrame(tick);
  };
  tick();
}

document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.vbtn');
  if (b) { e.preventDefault(); playTake(b); }
});

/* =====================================================================
   خطوات التصحيح (أربع خطوات)
   ===================================================================== */
const STEPS = [
  {
    ar: { t: 'شاهد الفيديو', d: 'تعرّف على الأخطاء الشائعة والتنبيهات قبل أن تسجّل، عشر دقائق تكفي والفاتحة تستحق أكثر.' },
    en: { t: 'Watch the video', d: 'Learn the common mistakes and the warnings before you record. Ten minutes is enough, and Al-Fatihah deserves more.' },
    es: { t: 'Mira el vídeo', d: 'Conoce los errores comunes y los avisos antes de grabar. Diez minutos bastan, y Al-Fátiha merece más.' },
    pt: { t: 'Assista ao vídeo', d: 'Conheça os erros comuns e os avisos antes de gravar. Dez minutos bastam, e Al-Fátiha merece mais.' },
    fr: { t: 'Regardez la vidéo', d: 'Découvrez les erreurs fréquentes et les avertissements avant d’enregistrer. Dix minutes suffisent, et Al-Fâtiha mérite plus.' }
  },
  {
    ar: { t: 'استمع بتركيز', d: 'اجلس في مكان هادئ، واستمع لتلاوة الشيخ بتركيز مرتين أو ثلاثًا، وركّز على الحركات ومخارج الحروف.' },
    en: { t: 'Listen closely', d: 'Sit somewhere quiet and listen to the sheikh’s recitation carefully two or three times, watching the vowels and the points of articulation.' },
    es: { t: 'Escucha con atención', d: 'Siéntate en un lugar tranquilo y escucha la recitación del sheij con atención dos o tres veces, fijándote en las vocales y en los puntos de articulación.' },
    pt: { t: 'Ouça com atenção', d: 'Sente-se num lugar tranquilo e ouça a recitação do xeque com atenção duas ou três vezes, observando as vogais e os pontos de articulação.' },
    fr: { t: 'Écoutez attentivement', d: 'Installez-vous dans un endroit calme et écoutez la récitation du cheikh attentivement deux ou trois fois, en observant les voyelles et les points d’articulation.' }
  },
  {
    ar: { t: 'تدرب مع نفسك', d: 'بعد مشاهدة الفيديو والاستماع لتلاوة الشيخ، اقرأ الفاتحة وكأنك تصلي بها بين يدي الله، أو كأنك تقرأها أمام شيخك.' },
    en: { t: 'Practise on your own', d: 'After the video and the listening, recite Al-Fatihah as if you were praying with it before Allah, or reciting it in front of your teacher.' },
    es: { t: 'Practica por tu cuenta', d: 'Después del vídeo y de la escucha, recita Al-Fátiha como si rezaras con ella ante Allah, o como si la recitaras delante de tu maestro.' },
    pt: { t: 'Pratique por conta própria', d: 'Depois do vídeo e da escuta, recite Al-Fátiha como se rezasse com ela diante de Allah, ou como se a recitasse ao seu professor.' },
    fr: { t: 'Entraînez-vous seul', d: 'Après la vidéo et l’écoute, récitez Al-Fâtiha comme si vous priiez avec elle devant Allah, ou comme si vous la récitiez devant votre cheikh.' }
  },
  {
    ar: { t: 'أرسل تلاوتك', d: 'سيأتيك الرد بتقييم قراءتك بعد رسالتك، وقد يتأخر قليلًا بحسب كثرة الرسائل وقلتها.' },
    en: { t: 'Send your recitation', d: 'You will receive a reply assessing your recitation. It may take a little longer when there are many requests.' },
    es: { t: 'Envía tu recitación', d: 'Recibirás una respuesta con la evaluación de tu recitación. Puede tardar algo más cuando hay muchas solicitudes.' },
    pt: { t: 'Envie sua recitação', d: 'Você receberá uma resposta com a avaliação da sua recitação depois da sua mensagem; pode atrasar um pouco conforme o número de mensagens.' },
    fr: { t: 'Envoyez votre récitation', d: 'Vous recevrez une réponse évaluant votre récitation après votre message ; elle peut tarder un peu selon le nombre de messages.' }
  }
];

/* =====================================================================
   نصوص الواجهة بالثلاث لغات — عدّل أي نص هنا
   ===================================================================== */
const I18N = {
  'brand.name':   { ar: 'تصحيح الفاتحة', en: 'Al-Fatihah Correction', es: 'Corrección de Al-Fátiha' },
  'brand.tag':    { ar: 'تعليم - سماع - تصحيح', en: 'Teach - Listen - Correct', es: 'Enseñar - Escuchar - Corregir' },
  'lang.label':   { ar: 'اللغة', en: 'Language', es: 'Idioma' },
  'langBar.text': { ar: 'اختر لغتك', en: 'Choose your language', es: 'Elige tu idioma' },
  'langBar.close':{ ar: 'إغلاق', en: 'Close', es: 'Cerrar' },
  'nav.video':    { ar: 'الأخطاء الشائعة', en: 'Common mistakes', es: 'Errores comunes' },
  'nav.steps':    { ar: 'كيف تعمل', en: 'How it works', es: 'Cómo funciona' },
  'nav.send':     { ar: 'أرسل تلاوتك', en: 'Send recitation', es: 'Envía tu recitación' },

  'hero.banner':  { ar: 'مراجعة فردية لتلاوة سورة الفاتحة', en: 'One-to-one review of your Al-Fatihah', es: 'Revisión personal de tu recitación de Al-Fátiha' },
  'hero.h1':      { ar: 'أتقن قراءة أعظم سورة وركن الصلاة: <em>الفاتحة</em>', en: 'Master the recitation of the greatest surah and a pillar of the prayer: <em>Al-Fatihah</em>', es: 'Domina la recitación de la mayor sura y un pilar de la oración: <em>Al-Fátiha</em>' },
  'hero.listen':  { ar: 'استماع', en: 'Listen', es: 'Escucha' },
  'hero.s1': { ar: '<b class="sn">١-</b>شاهد الأخطاء الشائعة', en: '<b class="sn">1-</b> Watch the common mistakes', es: '<b class="sn">1-</b> Mira los errores comunes' },
  'hero.s2': { ar: '<b class="sn">٢-</b>استمع للتلاوة الصحيحة', en: '<b class="sn">2-</b> Listen to the correct recitation', es: '<b class="sn">2-</b> Escucha la recitación correcta' },
  'hero.s3': { ar: '<b class="sn">٣-</b>تدرب مع نفسك قليلًا', en: '<b class="sn">3-</b> Practise a little on your own', es: '<b class="sn">3-</b> Practica un poco por tu cuenta' },
  'hero.s4': { ar: '<b class="sn">٤-</b>أرسل تلاوتك على الواتساب لتصويبها', en: '<b class="sn">4-</b> Send your recitation on WhatsApp for correction', es: '<b class="sn">4-</b> Envía tu recitación por WhatsApp para corregirla' },
  'hero.lead':    {
    ar: 'تسمع الأخطاء الشائعة، وتراجع قراءتك، وترسل تلاوتك على واتساب ليصححها معلم.',
    en: 'Hear the common mistakes, review your recitation, then send it on WhatsApp for a teacher to correct.',
    es: 'Escucha los errores comunes, repasa tu recitación y envíala por WhatsApp para que un maestro la corrija.'
  },
  'hero.cta1':    { ar: 'أشهر الأخطاء (الشرح الإجمالي)', en: 'Most common mistakes (full explanation)', es: 'Errores más comunes (explicación completa)' },
  'hero.ctaShort':{ ar: 'أشهر الأخطاء (الشرح المختصر)', en: 'Most common mistakes (brief explanation)', es: 'Errores más comunes (explicación breve)' },
  'hero.cta2v':   { ar: 'أشهر الأخطاء ٢ (الشرح الإجمالي)', en: 'Most common mistakes 2 (full explanation)', es: 'Errores más comunes 2 (explicación completa)' },
  'video.cap1':   { ar: 'أشهر الأخطاء ١ — الشرح الإجمالي', en: 'Most common mistakes 1 — full explanation', es: 'Errores más comunes 1 — explicación completa' },
  'video.cap2':   { ar: 'أشهر الأخطاء ٢ — الشرح الإجمالي', en: 'Most common mistakes 2 — full explanation', es: 'Errores más comunes 2 — explicación completa' },
  'video.missing':{ ar: 'الفيديو التاني لسه مش متسجل في اللوحة.', en: 'The second video is not set in the dashboard yet.', es: 'El segundo vídeo aún no está puesto en el panel.' },
  'card.frag':    { ar: 'الخطأ — مفكّك', en: 'The mistake — word by word', es: 'El error — palabra por palabra' },
  'card.fragCap': { ar: 'الكلمات مقطّعة ومكرّرة كما وردت في التسجيل.', en: 'Words broken up and repeated as they came in the recording.', es: 'Palabras cortadas y repetidas tal como suenan en la grabación.' },
  'card.full':    { ar: 'الخطأ — الآية كاملة', en: 'The mistake — the whole verse', es: 'El error — la aleya completa' },
  'card.fullCap': { ar: 'التسجيل الكامل بالخطأ — قارنه بالصواب تحته.', en: 'The whole verse with the mistake — compare it with the correct one below.', es: 'La aleya completa con el error: compárala con la correcta de abajo.' },
  'card.right':   { ar: 'الصواب', en: 'The correct recitation', es: 'La recitación correcta' },
  'ma.playAll':   { ar: 'شغّل الكل', en: 'Play all', es: 'Reproducir todo' },
  'ma.listen':    { ar: 'اسمع', en: 'Listen', es: 'Escuchar' },
  'wa.copy':      { ar: 'نسخ', en: 'Copy', es: 'Copiar' },
  'wa.open':      { ar: 'افتح مجموعة واتساب', en: 'Open the WhatsApp group', es: 'Abrir el grupo de WhatsApp' },
  'audio.error':  { ar: 'التسجيل مش متاح دلوقتي.', en: 'That recording is not available right now.', es: 'Esa grabación no está disponible ahora.' },
  'ma.h3':        { ar: 'أبرز الأخطاء', en: 'The most common mistakes', es: 'Los errores más comunes' },
  'ma.lead':      { ar: 'لكل آية تسجيلان: الأول بالخطأ الشائع، والثاني بالقراءة الصحيحة. اضغط «الخطأ» لتسمع التلاوة الخاطئة، و«الصواب» لتسمع القراءة الصحيحة.', en: 'Each verse has two recordings: the first with the common mistake, the second with the correct reading. Tap “The mistake” to hear the wrong recitation, and “The correct” to hear it read properly.', es: 'Cada aleya tiene dos grabaciones: la primera con el error común y la segunda con la lectura correcta. Pulsa «El error» para oír la recitación errónea y «Lo correcto» para oírla bien leída.' },
  'ma.bad':       { ar: 'الخطأ', en: 'The mistake', es: 'El error' },
  'ma.good':      { ar: 'الصواب', en: 'The correct', es: 'Lo correcto' },
  'hero.cta2':    { ar: 'أرسل تلاوتك الآن', en: 'Send your recitation', es: 'Envía tu recitación' },
  'hero.note':    { ar: 'لا تسجيل ولا تطبيق: كل شيء على واتساب.', en: 'No sign-up, no app: everything happens on WhatsApp.', es: 'Sin registro ni aplicación: todo ocurre en WhatsApp.' },
  'hero.arch.lbl':{ ar: 'سورة الفاتحة · سبع آيات', en: 'Al-Fatihah · seven verses', es: 'Al-Fátiha · siete aleyas' },

  'surah.banner': { ar: 'السورة التي نُصحِّحها', en: 'The surah we correct', es: 'La sura que corregimos' },
  'surah.h2':     { ar: 'سورة الفاتحة كاملة', en: 'Surah Al-Fatihah, in full', es: 'La sura Al-Fátiha completa' },
  'surah.lead':   {
    ar: 'سبع آيات بالرسم العثماني، كل آية معها نقلها اللاتيني وترجمتها. اقرأها آية آية، أو اعرضها متصلة كما تقرأها.',
    en: 'Seven verses in the Uthmani script, each with a Latin transliteration and a published translation. Read them verse by verse, or as one connected passage.',
    es: 'Siete aleyas en escritura otmani, cada una con su transliteración latina y una traducción publicada. Léelas aleya por aleya o como un texto continuo.'
  },
  'surah.mode.ayah': { ar: 'آية آية', en: 'Verse by verse', es: 'Aleya por aleya' },
  'surah.mode.full': { ar: 'السورة كاملة', en: 'Whole surah', es: 'Sura completa' },
  'surah.mode.mushaf': { ar: 'المصحف المجود', en: 'Tajweed mushaf', es: 'Mushaf tajweed' },
  'tj.key': { ar: 'مفتاح الألوان', en: 'Colour key', es: 'Clave de colores' },
  'tj.note': { ar: 'الألوان على الحروف نفسها حسب حكم التجويد، واسم الحكم مكتوب فوق كل آية.', en: 'Colours sit on the letters themselves by tajweed rule; each rule is named above its verse.', es: 'Los colores van sobre las letras según la regla de taywid, y cada regla se nombra encima de su aleya.' },
  'surah.trLabel':   { ar: 'النقل اللاتيني', en: 'Transliteration', es: 'Transliteración' },
  'surah.meanLabel': { ar: 'الترجمة', en: 'Translation', es: 'Traducción' },
  'surah.srcName.en': { ar: 'نور الدولية', en: 'Noor International Center', es: 'Noor International Center' },
  'surah.srcName.es': { ar: 'نور الدولية', en: 'Noor International Center', es: 'Noor International Center' },

  'video.banner': { ar: 'قبل أن ترسل شاهد:', en: 'Before you send, watch:', es: 'Antes de enviar, mira:' },
  'video.h2':     { ar: 'أشهر الأخطاء الشائعة عند قراءة سورة الفاتحة', en: 'The most common mistakes in reciting Surat Al-Fatihah', es: 'Los errores más comunes al recitar la sura Al-Fátiha' },
  'video.lead':   {
    ar: 'شاهد الفيديو أولًا: يتناول الأخطاء التي تتكرر في قراءة الفاتحة، وكثير منها لا يسمعه صاحبه في نفسه.',
    en: 'Watch the video first: it goes through the mistakes that keep coming up in Al-Fatihah, many of which you cannot hear in your own voice.',
    es: 'Mira primero el vídeo: recorre los errores que se repiten al recitar Al-Fátiha, muchos de los cuales no se oyen en la propia voz.'
  },
  'video.cap':    { ar: 'أشهر الأخطاء الشائعة عند قراءة سورة الفاتحة', en: 'The most common mistakes in reciting Surat Al-Fatihah', es: 'Los errores más comunes al recitar la sura Al-Fátiha' },
  'video.play':   { ar: 'شاهد الفيديو', en: 'Play the video', es: 'Ver el vídeo' },
  'video.alert':  {
    ar: 'لا ترسل تلاوتك قبل مشاهدة الفيديو: نصف التصحيح أن تعرف الخطأ قبل أن تقع فيه.',
    en: 'Do not send your recitation before watching the video: half the correction is knowing the mistake before you make it.',
    es: 'No envíes tu recitación antes de ver el vídeo: la mitad de la corrección está en conocer el error antes de cometerlo.'
  },
  'mistakes.h3':   { ar: 'أبرز الأخطاء', en: 'What most often goes wrong', es: 'Los errores más frecuentes' },
  'mistakes.lead': {
    ar: 'عشر نقاط تسمعها كثيرًا في قراءة الفاتحة. راجعها قبل التسجيل، وستأتي ملاحظات المصحِّح على ما بقي.',
    en: 'Ten points that come up again and again in Al-Fatihah. Review them before you record; the reviewer will point out whatever remains.',
    es: 'Diez puntos que se repiten una y otra vez en Al-Fátiha. Repásalos antes de grabar; quien revisa te señalará lo que quede.'
  },
  'mistakes.bad':  { ar: 'خطأ', en: 'wrong', es: 'incorrecto' },
  'mistakes.good': { ar: 'صواب', en: 'right', es: 'correcto' },

  'steps.banner': { ar: 'كيف تعمل الفكرة؟', en: 'How it works', es: 'Cómo funciona' },
  'steps.h2':     { ar: 'أربع خطوات فقط', en: 'Just four steps', es: 'Solo cuatro pasos' },
  'steps.lead':   {
    ar: 'من الفيديو إلى الرد على تلاوتك، كل شيء على واتساب وفي وقتك.',
    en: 'From the video to the reply on your recitation, everything runs on WhatsApp and at your own pace.',
    es: 'Desde el vídeo hasta la respuesta a tu recitación, todo ocurre en WhatsApp y a tu ritmo.'
  },
  'steps.timeTag': { ar: 'الرد خلال', en: 'Reply within', es: 'Respuesta en' },
  'rule.1': { ar: 'أرسل تلاوة واحدة فقط ثم انتظر الرد من الشيخ.', en: 'Send one recitation only, then wait for the sheikh’s reply.', es: 'Envía una sola recitación y espera la respuesta del sheij.' },
  'rule.2': { ar: 'اقرأ الفاتحة كاملة من أولها إلى آخرها، بترتيلٍ وتأنٍّ لا بعجلةٍ وسرعة.', en: 'Recite Al-Fatihah in full, from the first verse to the last, unhurried and calm, not fast.', es: 'Recita Al-Fátiha completa, de la primera a la última aleya, con calma y sin prisas.' },
  'rule.3': { ar: 'إن تأخر الرد عن المدة المذكورة، أرسل تذكيرًا لطيفًا في المحادثة نفسها.', en: 'If the reply is later than the stated time, send a kind reminder in the same conversation.', es: 'Si la respuesta tarda más de lo indicado, envía un recordatorio amable en la misma conversación.' },

  'wa.banner': { ar: 'أرسل تلاوتك', en: 'Send your recitation', es: 'Envía tu recitación' },
  'wa.h2':     { ar: 'مساران: للرجال وللنساء', en: 'Two channels: men and women', es: 'Dos vías: hombres y mujeres' },
  'wa.lead':   {
    ar: 'اختر المسار المناسب لك، وتُفتح المحادثة برسالة جاهزة. أرسل بعدها تسجيلك الصوتي مباشرة.',
    en: 'Choose the channel that fits you; the chat opens with a ready message. Then send your voice recording right there.',
    es: 'Elige la vía que te corresponda; el chat se abre con un mensaje listo. Luego envía allí tu grabación de voz.'
  },
  'wa.men.title':   { ar: 'مجموعة الواتساب - رجال', en: 'WhatsApp group — men', es: 'Grupo de WhatsApp — hombres' },
  'wa.men.desc':    { ar: 'مجموعة واتساب مخصّصة لاستقبال تلاوات الرجال وتصحيحها.', en: 'A WhatsApp group for receiving and correcting men’s recitations.', es: 'Un grupo de WhatsApp para recibir y corregir las recitaciones de hombres.' },
  'wa.women.title': { ar: 'مجموعة الواتساب - نساء', en: 'WhatsApp group — women', es: 'Grupo de WhatsApp — mujeres' },
  'wa.women.desc':  { ar: 'مجموعة واتساب مخصّصة لاستقبال تلاوات النساء وتصحيحها.', en: 'A WhatsApp group for receiving and correcting women’s recitations.', es: 'Un grupo de WhatsApp para recibir y corregir las recitaciones de mujeres.' },
  'wa.send':      { ar: 'اضغط هنا للتواصل على واتساب', en: 'Tap to contact us on WhatsApp', es: 'Pulsa para contactar por WhatsApp' },
  'tg.h3':        { ar: 'قنوات تليجرام', en: 'Telegram channels', es: 'Canales de Telegram' },
  'tg.men':       { ar: 'مجموعة التليجرام - رجال', en: 'Telegram group — men', es: 'Grupo de Telegram — hombres' },
  'tg.women':     { ar: 'مجموعة التليجرام - نساء', en: 'Telegram group — women', es: 'Grupo de Telegram — mujeres' },
  'tg.channel':   { ar: 'قناة التليجرام - رجال نساء', en: 'Telegram channel — men and women', es: 'Canal de Telegram — hombres y mujeres' },
  'tg.open':      { ar: 'افتح', en: 'Open', es: 'Abrir' },


  'final.h2':  { ar: 'الفاتحة تستحق', en: 'Al-Fatihah deserves it', es: 'Al-Fátiha lo merece' },
  'final.p':   { ar: 'تكرر الفاتحة في الصلاة الفريضة كل يوم <b class="hl">١٧ مرة⁠،</b> ومن يحافظ على السنن الرواتب والوتر والضحى فربما يكررها <b class="hl">٣٠ إلى ٤٠ مرة</b> كل يوم⁠، صححها فالفاتحة تستحق.', en: 'Al-Fatihah is repeated in the obligatory prayer <b class="hl">17 times</b> every day, and whoever keeps the regular sunnah prayers, the witr and the duha may repeat it <b class="hl">30 to 40 times</b> a day. Correct it, because Al-Fatihah deserves it.', es: 'Al-Fátiha se repite en la oración obligatoria <b class="hl">17 veces</b> cada día, y quien mantiene las oraciones sunna regulares, el witr y el duha puede repetirla de <b class="hl">30 a 40 veces</b> al día. Corrígela, porque Al-Fátiha lo merece.' },

  'rep.ayah':   { ar: 'تكرار الآية', en: 'Repeat each ayah', es: 'Repetir cada aleya' },
  'rep.speed':  { ar: 'السرعة', en: 'Speed', es: 'Velocidad' },
  'rep.rounds': { ar: 'الدورات (تكرار السورة)', en: 'Rounds (repeat the surah)', es: 'Vueltas (repetir la sura)' },
  'title': { ar: 'تصحيح الفاتحة — تلاوة ومراجعة وتصحيح سورة الفاتحة', en: 'Al-Fatihah Correction — recite, review, correct', es: 'Corrección de Al-Fátiha — recita, revisa, corrige' },
  'meta':  {
    ar: 'تسمع الأخطاء الشائعة في سورة الفاتحة، تراجع قراءتك، ثم ترسل تلاوتك على واتساب ليصححها معلم. مسار للرجال ومسار للنساء.',
    en: 'Hear the common mistakes in Surah Al-Fatihah, review your recitation, then send it on WhatsApp for a teacher to correct. Separate channels for men and women.',
    es: 'Escucha los errores comunes en la sura Al-Fátiha, repasa tu recitación y envíala por WhatsApp para que un maestro la corrija. Vías separadas para hombres y mujeres.'
  }
};

/* دمج اللغات الإضافية (البرتغالية والفرنسية) */
if (window.I18N_EXTRA) Object.keys(window.I18N_EXTRA).forEach(k => { I18N[k] = Object.assign(I18N[k] || {}, window.I18N_EXTRA[k]); });
if (window.AYAH_EXTRA) AYAHS.forEach(a => Object.assign(a, window.AYAH_EXTRA[a.n] || {}));
if (window.TR_EXTRA) window.TR_EXTRA_KEYS = Object.keys(window.TR_EXTRA);
if (window.MISTAKES_EXTRA) Object.keys(window.MISTAKES_EXTRA).forEach(i => { const m = MISTAKES[+i]; if (m) Object.assign(m, window.MISTAKES_EXTRA[i]); });
if (window.STEPS_EXTRA) Object.keys(window.STEPS_EXTRA).forEach(i => { const st = STEPS[+i]; if (st) Object.assign(st, window.STEPS_EXTRA[i]); });

/* ---------- دوس على الكلمة: تلوين + نطق الكلمة لوحدها ---------- */
let wordAudio = null;
let pickTimer = null;

/* data-g يبدأ من صفر، وملفات الكلمات مرقّمة من ١. ASSET_V يمنع كاش قديم على الموبايل */
const ASSET_V = '33f55775e4';
function wordFile(g) { return 'assets/audio/w' + (Number(g) + 1) + '.mp3?v=' + ASSET_V; }

function playWordAudio(g) {
  const src = wordFile(g);
  /* عنصر جديد لكل دوسة: تغيير src على عنصر واحد كان بيشغّل الملف القديم
     أو يترفض play() بصمت (Chrome بيسكت خالص). */
  if (wordAudio) {
    try { wordAudio.pause(); } catch (e) {}
    try { wordAudio.removeAttribute('src'); wordAudio.load(); } catch (e) {}
    if (wordAudio.parentNode) wordAudio.parentNode.removeChild(wordAudio);
  }
  const a = new Audio(src);
  a.preload = 'auto';
  a.id = 'wordAudio';
  a.style.display = 'none';
  wordAudio = a;
  document.body.appendChild(a);
  window.__WORD_STATE = { g: String(g), src, played: null, err: null };
  const pr = a.play();
  if (pr && pr.then) pr.then(() => { window.__WORD_STATE.played = true; },
                             err => { window.__WORD_STATE.played = false; window.__WORD_STATE.err = String((err && err.name) || err); });
}

function pickWord(g) {
  if (g === undefined || g === null || g === '') return;
  if (window.FATIHA_AUDIO) window.FATIHA_AUDIO.stop();
  const ab = $('#ayahs'); if (ab) ab.classList.remove('focus');
  $$('.w.pick, .tw.pick').forEach(el => el.classList.remove('pick'));
  $$('.w.on, .tw.on').forEach(el => el.classList.remove('on'));
  $$('#ayahs .w[data-g="' + g + '"], #mushafBody .w[data-g="' + g + '"], #ayahs .tw[data-g="' + g + '"]')
    .forEach(el => el.classList.add('pick'));
  playWordAudio(g);
  clearTimeout(pickTimer);
  pickTimer = setTimeout(() => $$('.pick').forEach(el => el.classList.remove('pick')), 2600);
}

function bindWordTaps() {
  const zone = document.body;
  if (zone.dataset.wtap) return;
  zone.dataset.wtap = '1';
  zone.addEventListener('click', e => {
    const el = e.target.closest('.w[data-g], .tw[data-g]');
    if (!el) return;
    if (!el.closest('#ayahs') && !el.closest('#mushafBody')) return;
    pickWord(el.dataset.g);
  });
  zone.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest('.w[data-g], .tw[data-g]');
    if (!el) return;
    e.preventDefault();
    pickWord(el.dataset.g);
  });
}

/* =====================================================================
   من هنا يبدأ تشغيل الموقع — لا حاجة لتعديل ما بعده
   ===================================================================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t  = (key, lang) => {
  const e = I18N[key];
  if (!e) return '';
  return e[lang] || e.en || e.ar || '';
};
/* النقل اللاتيني حسب لغة الواجهة: لكل لغة مدرستها */
function trOf(a) {
  const ex = window.TR_EXTRA && window.TR_EXTRA[LANG];
  if (ex && ex[a.n]) return ex[a.n];
  return a.tr || '';
}

let LANG = CONFIG.DEFAULT_LANG;
let VIDEOS = { v1: { id: CONFIG.VIDEO_ID }, v2: { id: '' } };

/* ---------- الأيقونات ---------- */
const ICON = {
  play: '<path d="M6 4.5v15l13-7.5z"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4-2.5z"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.5 2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0012.5 3H6.5A2.5 2.5 0 004 5.5v6A2.5 2.5 0 006.5 14"/>',
  male: '<circle cx="10.5" cy="13.5" r="6"/><path d="M15 9l5-5M15 4h5v5"/>',
  female: '<circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V21M9 18h6"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 18.5A2.5 2.5 0 016.5 16H20"/>',
  'book-open': '<path d="M12 6.5C10 4.8 7.5 4 4 4v14c3.5 0 6 .8 8 2.5 2-1.7 4.5-2.5 8-2.5V4c-3.5 0-6 .8-8 2.5z"/><path d="M12 6.5v14"/>',
  headphone: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="2.5" y="14" width="4.5" height="6" rx="2"/><rect x="17" y="14" width="4.5" height="6" rx="2"/>',
  link: '<path d="M10 13.5a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1.2 1.2"/><path d="M14 10.5a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1.2-1.2"/>',
  alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/>',
  whatsapp: '<path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.35-1.4a9.8 9.8 0 004.69 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2zm5.76 14.06c-.24.68-1.4 1.3-1.94 1.36-.5.05-.96.07-1.5-.1a13.6 13.6 0 01-4.2-2.72 11.3 11.3 0 01-2.3-3.4c-.24-.6-.3-1.16-.16-1.7.13-.5.6-1.1.86-1.32.24-.22.5-.26.68-.26l.5.01c.16 0 .38-.06.58.44l.8 1.94c.07.16.11.34.02.53-.1.2-.44.62-.62.83-.1.12-.24.24-.1.5.14.26.6 1 1.28 1.6.86.8 1.6 1.06 1.84 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12l1.9.9c.24.12.4.18.46.28.06.1.06.6-.18 1.28z"/>'
};
const svg = (name, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || ICON.link}</svg>`;

/* ---------- تبديل اللغة ---------- */
function setLang(lang, save = true) {
  LANG = ['ar', 'en', 'es', 'pt', 'fr', 'sw'].includes(lang) ? lang : 'ar';
  const rtl = LANG === 'ar';
  document.documentElement.lang = LANG;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  document.title = t('title', LANG);
  const md = $('meta[name="description"]');
  if (md) md.setAttribute('content', t('meta', LANG));

  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n, LANG); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml, LANG); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria, LANG)); });
  $$('#langMenu button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.lang === LANG)));
  const nowLbl = $('#langNow');
  if (nowLbl) nowLbl.textContent = ({ ar: 'العربية', en: 'English', es: 'Español', pt: 'Português', fr: 'Français', sw: 'Kiswahili' })[LANG] || 'العربية';

  renderAyahs(); renderFull(); renderMistakesAudio(); renderSteps(); updateWa(); updateTelegram(); bindWordTaps(); loadActiveNumbers();
  renderLegend();
  const mw = $('#mushafWrap');
  if (mw && !mw.hidden) renderMushaf();
  if (save) setSave({ lang: LANG });
}

/* ---------- أرقام عربية-هندية في العربية ---------- */
function toAr(n) {
  return LANG === 'ar' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
}

/* ---------- الآيات ---------- */
const TOKMAP = {};

function planFor(nAr, words) {
  const k = words.findIndex(w => /^wa$/i.test(w.replace(/[’'`]/g, '')));
  if (words.length === nAr + 1 && k > 0) {
    return words.map((w, i) => {
      if (i < k) return { g: i, f0: 0, f1: 1 };
      if (i === k) return { g: k, f0: 0, f1: 0.3 };
      if (i === k + 1) return { g: k, f0: 0.3, f1: 1 };
      return { g: i - 1, f0: 0, f1: 1 };
    });
  }
  return words.map((_, i) => ({ g: i, f0: 0, f1: 1 }));
}

/* التفخيم: حروف الاستعلاء (خ ص ض غ ط ق ظ) تتلوّن أزرق لما تكون مفتوحة أو مضمومة أو ساكنة، ومش لما تكون مكسورة. */
const ISTILA = ['\u062E', '\u0635', '\u0636', '\u063A', '\u0637', '\u0642', '\u0638'];
const TJ_MARK = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const V_FATHA = '\u064E', V_DAMMA = '\u064F', V_KASRA = '\u0650', V_SUKUN = '\u0652';
function tafkheemWord(html) {
  const toks = html.split(/(<[^>]+>)/).filter(Boolean);
  const flat = [];
  for (const t of toks) {
    if (t[0] === '<') flat.push({ tag: true, v: t });
    else for (const ch of t) flat.push({ tag: false, v: ch });
  }
  let depth = 0;
  const wrapIdx = new Set();
  for (let i = 0; i < flat.length; i++) {
    const f = flat[i];
    if (f.tag) {
      if (/^<tajweed/i.test(f.v)) depth++;
      else if (/^<\/tajweed/i.test(f.v)) depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth > 0) continue;
    if (ISTILA.indexOf(f.v) < 0) continue;
    let vowel = '';
    for (let j = i + 1; j < flat.length; j++) {
      if (flat[j].tag) continue;
      const m = flat[j].v;
      if (m === V_FATHA || m === V_DAMMA || m === V_KASRA || m === V_SUKUN) { vowel = m; break; }
      if (!TJ_MARK.test(m)) break;
    }
    if (vowel !== V_KASRA) {
      wrapIdx.add(i);
      for (let j = i + 1; j < flat.length; j++) {
        if (flat[j].tag || !TJ_MARK.test(flat[j].v)) break;
        wrapIdx.add(j);
      }
    }
  }
  let out = '', open = false;
  for (let i = 0; i < flat.length; i++) {
    if (flat[i].tag) {
      if (open) { out += '</tajweed>'; open = false; }
      out += flat[i].v; continue;
    }
    const w = wrapIdx.has(i);
    if (w && !open) { out += '<tajweed class=tafkheem>'; open = true; }
    if (!w && open) { out += '</tajweed>'; open = false; }
    out += flat[i].v;
  }
  if (open) out += '</tajweed>';
  return { html: out, touched: wrapIdx.size > 0 };
}

function renderAyahs() {
  const box = $('#ayahs');
  if (!box) return;
  let g = 0, ti = 0;
  box.innerHTML = AYAHS.map(a => {
    const tj = (window.TAJWEED && window.TAJWEED[a.n]) ? window.TAJWEED[a.n] : null;
    const arWords = tj ? tj.w : a.ar.trim().split(/\s+/);
    const trWords = trOf(a).trim().split(/\s+/);
    const start = g;
    const plan = planFor(arWords.length, trWords);
    TOKMAP[a.n] = plan.map((u, k) => ({ g: u.g, f0: u.f0, f1: u.f1, ti: ti + k }));
    let tfk = false;
    const arHtml = arWords.map((w, k) => {
      const r = tafkheemWord(w);
      if (r.touched) tfk = true;
      return `<span class="w" data-g="${start + k}" role="button" tabindex="0">${r.html}</span>`;
    }).join(' ');
    const trHtml = trWords.map((w, k) => `<span class="tw" data-t="${ti + k}" data-g="${start + plan[k].g}" role="button" tabindex="0">${w}</span>`).join(' ');
    ti += trWords.length;
    g += arWords.length;
    const rlist = ((tj && tj.r) || []).slice();
    if (tfk && rlist.indexOf('tafkheem') < 0) rlist.push('tafkheem');
    const chips = rlist.length
      ? `<div class="tj-rules">${rlist.map(c => `<span class="tj-chip ${c}">${(window.TJ_LABELS[c] || {})[LANG] || c}</span>`).join('')}</div>`
      : '';
    const mean = LANG === 'ar' ? ''
      : `<p class="mean">${a[LANG]}<span class="src">${t('surah.srcName.' + LANG, LANG)}</span></p>`;
    const arP = `<p class="q ar">${arHtml}</p>`;
    const trP = `<p class="tr">${trHtml}</p>`;
    return `<article class="ayah" data-n="${a.n}" data-g0="${start}">
      <span class="num">${toAr(a.n)}</span>
      ${chips}
      ${LANG === 'ar' ? arP + trP : trP + arP}
      ${mean}
    </article>`;
  }).join('');
}

/* التظليل: الكلمة العربية كاملة، والجزء اللاتيني المطابق لها بالتوقيت */
window.SYNC = {
  set(verse, k, frac) {
    const card = $('#ayahs .ayah[data-n="' + verse + '"]');
    const g0 = card ? Number(card.dataset.g0) : -1;
    const g = g0 >= 0 ? g0 + k : -1;
    $$('#ayahs .w, #mushafBody .w').forEach(el => el.classList.toggle('on', Number(el.dataset.g) === g));
    let hit = -1;
    const plan = TOKMAP[verse];
    if (plan) for (const u of plan) if (u.g === k && frac >= u.f0 && frac < u.f1) { hit = u.ti; break; }
    $$('#ayahs .tw').forEach(el => el.classList.toggle('on', Number(el.dataset.t) === hit));
  },
  clear() {
    $$('.w.on, .tw.on').forEach(el => el.classList.remove('on'));
  }
};

const TJ_ORDER = ['madda_normal', 'madda_permissible', 'madda_necessary', 'madda_obligatory', 'ghunnah', 'qalqalah', 'tafkheem', 'ikhfa', 'ikhfa_shafawi', 'idgham_ghunnah', 'idgham_wo_ghunnah', 'idgham_shafawi', 'iqlab', 'ham_wasl', 'laam_shamsiyah', 'silent'];

function tjLabel(c) {
  const L = (window.TJ_LABELS || {})[c] || {};
  return L[LANG] || L.ar || c;
}

function renderLegend() {
  const box = $('#tjSwatches');
  if (!box || !window.TAJWEED) return;
  const seen = new Set();
  Object.values(window.TAJWEED).forEach(a => (a.r || []).forEach(c => seen.add(c)));
  /* التفخيم بيتحسب وقت العرض، فبنضيفه للمفتاح لو فيه أي حرف استعلاء في السورة */
  Object.values(window.TAJWEED).forEach(a => (a.w || []).forEach(w => { if (tafkheemWord(w).touched) seen.add('tafkheem'); }));
  const list = TJ_ORDER.filter(c => seen.has(c)).concat([...seen].filter(c => TJ_ORDER.indexOf(c) < 0));
  box.innerHTML = list.map(c => `<span class="sw-item"><i class="sw ${c}"></i>${tjLabel(c)}</span>`).join('');
}

function renderMushaf() {
  const body = $('#mushafBody');
  if (!body) return;
  let g = 0;
  body.innerHTML = AYAHS.map(a => {
    const tj = (window.TAJWEED && window.TAJWEED[a.n]) ? window.TAJWEED[a.n] : null;
    const words = tj ? tj.w : a.ar.trim().split(/\s+/);
    const start = g;
    const html = words.map((w, k) => `<span class="w" data-g="${start + k}" role="button" tabindex="0">${tafkheemWord(w).html}</span>`).join(' ');
    g += words.length;
    return `<span class="mverse">${html}<span class="mnum">${toAr(a.n)}</span></span>`;
  }).join(' ');
}

function renderFull() {
  const body = $('#fullBody');
  if (!body) return;
  let g = 0;
  body.innerHTML = AYAHS.map(a => {
    const tj = (window.TAJWEED && window.TAJWEED[a.n]) ? window.TAJWEED[a.n] : null;
    const arWords = tj ? tj.w : a.ar.trim().split(/\s+/);
    const start = g;
    const html = arWords.map((w, k) => `<span class="q w" data-g="${start + k}">${tafkheemWord(w).html}</span>`).join(' ');
    g += arWords.length;
    return html + `<span class="mark">${toAr(a.n)}</span>`;
  }).join(' ');
  $('#fullTr').textContent = AYAHS.map(a => trOf(a)).join(' · ');
  const meanBox = $('#fullMean');
  if (LANG === 'ar') { meanBox.hidden = true; }
  else {
    meanBox.hidden = false;
    meanBox.innerHTML = `<h4>${t('surah.meanLabel', LANG)}</h4><p>${AYAHS.map(a => a[LANG]).join(' ')}</p>`;
  }
}

/* ---------- الأخطاء ---------- */
function renderMistakes() {
  const box = $('#mistakes');
  if (!box) return;
  box.innerHTML = MISTAKES.map((m, i) => {
    const ex = (m.bad && m.good)
      ? `<div class="ex">
           <span class="tile bad">${m.bad}</span>
           <span class="vs">${t('mistakes.bad', LANG)} ← ${t('mistakes.good', LANG)}</span>
           <span class="tile">${m.good}</span>
         </div>` : '';
    return `<article class="mistake">
      <div class="h"><span class="b">${toAr(i + 1)}</span><h3>${m[LANG].t}</h3></div>
      <p>${m[LANG].d}</p>
      ${ex}
    </article>`;
  }).join('');
}

/* ---------- الخطوات ---------- */
function renderSteps() {
  const box = $('#stepsList');
  if (!box) return;
  box.innerHTML = STEPS.map((s, i) => {
    const last = i === STEPS.length - 1;
    const tag = last ? `<span class="tag">${svg('clock')}${t('steps.timeTag', LANG)} ${CONFIG.REPLY_TIME[LANG]}</span>` : '';
    return `<article class="lvl${last ? ' finish' : ''}">
      <span class="badge">${toAr(i + 1)}</span>
      <h3>${s[LANG].t}</h3>
      <p>${s[LANG].d}</p>${tag}
    </article>`;
  }).join('');
}

/* ---------- روابط واتساب ---------- */
function waLink(route) {
  const c = CONFIG.WHATSAPP[route];
  return 'https://wa.me/' + c.number + '?text=' + encodeURIComponent(c.message[LANG]);
}
let ACTIVE_NUMBERS = null;   // الأرقام والروابط والرسائل القادمة من اللوحة (KV عبر Pages Function)
function waHref(route) {
  const info = ACTIVE_NUMBERS && ACTIVE_NUMBERS[route];
  if (info && info.link) return info.link;
  const phone = info && info.phone;
  const msg = (info && info.message) || CONFIG.WHATSAPP[route].message[LANG];
  if (!phone) return waLink(route);
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg);
}
function groupLink(route) {
  const g = ACTIVE_NUMBERS && ACTIVE_NUMBERS.groups;
  return g && g[route] ? String(g[route]) : '';
}
function updateWa() {
  ['men', 'women'].forEach(route => {
    const a = $('#wa-' + route);
    const gl = groupLink(route);
    const row = $('#glink-' + route);
    if (row) {
      row.hidden = !gl;
      const sp = row.querySelector('.gl');
      if (sp) sp.textContent = gl.replace(/^https?:\/\//, '');
    }
    const ttl = $('#waTitle' + (route === 'men' ? 'Men' : 'Women'));
    if (ttl) {
      const g = (ACTIVE_NUMBERS && ACTIVE_NUMBERS.groups) || {};
      const custom = LANG === 'ar' ? String(g['l_' + route] || '') : '';
      ttl.textContent = custom || t('wa.' + route + '.title', LANG);
    }
    if (!a) return;
    a.href = gl || waHref(route);
    const lbl = a.querySelector('[data-i18n="wa.send"]');
    if (lbl) lbl.textContent = t(gl ? 'wa.open' : 'wa.send', LANG);
  });
}

/* ---------- بلوك تليجرام: كل مدخل بيظهر بس لما يكون فيه لينك ---------- */
function updateTelegram() {
  const block = $('#tgBlock');
  if (!block) return;
  const tg = (ACTIVE_NUMBERS && ACTIVE_NUMBERS.telegram) || {};
  let any = false;
  ['men', 'women', 'channel'].forEach(k => {
    const row = block.querySelector('.tg-row[data-tg="' + k + '"]');
    if (!row) return;
    const link = tg[k] || '';
    row.hidden = !link;
    if (!link) return;
    any = true;
    const gl = row.querySelector('.gl');
    if (gl) gl.textContent = link.replace(/^https?:\/\//, '');
    const open = row.querySelector('[data-tg-open]');
    if (open) open.href = link;
    const lab = row.querySelector('.tg-t');
    if (lab) {
      const custom = LANG === 'ar' ? String(tg['l_' + k] || '') : '';
      lab.textContent = custom || t('tg.' + k, LANG);
    }
  });
  const ttl = $('#tgTitle'), dsc = $('#tgDesc');
  if (ttl) { const v = LANG === 'ar' ? String(tg.title || '') : ''; ttl.textContent = v; ttl.hidden = !v; }
  if (dsc) { const v = LANG === 'ar' ? String(tg.desc || '') : ''; dsc.textContent = v; dsc.hidden = !v; }
  block.hidden = !any;
}

/* ---------- المساران يظهران في قسم «أرسل تلاوتك» فقط ---------- */
document.addEventListener('click', e => {
  const c = e.target.closest && e.target.closest('[data-copy]');
  if (c) {
    const key = c.dataset.copy || '';
    const gl = key.indexOf('tg_') === 0
      ? (((ACTIVE_NUMBERS && ACTIVE_NUMBERS.telegram) || {})[key.slice(3)] || '')
      : groupLink(key);
    if (!gl) return;
    if (navigator.clipboard) navigator.clipboard.writeText(gl).then(() => toast(t('wa.copied', LANG))).catch(() => {});
  }
});
function loadActiveNumbers() {
  if (!window.fetch) return;
  fetch('/api/active?lang=' + encodeURIComponent(LANG), { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(d => {
      if (!d) return;
      ACTIVE_NUMBERS = d;
      if (d.videos) VIDEOS = { v1: { id: d.videos.v1 && d.videos.v1.id }, v2: { id: d.videos.v2 && d.videos.v2.id } };
      else if (d.video && d.video.id) VIDEOS = { v1: { id: d.video.id }, v2: { id: '' } };
      updateWa(); updateTelegram();
    })
    .catch(() => {});
}

/* ---------- النسخ مع تنبيه ---------- */
let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}

/* ---------- التشغيل ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // الفيديو: صورة الغلاف أولًا (أسرع على الجوال)، ويُحمَّل مشغل يوتيوب
  // الخاص بالخصوصية youtube-nocookie عند الضغط على زر التشغيل.
  $$('.facade[data-video]').forEach(facade => {
    facade.addEventListener('click', () => {
      const slot = facade.dataset.video;
      const vid = (VIDEOS[slot] && VIDEOS[slot].id) || '';
      if (!vid) { toast(t('video.missing', LANG)); return; }
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + vid + '?rel=0&modestbranding=1&playsinline=1&autoplay=1';
      iframe.title = t(slot === 'v2' ? 'video.cap2' : 'video.cap1', LANG);
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      facade.replaceWith(iframe);
    });
  });

  const S = setLoad();
  const lbtn = $('#langBtn'), lmenu = $('#langMenu');
  if (lbtn && lmenu) {
    lbtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = lmenu.hidden;
      lmenu.hidden = !open;
      lbtn.setAttribute('aria-expanded', String(open));
    });
    lmenu.addEventListener('click', e => {
      const b = e.target.closest('button[data-lang]');
      if (!b) return;
      setLang(b.dataset.lang);
      lmenu.hidden = true;
      lbtn.setAttribute('aria-expanded', 'false');
      lbtn.focus();
    });
    document.addEventListener('click', e => {
      if (!lmenu.hidden && !e.target.closest('#langPick')) { lmenu.hidden = true; lbtn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !lmenu.hidden) { lmenu.hidden = true; lbtn.setAttribute('aria-expanded', 'false'); lbtn.focus(); }
    });
  }
  setLang(S.lang, false);
  /* شريط اختيار اللغة: مرة واحدة لكل جهاز */
  const bar = $('#langBar');
  if (bar) {
    let seen = null;
    try { seen = localStorage.getItem('fatiha.langBar'); } catch (e) {}
    if (!seen) bar.hidden = false;
    const closeBar = () => { bar.hidden = true; try { localStorage.setItem('fatiha.langBar', '1'); } catch (e) {} };
    bar.addEventListener('click', e => {
      const pick = e.target.closest('[data-pick]');
      if (pick) { setLang(pick.dataset.pick); closeBar(); return; }
      if (e.target.closest('#langBarX')) closeBar();
    });
  }
  if (S.mode !== 'ayah') { const mb = $$('#surahMode button').find(b => b.dataset.mode === S.mode); if (mb) mb.click(); }
  const lg0 = $('#tjLegend'); if (lg0) { lg0.open = S.legend; lg0.addEventListener('toggle', () => setSave({ legend: lg0.open })); }

  $$('#surahMode button').forEach(b => {
    b.addEventListener('click', () => {
      $$('#surahMode button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const m = b.dataset.mode;
      $('#ayahs').hidden = m !== 'ayah';
      $('#fullWrap').hidden = m !== 'full';
      const mw = $('#mushafWrap'); if (mw) mw.hidden = m !== 'mushaf';
      const lg = $('#tjLegend'); if (lg) lg.hidden = m === 'full';
      if (m === 'mushaf') renderMushaf();
      setSave({ mode: m });
    });
  });

  const chk = $('#confirmBox');
  if (chk) chk.addEventListener('change', () => chk.closest('.confirm').classList.toggle('on', chk.checked));
});
