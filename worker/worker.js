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
  try { const o = JSON.parse(t); if (o && typeof o === 'object' && ['name', 'key', 'code', 'id', 'state', 'day'].every(k => o[k] == null || typeof o[k] === 'string')) return o; } catch {}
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

// ---------- Fitbit, through the Google Health API (read only) ----------
// Health readings pass straight through to the phone and are never stored here. Only the Google sign-in is kept, encrypted.
const SCOPES = ['activity_and_fitness', 'sleep', 'health_metrics_and_measurements'].map(x => `https://www.googleapis.com/auth/googlehealth.${x}.readonly`).join(' ');
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), url64 = b => b64(b).replace(/[+]/g, '-').replace(/[/]/g, '_').replace(/=/g, '');
const fitReady = env => !!(env.GOOGLE_ID && env.GOOGLE_SECRET);
const appUrl = env => env.ORIGINS.split(',')[0] + '/athletic-fit-tracker/';
const boxKey = async env => crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', enc.encode('fit|' + env.PEPPER)), 'AES-GCM', false, ['encrypt', 'decrypt']);
async function lock(env, uid, t) {
  const iv = rand(12);
  return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(uid) }, await boxKey(env), enc.encode(t)));
}
async function unlock(env, uid, t) {
  const [iv, d] = t.split('.').map(x => Uint8Array.from(atob(x), c => c.charCodeAt(0)));
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(uid) }, await boxKey(env), d));
}
async function googleToken(env, form) {
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: env.GOOGLE_ID, client_secret: env.GOOGLE_SECRET, ...form }) });
  return { ok: r.ok, ...(await r.json().catch(() => ({}))) };
}
async function fitDrop(env, uid) {
  const f = await env.DB.prepare('SELECT rt FROM fit WHERE uid = ?').bind(uid).first();
  await env.DB.prepare('DELETE FROM fit WHERE uid = ?').bind(uid).run();
  if (f) try { await fetch('https://oauth2.googleapis.com/revoke', { method: 'POST', body: new URLSearchParams({ token: await unlock(env, uid, f.rt) }) }); } catch {}
}
async function fitAccess(env, uid) {
  const f = await env.DB.prepare('SELECT * FROM fit WHERE uid = ?').bind(uid).first();
  if (!f) throw new Stop(404, 'Fitbit isn’t connected.');
  if (f.exp > Date.now() + 60e3) return unlock(env, uid, f.at);
  const t = await googleToken(env, { grant_type: 'refresh_token', refresh_token: await unlock(env, uid, f.rt) });
  if (!t.ok) {
    if (t.error !== 'invalid_grant') throw new Stop(502, 'Google isn’t answering. Try again later.');
    await env.DB.prepare('DELETE FROM fit WHERE uid = ?').bind(uid).run();
    throw new Stop(410, 'Google signed you out. Connect Fitbit again in Settings.');
  }
  await env.DB.prepare('UPDATE fit SET at = ?, exp = ? WHERE uid = ?').bind(await lock(env, uid, t.access_token), Date.now() + t.expires_in * 1000, uid).run();
  return t.access_token;
}
const iso = d => d && `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`;
async function fitData(env, uid, day) {
  const token = await fitAccess(env, uid), t0 = Date.parse(day + 'T00:00:00Z'), at = n => new Date(t0 + n * DAY).toISOString().slice(0, 10);
  const civil = x => { const [year, month, d] = x.split('-').map(Number); return { date: { year, month, day: d } }; }, from = at(-13), to = at(1);
  const get = async (type, how, extra) => {
    const u = `https://health.googleapis.com/v4/users/me/dataTypes/${type}/dataPoints:${how}`, h = { Authorization: 'Bearer ' + token };
    const r = how === 'dailyRollUp' ? await fetch(u, { method: 'POST', headers: { ...h, 'Content-Type': 'application/json' }, body: JSON.stringify({ range: { start: civil(from), end: civil(to) }, windowSizeDays: 1 }) })
      : await fetch(u + '?' + new URLSearchParams({ filter: extra, pageSize: '25' }), { headers: h });
    if (!r.ok) { console.error(type, r.status, (await r.text()).slice(0, 300)); throw new Error(String(r.status)); }
    const o = await r.json();
    return o.rollupDataPoints || o.dataPoints || [];
  };
  const span = (f, x = '') => `${f} >= "${from}" AND ${f} < "${to}"${x}`;
  const all = await Promise.allSettled([get('steps', 'dailyRollUp'), get('active-zone-minutes', 'dailyRollUp'), get('daily-resting-heart-rate', 'reconcile', span('daily_resting_heart_rate.date')),
    get('sleep', 'reconcile', span('sleep.interval.civil_end_time')), get('exercise', 'reconcile', span('exercise.interval.civil_start_time'))]);
  if (all.every(x => x.status === 'rejected')) throw new Stop(502, 'Google Health didn’t send any data. Open the Google Health app once, then try again.');
  const [steps, zone, rest, sleep, ex] = all.map(x => x.value || []), out = { steps: {}, zone: {}, rest: {}, sleep: {}, ex: [] };
  for (const p of steps) if (p.steps) out.steps[iso(p.civilStartTime?.date)] = +p.steps.countSum || 0;
  for (const p of zone) if (p.activeZoneMinutes) out.zone[iso(p.civilStartTime?.date)] = ['FatBurn', 'Cardio', 'Peak'].reduce((a, k) => a + (+p.activeZoneMinutes[`sumIn${k}HeartZone`] || 0), 0);
  for (const p of rest) if (p.dailyRestingHeartRate) out.rest[iso(p.dailyRestingHeartRate.date)] = +p.dailyRestingHeartRate.beatsPerMinute;
  for (const p of sleep) if (p.sleep && !p.sleep.metadata?.nap) { const d = iso(p.sleep.interval?.civilEndTime?.date); out.sleep[d] = (out.sleep[d] || 0) + (+p.sleep.summary?.minutesAsleep || 0); }
  for (const { exercise: e } of ex) if (e) out.ex.push({ d: iso(e.interval?.civilStartTime?.date), n: String(e.displayName || 'Workout').slice(0, 40), min: Math.round((parseFloat(e.activeDuration) || (Date.parse(e.interval?.endTime) - Date.parse(e.interval?.startTime)) / 1000 || 0) / 60), hr: +e.metricsSummary?.averageHeartRateBeatsPerMinute || null, kcal: Math.round(e.metricsSummary?.caloriesKcal || 0) || null });
  for (const k of ['steps', 'zone', 'rest', 'sleep']) delete out[k].undefined;
  return out;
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
    const f = fitReady(env) && await db.prepare('SELECT 1 AS n FROM fit WHERE uid = ?').bind(u.uid).first();
    return { name: u.name, fit: { ready: fitReady(env), on: !!f }, docs: Object.fromEntries(r.results.map(d => [d.id, JSON.parse(d.body)])) };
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

  if (at.includes(' /fitbit')) {
    const u = await who(req, db);
    if (!fitReady(env)) throw new Stop(404, 'Fitbit isn’t set up yet.');
    if (at === 'POST /fitbit/start') {
      const state = hex(rand(32)), ver = url64(rand(48));
      await db.batch([db.prepare('DELETE FROM fitlink WHERE exp < ? OR uid = ?').bind(Date.now(), u.uid), db.prepare('INSERT INTO fitlink (h, uid, ver, exp) VALUES (?, ?, ?, ?)').bind(await sha(state), u.uid, ver, Date.now() + WINDOW)]);
      return { url: 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: env.GOOGLE_ID, redirect_uri: appUrl(env), response_type: 'code', scope: SCOPES, access_type: 'offline', prompt: 'consent', state, code_challenge_method: 'S256', code_challenge: url64(await crypto.subtle.digest('SHA-256', enc.encode(ver))) }) };
    }
    if (at === 'POST /fitbit/finish') {
      // The link must have been started by this same account, so nobody can attach their Fitbit to someone else's login.
      const { code, state } = await body(req);
      const l = await db.prepare('DELETE FROM fitlink WHERE h = ? AND uid = ? AND exp > ? RETURNING ver').bind(await sha(String(state)), u.uid, Date.now()).first();
      if (!l || !code) throw new Stop(400, 'That Google link expired. Try connecting again.');
      const t = await googleToken(env, { grant_type: 'authorization_code', code, redirect_uri: appUrl(env), code_verifier: l.ver });
      if (!t.ok || !t.refresh_token) throw new Stop(502, 'Google didn’t finish the connection. Try again.');
      await db.prepare('INSERT INTO fit (uid, rt, at, exp) VALUES (?, ?, ?, ?) ON CONFLICT (uid) DO UPDATE SET rt = excluded.rt, at = excluded.at, exp = excluded.exp').bind(u.uid, await lock(env, u.uid, t.refresh_token), await lock(env, u.uid, t.access_token), Date.now() + t.expires_in * 1000).run();
      return { ok: true };
    }
    if (at === 'POST /fitbit/data') {
      const { day } = await body(req);
      if (!/^\d{4}-\d\d-\d\d$/.test(day) || !(Math.abs(Date.parse(day) - Date.now()) < 3 * DAY)) throw new Stop(400, 'Bad request.');
      await limit(db, 'fit|' + u.uid, 60);
      return fitData(env, u.uid, day);
    }
    if (at === 'POST /fitbit/off') { await fitDrop(env, u.uid); return { ok: true }; }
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
    await fitDrop(env, u.uid);
    await db.batch(['docs WHERE uid', 'sess WHERE uid', 'fitlink WHERE uid', 'users WHERE id'].map(q => db.prepare(`DELETE FROM ${q} = ?`).bind(u.uid)));
    return { ok: true };
  }
  throw new Stop(404, 'Not found.');
}
