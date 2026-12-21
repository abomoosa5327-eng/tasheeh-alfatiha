/* حالة اللوحة: GET /api/admin/state — كل اللي محفوظ، بكل اللغات، لتعبئة الحقول. */
import { json, bad, isAdmin, getJSON } from '../../_lib/core.js';

export async function onRequestGet({ request, env }) {
  if (!(await isAdmin(env, request))) return bad('unauthorized', 401);

  const [buttons, groups, telegram, platforms, texts, auth] = await Promise.all([
    getJSON(env, 'setting:buttons'),
    getJSON(env, 'setting:groups'),
    getJSON(env, 'setting:telegram'),
    getJSON(env, 'setting:platforms'),
    getJSON(env, 'setting:texts'),
    getJSON(env, 'auth:admin')
  ]);

  return json({
    ok: true,
    updatedAt: {
      buttons: (buttons && buttons.updatedAt) || null,
      groups: (groups && groups.updatedAt) || null,
      telegram: (telegram && telegram.updatedAt) || null,
      platforms: (platforms && platforms.updatedAt) || null,
      texts: (texts && texts.updatedAt) || null
    },
    saved: {
      buttons: buttons || null,
      groups: groups || null,
      telegram: telegram || null,
      platforms: platforms || null,
      texts: (texts && texts.langs) || null
    },
    passwordUpdatedAt: (auth && auth.updatedAt) || null
  });
}
