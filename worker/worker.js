// Accounts and workout storage for the Athletic fit tracker. Cloudflare Worker + D1.
// The browser stretches the password (PBKDF2, 600,000 rounds) and sends only the result.
// Here it is keyed with a secret before it is stored, so neither side ever keeps the password.
const NAME = /^[a-z0-9_.]{3,20}$/, KEY = /^[0-9a-f]{64}$/, CODE = /^[A-Z2-7]{20}$/;
const DOC = /^(set|s-\d{4}-\d\d-\d\d-[0-6]|b-\d{4}-\d\d-\d\d)$/;
const DAY = 864e5, WINDOW = 15 * 60e3, SESSION = 180 * DAY, MAX_DOC = 20000, MAX_DOCS = 5000;
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const rand = n => crypto.getRandomValues(new Uint8Array(n));
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
async function seal(env, s) {
  const k = await crypto.subtle.importKey('raw', enc.encode(env.PEPPER), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(s)));
}
const newCode = () => [...rand(20)].map(x => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[x & 31]).join('');
class Stop extends Error { constructor(status, msg) { super(msg); this.status = status; } }

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin'), ok = env.ORIGINS.split(',').includes(origin);
    const h = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff' };
    if (ok) Object.assign(h, { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, PUT', 'Access-Control-Max-Age': '86400' });
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: h });
    try {
      if (!ok) throw new Stop(403, 'This address can only be used from the app.');
      return new Response(JSON.stringify(await route(req, env)), { headers: h });
    } catch (e) {
      if (!(e instanceof Stop)) console.error(e);
      return new Response(JSON.stringify({ error: e instanceof Stop ? e.message : 'Something went wrong. Try again.' }), { status: e.status || 500, headers: h });
    }
  }
};

async function body(req) {
  const t = await req.text();
  if (t.length > MAX_DOC + 500) throw new Stop(413, 'That is too large to save.');
  try { const o = JSON.parse(t); if (o && typeof o === 'object' && ['name', 'key', 'code', 'id'].every(k => o[k] == null || typeof o[k] === 'string')) return o; } catch {}
  throw new Stop(400, 'Bad request.');
}

// Every try is counted before it is checked, so parallel guesses can't slip through.
async function limit(db, key, max, span = WINDOW) {
  const now = Date.now();
  await db.prepare('INSERT INTO tries (k, t) VALUES (?, ?)').bind(key, now).run();
  const r = await db.prepare('SELECT COUNT(*) AS n FROM tries WHERE k = ? AND t > ?').bind(key, now - span).first();
  if (r.n > max) throw new Stop(429, 'Too many tries. Wait a while, then try again.');
}

async function session(db, uid) {
  const token = hex(rand(32));
  await db.prepare('INSERT INTO sess (h, uid, exp) VALUES (?, ?, ?)').bind(await sha(token), uid, Date.now() + SESSION).run();
  return token;
}

async function who(req, db) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('Authorization') || '');
  if (m) {
    const h = await sha(m[1]), r = await db.prepare('SELECT s.uid, s.exp, u.name, u.pw FROM sess s JOIN users u ON u.id = s.uid WHERE s.h = ?').bind(h).first();
    if (r && r.exp > Date.now()) {
      if (r.exp < Date.now() + SESSION - 30 * DAY) await db.prepare('UPDATE sess SET exp = ? WHERE h = ?').bind(Date.now() + SESSION, h).run();
      return { ...r, h };
    }
  }
  throw new Stop(401, 'Sign in again.');
}

