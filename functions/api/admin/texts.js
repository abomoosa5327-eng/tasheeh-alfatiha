/* نصوص الموقع: POST /api/admin/texts {lang, values:{key:value}}
   القيمة الفاضية بترجّع النص الافتراضي. */
import { json, bad, isAdmin, getJSON, putJSON, cleanText, LANGS } from '../../_lib/core.js';

export async function onRequestPost({ request, env }) {
  if (!(await isAdmin(env, request))) return bad('unauthorized', 401);

  let body = {};
  try {
    body = await request.json();
  } catch (e) {
    return bad('bad_request');
  }

  const lang = String(body.lang || '');
  if (!LANGS.includes(lang)) return bad('bad_lang');
  const values = body.values;
  if (!values || typeof values !== 'object') return bad('bad_values');

  const rec = (await getJSON(env, 'setting:texts')) || { langs: {} };
  rec.langs = rec.langs || {};
  const current = rec.langs[lang] || {};

  for (const key of Object.keys(values)) {
    if (!/^[A-Za-z0-9._-]{1,60}$/.test(key)) continue;
    const v = cleanText(values[key], 800);
    if (v) current[key] = v;
    else delete current[key];
  }

  rec.langs[lang] = current;
  rec.updatedAt = new Date().toISOString();
  await putJSON(env, 'setting:texts', rec);

  return json({ ok: true, lang, count: Object.keys(current).length, updatedAt: rec.updatedAt });
}
