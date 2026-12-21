/* الدخول: POST /api/admin/login {password} */
import { json, bad, verifyPassword, makeSession, sessionCookie, clientIp, triesLeft, noteFail, clearFails } from '../../_lib/core.js';

export async function onRequestPost({ request, env }) {
  const ip = clientIp(request);
  if ((await triesLeft(env, ip)) <= 0) {
    return bad('too_many_tries', 429);
  }

  let body = {};
  try {
    body = await request.json();
  } catch (e) {
    return bad('bad_request');
  }

  const password = String(body.password || '');
  if (!password) return bad('bad_password', 401);

  const ok = await verifyPassword(env, password);
  if (!ok) {
    await noteFail(env, ip);
    const left = await triesLeft(env, ip);
    return json({ error: 'bad_password', triesLeft: left }, 401);
  }

  await clearFails(env, ip);
  const token = await makeSession(env, 12);
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie(token) });
}
