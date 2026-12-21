/* تغيير كلمة السر: POST /api/admin/password {current, next} */
import {
  json,
  bad,
  isAdmin,
  verifyPassword,
  setPassword,
  makeSession,
  sessionCookie,
  clientIp,
  noteFail,
  triesLeft
} from '../../_lib/core.js';

export async function onRequestPost({ request, env }) {
  if (!(await isAdmin(env, request))) return bad('unauthorized', 401);

  let body = {};
  try {
    body = await request.json();
  } catch (e) {
    return bad('bad_request');
  }

  const ip = clientIp(request);
  if ((await triesLeft(env, ip)) <= 0) return bad('too_many_tries', 429);

  const current = String(body.current || '');
  const next = String(body.next || '');

  if (!(await verifyPassword(env, current))) {
    await noteFail(env, ip);
    return json({ error: 'bad_password' }, 401);
  }
  if (next.length < 8) return bad('weak_password');

  await setPassword(env, next);

  /* الجلسة القديمة بتبقى لاغية بعد تغيير كلمة السر — بنسلّم جلسة جديدة على طول */
  const token = await makeSession(env, 12);
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie(token) });
}
