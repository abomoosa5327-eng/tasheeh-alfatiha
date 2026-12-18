/* عامل الخدمة: أوفلاين حقيقي، وتحديث لا يكسر النسخة الشغالة.
   - الكاش باسم الإصدار: fatiha-<build>
   - التحديث: النسخة الجديدة بتفعّل فورًا (skipWaiting + clientsClaim)، والصفحة المفتوحة
     بتعمل reload لوحدها لما تتحوّل السيطرة عليها.
   - بنحتفظ بآخر نسختين في الكاش عشان أي صفحة قديمة مفتوحة تفضل شغالة. */
/* إصدار الكاش: بيتغيّر مع كل build (سكربت النشر بيستبدل القيمة دي) — والملف نفسه
   بيتسجّل بعنوان ثابت من غير ?v عشان المتصفح يقدر يكتشف أي نسخة جديدة لوحده. */
const V = 'c7e07b762b';
const CACHE = 'fatiha-' + V;
const HTML_KEY = './index.html';

/* النسخة الجديدة بتاخد مكان القديمة على طول (skipWaiting + clientsClaim)،
   وتحميل كاش الأوفلاين بيحصل بعد كده في الخلفية من الصفحة نفسها — عشان التحديث
   ميتعلّقش على تحميل الملفات. */
self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cur = await caches.open(CACHE);
    if (!(await cur.match('/__created'))) await cur.put('/__created', new Response(String(Date.now())));
    /* نسيب آخر نسختين بس: الحالية والسابقة اللي ممكن تكون صفحة مفتوحة بتستخدمها */
    const names = (await caches.keys()).filter(n => n.indexOf('fatiha-') === 0);
    const info = [];
    for (const n of names) {
      const c = await caches.open(n);
      const r = await c.match('/__created');
      info.push({ n, t: r ? Number(await r.text()) : 0 });
    }
    info.sort((a, b) => b.t - a.t);
    for (const x of info.slice(2)) await caches.delete(x.n);
    await self.clients.claim();
  })());
});

async function matchAny(req) {
  const cur = await caches.open(CACHE);
  const hit = await cur.match(req);
  if (hit) return hit;
  for (const n of await caches.keys()) {
    if (n === CACHE || n.indexOf('fatiha-') !== 0) continue;
    const h = await caches.open(n).then(c => c.match(req));
    if (h) return h;
  }
  return null;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const c = await caches.open(CACHE);
        c.put(HTML_KEY, fresh.clone());
        return fresh;
      } catch (e) {
        const c = await caches.open(CACHE);
        return (await c.match(HTML_KEY)) || (await matchAny(new Request(HTML_KEY))) || new Response('', { status: 503, statusText: 'offline' });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const hit = await matchAny(req);
    if (hit) return hit;
    try { return await fetch(req); } catch (e) { return new Response('', { status: 504 }); }
  })());
});

self.addEventListener('message', event => {
  const d = event.data || {};
  if (d.type === 'precache' && Array.isArray(d.urls)) event.waitUntil(precache(d.urls, event.source));
  if (d.type === 'skip') self.skipWaiting();
  if (d.type === 'status') {
    event.waitUntil((async () => {
      const c = await caches.open(CACHE);
      const count = (await c.keys()).length;
      const msg = { type: 'status', count, cache: CACHE };
      const port = event.ports && event.ports[0];
      if (port) port.postMessage(msg);
      else if (event.source) event.source.postMessage(msg);
    })());
  }
});

async function precache(urls, source) {
  const c = await caches.open(CACHE);
  let done = 0, failed = 0;
  const total = urls.length;
  for (const u of urls) {
    try {
      const res = await fetch(u, { cache: 'reload' });
      if (res && res.ok) await c.put(u, res.clone()); else failed++;
    } catch (e) { failed++; }
    done++;
    if (source) source.postMessage({ type: 'progress', done, total, failed });
  }
  if (source) source.postMessage({ type: 'done', done, total, failed, cache: CACHE });
}
