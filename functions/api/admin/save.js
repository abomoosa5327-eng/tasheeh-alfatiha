/* الحفظ: POST /api/admin/save — بيستقبل أي مجموعة من الأقسام ويحفظها في KV.
   { buttons?, groups?, telegram?, platforms? } */
import {
  json,
  bad,
  isAdmin,
  putJSON,
  cleanUrl,
  cleanText,
  cleanLabels,
  LANGS
} from '../../_lib/core.js';

const COLORS = ['green', 'white', 'red'];

function normButtons(input) {
  if (!Array.isArray(input)) return null;
  if (input.length > 14) return null;
  const items = [];
  const seen = new Set();
  for (const raw of input) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '');
    if (!/^[A-Za-z0-9_-]{1,20}$/.test(id) || seen.has(id)) return null;
    seen.add(id);
    const url = cleanUrl(raw.url);
    if (url === null) return null;
    const color = COLORS.includes(raw.color) ? raw.color : 'green';
    items.push({
      id,
      url,
      color,
      hidden: !!raw.hidden,
      i18n: cleanText(raw.i18n, 60),
      labels: cleanLabels(raw.labels)
    });
  }
  return items;
}

function normPair(input, keys) {
  if (!input || typeof input !== 'object') return null;
  const out = {};
  for (const key of keys) {
    const url = cleanUrl(input[key]);
    if (url === null) return null;
    out[key] = url;
  }
  return out;
}

export async function onRequestPost({ request, env }) {
  if (!(await isAdmin(env, request))) return bad('unauthorized', 401);

  let body = {};
  try {
    body = await request.json();
  } catch (e) {
    return bad('bad_request');
  }

  const now = new Date().toISOString();
  const saved = [];

  if (body.buttons !== undefined) {
    const items = normButtons(body.buttons);
    if (!items) return bad('bad_buttons');
    await putJSON(env, 'setting:buttons', { items, updatedAt: now });
    saved.push('buttons');
  }

  if (body.groups !== undefined) {
    const urls = normPair(body.groups, ['men', 'women']);
    if (!urls) return bad('bad_groups');
    const labels = body.groups.labels || {};
    await putJSON(env, 'setting:groups', {
      men: urls.men,
      women: urls.women,
      labels: {
        men: cleanLabels(labels.men),
        women: cleanLabels(labels.women)
      },
      updatedAt: now
    });
    saved.push('groups');
  }

  if (body.telegram !== undefined) {
    const urls = normPair(body.telegram, ['men', 'women', 'channel']);
    if (!urls) return bad('bad_telegram');
    const labels = body.telegram.labels || {};
    await putJSON(env, 'setting:telegram', {
      men: urls.men,
      women: urls.women,
      channel: urls.channel,
      title: cleanText(body.telegram.title, 200),
      desc: cleanText(body.telegram.desc, 400),
      labels: {
        men: cleanLabels(labels.men),
        women: cleanLabels(labels.women),
        channel: cleanLabels(labels.channel)
      },
      updatedAt: now
    });
    saved.push('telegram');
  }

  if (body.platforms !== undefined) {
    const p = body.platforms;
    if (!p || typeof p !== 'object') return bad('bad_platforms');
    const out = {};
    for (const key of ['p1', 'p2']) {
      if (!p[key]) continue;
      const url = cleanUrl(p[key].url);
      if (url === null) return bad('bad_platforms');
      out[key] = {
        name: cleanText(p[key].name, 120),
        labels: cleanLabels(p[key].labels),
        url,
        hidden: !!p[key].hidden,
        order: Number.isFinite(Number(p[key].order)) ? Number(p[key].order) : 0
      };
    }
    await putJSON(env, 'setting:platforms', Object.assign(out, { updatedAt: now }));
    saved.push('platforms');
  }

  if (!saved.length) return bad('nothing_to_save');

  return json({ ok: true, saved, updatedAt: now, langs: LANGS });
}
