/* القراءة العامة: بيرجّع كل اللي محفوظ من اللوحة (أزرار، روابط، نصوص) للصفحة الرئيسية.
   GET /api/active?lang=ar */
import { json, getJSON, LANGS, labelFor } from '../_lib/core.js';

function pickLabels(input, keys) {
  const out = {};
  if (!input || typeof input !== 'object') return out;
  for (const k of keys) if (input[k] && typeof input[k] === 'object') out[k] = input[k];
  return out;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const asked = String(url.searchParams.get('lang') || '').toLowerCase();
  const lang = LANGS.includes(asked) ? asked : 'ar';

  const [buttons, groups, telegram, platforms, texts] = await Promise.all([
    getJSON(env, 'setting:buttons'),
    getJSON(env, 'setting:groups'),
    getJSON(env, 'setting:telegram'),
    getJSON(env, 'setting:platforms'),
    getJSON(env, 'setting:texts')
  ]);

  const out = { lang, updatedAt: null };

  if (buttons && Array.isArray(buttons.items)) {
    out.buttons = buttons.items
      .filter(b => b && b.id)
      .map(b => ({
        id: b.id,
        url: b.url || '',
        color: b.color || 'green',
        hidden: !!b.hidden,
        i18n: b.i18n || '',
        labels: b.labels || {},
        title: labelFor(b.labels, lang)
      }));
    out.updatedAt = buttons.updatedAt || out.updatedAt;
  }

  if (groups) {
    const labels = pickLabels(groups.labels, ['men', 'women']);
    out.groups = {
      men: groups.men || '',
      women: groups.women || '',
      labels,
      l_men: labelFor(labels.men, 'ar'),
      l_women: labelFor(labels.women, 'ar')
    };
    out.updatedAt = groups.updatedAt || out.updatedAt;
  }

  if (telegram) {
    const labels = pickLabels(telegram.labels, ['men', 'women', 'channel']);
    out.telegram = {
      men: telegram.men || '',
      women: telegram.women || '',
      channel: telegram.channel || '',
      title: String(telegram.title || ''),
      desc: String(telegram.desc || ''),
      labels,
      l_men: labelFor(labels.men, 'ar'),
      l_women: labelFor(labels.women, 'ar'),
      l_channel: labelFor(labels.channel, 'ar'),
      l_title: labelFor(telegram.titleLabels, lang),
      l_desc: labelFor(telegram.descLabels, lang)
    };
    out.updatedAt = telegram.updatedAt || out.updatedAt;
  }

  if (platforms) {
    out.platforms = {};
    for (const key of ['p1', 'p2']) {
      const p = platforms[key];
      if (!p) continue;
      out.platforms[key] = {
        name: labelFor(p.labels, lang) || String(p.name || ''),
        labels: p.labels || {},
        url: p.url || '',
        hidden: !!p.hidden,
        order: Number.isFinite(Number(p.order)) ? Number(p.order) : 0
      };
    }
    out.updatedAt = platforms.updatedAt || out.updatedAt;
  }

  if (texts && texts.langs && texts.langs[lang]) out.texts = texts.langs[lang];

  return json(out);
}
