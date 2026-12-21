/* أدوات مشتركة لواجهات اللوحة: JSON، التخزين (KV)، كلمة السر، الجلسة، تنقية الروابط. */

const COOKIE = 'tf_admin';
const enc = new TextEncoder();

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: Object.assign(
      { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
      headers
    )
  });
}

export function bad(message, status = 400) {
  return json({ error: message }, status);
}

/* ---------- التخزين ---------- */
export async function getJSON(env, key, fallback = null) {
  try {
    const raw = await env.NUMBERS.get(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

export async function putJSON(env, key, value) {
  await env.NUMBERS.put(key, JSON.stringify(value));
}

/* ---------- كلمة السر ---------- */
function b64(buf) {
  const b = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s);
}

function unb64(str) {
  const bin = atob(str);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}

function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function pbkdf2(password, saltB64, iter) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: unb64(saltB64), iterations: iter },
    key,
    256
  );
  return b64(bits);
}

export async function verifyPassword(env, password) {
  const rec = await getJSON(env, 'auth:admin');
  if (!rec || !rec.hash || !rec.salt) return false;
  const got = await pbkdf2(String(password || ''), rec.salt, rec.iter || 100000);
  return same(got, rec.hash);
}

export async function setPassword(env, password) {
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await pbkdf2(password, salt, 100000);
  await putJSON(env, 'auth:admin', {
    v: 1,
    algo: 'PBKDF2-SHA256',
    iter: 100000,
    salt,
    hash,
    updatedAt: new Date().toISOString()
  });
}

/* ---------- الجلسة ---------- */
async function sign(env, data) {
  const rec = await getJSON(env, 'auth:admin');
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode('tf-session:' + ((rec && rec.hash) || '')),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return b64(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

export async function makeSession(env, hours = 12) {
  const exp = Date.now() + hours * 3600 * 1000;
  return exp + '.' + (await sign(env, String(exp)));
}

export function sessionCookie(value, maxAge = 43200) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

export function clearCookie() {
  return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

function cookieOf(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    if (part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return '';
}

export async function isAdmin(env, request) {
  const raw = cookieOf(request, COOKIE);
  const dot = raw.indexOf('.');
  if (dot < 1) return false;
  const exp = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  if (!/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return same(await sign(env, exp), sig);
}

/* ---------- حد المحاولات ---------- */
export function clientIp(request) {
  return request.headers.get('cf-connecting-ip') || 'unknown';
}

export async function triesLeft(env, ip) {
  const n = Number((await env.NUMBERS.get('auth:fail:' + ip)) || 0);
  return Math.max(0, 10 - n);
}

export async function noteFail(env, ip) {
  const key = 'auth:fail:' + ip;
  const n = Number((await env.NUMBERS.get(key)) || 0) + 1;
  await env.NUMBERS.put(key, String(n), { expirationTtl: 900 });
}

export async function clearFails(env, ip) {
  await env.NUMBERS.delete('auth:fail:' + ip);
}

/* ---------- تنقية المدخلات ---------- */
export const LANGS = ['ar', 'en', 'es', 'pt', 'fr', 'sw'];

/* رابط مقبول: https، أو مرساة داخلية #، أو mailto/tel. أي شيء آخر يُرفض (null). */
export function cleanUrl(value) {
  const s = String(value == null ? '' : value).trim().slice(0, 600);
  if (!s) return '';
  if (s.startsWith('#')) return /^#[A-Za-z0-9_-]{1,40}$/.test(s) ? s : null;
  if (/^https?:\/\/[^\s<>"']+$/i.test(s)) return s;
  if (/^(mailto|tel):[^\s<>"']+$/i.test(s)) return s;
  return null;
}

export function cleanText(value, max = 300) {
  return String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

export function cleanLabels(input) {
  const out = {};
  if (!input || typeof input !== 'object') return out;
  for (const lang of LANGS) {
    const v = cleanText(input[lang], 200);
    if (v) out[lang] = v;
  }
  return out;
}

/* النص للغة المطلوبة بالتحديد: لو مش متكتب، الموقع بيرجع للنص الافتراضي بتاعه. */
export function labelFor(labels, lang) {
  if (!labels) return '';
  return String(labels[lang] || '').trim();
}
