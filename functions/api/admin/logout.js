/* الخروج: POST /api/admin/logout */
import { json, clearCookie } from '../../_lib/core.js';

export async function onRequestPost() {
  return json({ ok: true }, 200, { 'set-cookie': clearCookie() });
}