async function route(req, env) {
  const db = env.DB, at = req.method + ' ' + new URL(req.url).pathname, ip = await seal(env, 'ip|' + (req.headers.get('CF-Connecting-IP') || ''));

  if (at === 'POST /signup') {
    const { name, key } = await body(req);
    if (!NAME.test(name)) throw new Stop(400, 'Use 3–20 letters, numbers, dots or underscores for the username.');
    if (!KEY.test(key)) throw new Stop(400, 'Bad request.');
    await limit(db, 'new|' + ip, 20, DAY);
    const id = hex(rand(12)), code = newCode();
    const r = await db.prepare('INSERT INTO users (id, name, pw, rec, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (name) DO NOTHING')
      .bind(id, name, await seal(env, id + '|' + key), await seal(env, id + '|' + code), Date.now()).run();
    if (!r.meta.changes) throw new Stop(409, 'That username is taken. Try another.');
    return { id, name, token: await session(db, id), code };
  }

  if (at === 'POST /login' || at === 'POST /reset') {
    const { name, key, code } = await body(req), reset = at === 'POST /reset';
    if (!NAME.test(name) || !KEY.test(key) || (reset && !CODE.test(code))) throw new Stop(400, reset ? 'That username and recovery code don’t match.' : 'Wrong username or password.');
    const a = `in|${ip}|${name}`;
    await limit(db, a, 10); await limit(db, 'in|' + ip, 60); await limit(db, 'in|' + name, 100);
    const u = await db.prepare('SELECT id, name, pw, rec FROM users WHERE name = ?').bind(name).first();
    const got = await seal(env, (u ? u.id : '-') + '|' + (reset ? code : key));
    if (!u || got !== (reset ? u.rec : u.pw)) throw new Stop(401, reset ? 'That username and recovery code don’t match.' : 'Wrong username or password.');
    await db.batch([db.prepare('DELETE FROM tries WHERE k = ? OR t < ?').bind(a, Date.now() - DAY), db.prepare('DELETE FROM sess WHERE exp < ?').bind(Date.now())]);
    let fresh;
    if (reset) {
      fresh = newCode();
      const r = await db.prepare('UPDATE users SET pw = ?, rec = ? WHERE id = ? AND rec = ?').bind(await seal(env, u.id + '|' + key), await seal(env, u.id + '|' + fresh), u.id, u.rec).run();
      if (!r.meta.changes) throw new Stop(401, 'That recovery code was already used.');
      await db.prepare('DELETE FROM sess WHERE uid = ?').bind(u.id).run();
    }
    return { id: u.id, name: u.name, token: await session(db, u.id), code: fresh };
  }

  if (at === 'GET /data') {
    const u = await who(req, db), r = await db.prepare('SELECT id, body FROM docs WHERE uid = ?').bind(u.uid).all();
    return { name: u.name, docs: Object.fromEntries(r.results.map(d => [d.id, JSON.parse(d.body)])) };
  }

  if (at === 'PUT /data') {
    const u = await who(req, db), { id, doc } = await body(req);
    if (!DOC.test(id) || !doc || typeof doc !== 'object' || Array.isArray(doc) || !Number.isFinite(doc.u)) throw new Stop(400, 'Bad request.');
    const s = JSON.stringify(doc), at = Math.min(doc.u, Date.now() + DAY);
    // The newer copy wins, so an old phone can't overwrite today's sets.
    await db.prepare(`INSERT INTO docs (uid, id, u, body) SELECT ?1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM docs WHERE uid = ?1) < ${MAX_DOCS}
      OR EXISTS (SELECT 1 FROM docs WHERE uid = ?1 AND id = ?2) ON CONFLICT (uid, id) DO UPDATE SET u = excluded.u, body = excluded.body WHERE excluded.u >= docs.u`).bind(u.uid, id, at, s).run();
    return { ok: true };
  }

  if (at === 'POST /logout') {
    const u = await who(req, db);
    await db.prepare('DELETE FROM sess WHERE h = ?').bind(u.h).run();
    return { ok: true };
  }

  if (at === 'POST /delete') {
    const u = await who(req, db), { key } = await body(req);
    await limit(db, 'del|' + u.uid, 10);
    if (!KEY.test(key) || await seal(env, u.uid + '|' + key) !== u.pw) throw new Stop(403, 'Wrong password.');
    await db.batch(['docs WHERE uid', 'sess WHERE uid', 'users WHERE id'].map(q => db.prepare(`DELETE FROM ${q} = ?`).bind(u.uid)));
    return { ok: true };
  }
  throw new Stop(404, 'Not found.');
}
