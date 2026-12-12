// Accounts for Baby Lana: email one-time codes, sessions, families with roles, invites, export and deletion.
// Secrets never stored in clear: session tokens, login codes and invite tokens are kept as SHA-256 hashes.

export const POLICY_VERSION = 1;
const CODE_TTL = 10 * 60e3, CODE_TRIES = 5, CODE_SENDS_PER_15M = 3;
const SESSION_TTL = 180 * 864e5, INVITE_TTL = 24 * 3600e3;
export const ROLES = ['owner', 'editor', 'viewer'];

export const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
export const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const rand = (n = 32) => { const a = crypto.getRandomValues(new Uint8Array(n)); return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const code6 = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0');
export const newId = p => p + rand(12);
const normEmail = e => String(e || '').trim().toLowerCase();
const validEmail = e => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

export const AUTH_SCHEMA = [
  'CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, created INTEGER NOT NULL, consent_version INTEGER DEFAULT 0, consent_at INTEGER)',
  'CREATE TABLE IF NOT EXISTS login_codes (email TEXT NOT NULL, code_hash TEXT NOT NULL, expires INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS idx_codes_email ON login_codes (email)',
  'CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, device TEXT, created INTEGER NOT NULL, last_seen INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions (user_id)',
  "CREATE TABLE IF NOT EXISTS families (id TEXT PRIMARY KEY, name TEXT, owner TEXT NOT NULL, plan TEXT NOT NULL DEFAULT 'pilot', plan_until INTEGER, created INTEGER NOT NULL)",
  'CREATE TABLE IF NOT EXISTS members (family TEXT NOT NULL, user_id TEXT NOT NULL, role TEXT NOT NULL, joined INTEGER NOT NULL, PRIMARY KEY (family, user_id))',
  'CREATE INDEX IF NOT EXISTS idx_members_user ON members (user_id)',
  'CREATE TABLE IF NOT EXISTS invites (token_hash TEXT PRIMARY KEY, family TEXT NOT NULL, role TEXT NOT NULL, created_by TEXT NOT NULL, expires INTEGER NOT NULL, used_by TEXT)',
  'CREATE TABLE IF NOT EXISTS audit (at INTEGER NOT NULL, user_id TEXT, family TEXT, action TEXT NOT NULL)'
];

const audit = (env, user, family, action) => env.DB.prepare('INSERT INTO audit (at,user_id,family,action) VALUES (?1,?2,?3,?4)').bind(Date.now(), user || null, family || null, action);

// ---------- email delivery ----------
// Uses Resend (RESEND_API_KEY + MAIL_FROM). On localhost with no key, the code is returned in the response for testing.
async function sendCode(env, email, code, lang, origin) {
  const subject = lang === 'en' ? `Baby Lana sign-in code: ${code}` : `رمز الدخول إلى لانا: ${code}`;
  const text = lang === 'en'
    ? `Your sign-in code is ${code}\nIt expires in 10 minutes. If you did not ask for it, ignore this email.`
    : `رمز الدخول: ${code}\nينتهي خلال ١٠ دقائق. إذا ما طلبته تجاهل هذي الرسالة.`;
  if (!env.RESEND_API_KEY) {
    if (/^http:\/\/(localhost|127\.0\.0\.1)/.test(origin)) return { dev: code };
    throw new Error('mail not configured');
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Baby Lana <login@example.com>', to: [email], subject, text })
  });
  if (!r.ok) throw new Error('mail ' + r.status);
  return {};
}

// ---------- session helpers ----------
export async function currentUser(req, env) {
  const h = req.headers.get('authorization') || '';
  const m = /^Bearer ([A-Za-z0-9_-]{20,100})$/.exec(h); if (!m) return null;
  const th = await sha(m[1]);
  const row = await env.DB.prepare('SELECT s.user_id, s.last_seen, u.email, u.consent_version FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?1').bind(th).first();
  if (!row) return null;
  const now = Date.now();
  if (now - row.last_seen > SESSION_TTL) { await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?1').bind(th).run(); return null; }
  if (now - row.last_seen > 3600e3) await env.DB.prepare('UPDATE sessions SET last_seen=?1 WHERE token_hash=?2').bind(now, th).run();
  return { id: row.user_id, email: row.email, consent: row.consent_version, tokenHash: th };
}

// Resolves the caller's membership of `family`. Returns {user, role, family} or a Response to send back.
export async function requireMember(req, env, family, { write = false, owner = false } = {}) {
  const user = await currentUser(req, env);
  if (!user) return json({ error: 'auth' }, 401);
  if (user.consent < POLICY_VERSION) return json({ error: 'consent' }, 403);
  const fam = String(family || '');
  const m = await env.DB.prepare('SELECT m.role, f.plan, f.plan_until FROM members m JOIN families f ON f.id=m.family WHERE m.family=?1 AND m.user_id=?2').bind(fam, user.id).first();
  if (!m) return json({ error: 'not a member' }, 403);
  if (owner && m.role !== 'owner') return json({ error: 'owner only' }, 403);
  if (write && m.role === 'viewer') return json({ error: 'read only' }, 403);
  return { user, role: m.role, family: fam, plus: hasPlus(m) };
}
export const hasPlus = f => f.plan === 'pilot' || (f.plan === 'plus' && (!f.plan_until || f.plan_until > Date.now()));

// ---------- routes ----------
export async function authApi(req, env, url) {
  const p = url.pathname;
  if (req.method === 'GET' && p === '/api/me') return me(req, env);
  if (req.method === 'GET' && p === '/api/family/export') return exportFamily(req, env, url);
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  let b; try { b = await req.json(); } catch { b = {}; }
  switch (p) {
    case '/api/auth/start': return start(req, env, b, url);
    case '/api/auth/verify': return verify(req, env, b);
    case '/api/auth/logout': return logout(req, env);
    case '/api/consent': return consent(req, env, b);
    case '/api/family/create': return createFamily(req, env, b);
    case '/api/family/invite': return invite(req, env, b, url);
    case '/api/family/join': return join(req, env, b);
    case '/api/family/members': return members(req, env, b);
    case '/api/family/remove': return removeMember(req, env, b);
    case '/api/family/role': return setRole(req, env, b);
    case '/api/family/leave': return leave(req, env, b);
    case '/api/family/delete': return deleteFamilyRoute(req, env, b);
    case '/api/account/delete': return deleteAccount(req, env);
  }
  return json({ error: 'not found' }, 404);
}

async function start(req, env, b, url) {
  const email = normEmail(b.email);
  if (!validEmail(email)) return json({ error: 'bad email' }, 400);
  const now = Date.now();
  const recent = await env.DB.prepare('SELECT COUNT(*) n FROM login_codes WHERE email=?1 AND created>?2').bind(email, now - 15 * 60e3).first();
  if (recent.n >= CODE_SENDS_PER_15M) return json({ error: 'too many' }, 429);
  const code = code6();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM login_codes WHERE expires<?1').bind(now - 3600e3),
    env.DB.prepare('INSERT INTO login_codes (email,code_hash,expires,tries,created) VALUES (?1,?2,?3,0,?4)').bind(email, await sha(email + ':' + code), now + CODE_TTL, now)
  ]);
  try {
    const r = await sendCode(env, email, code, b.lang === 'en' ? 'en' : 'ar', url.origin);
    return json({ ok: true, ...r });
  } catch (e) { console.log('mail', e.message); return json({ error: 'mail' }, 502); }
}

async function verify(req, env, b) {
  const email = normEmail(b.email), code = String(b.code || '').replace(/\D/g, '');
  if (!validEmail(email) || code.length !== 6) return json({ error: 'bad code' }, 400);
  const now = Date.now();
  const row = await env.DB.prepare('SELECT rowid, code_hash, tries FROM login_codes WHERE email=?1 AND expires>?2 ORDER BY created DESC LIMIT 1').bind(email, now).first();
  if (!row || row.tries >= CODE_TRIES) return json({ error: 'expired' }, 400);
  if (row.code_hash !== await sha(email + ':' + code)) {
    await env.DB.prepare('UPDATE login_codes SET tries=tries+1 WHERE rowid=?1').bind(row.rowid).run();
    return json({ error: 'wrong code', left: CODE_TRIES - row.tries - 1 }, 400);
  }
  await env.DB.prepare('DELETE FROM login_codes WHERE email=?1').bind(email).run();
  let user = await env.DB.prepare('SELECT id FROM users WHERE email=?1').bind(email).first();
  const created = !user;
  if (!user) { user = { id: newId('u_') }; await env.DB.prepare('INSERT INTO users (id,email,created) VALUES (?1,?2,?3)').bind(user.id, email, now).run(); }
  const token = rand(32);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions (token_hash,user_id,device,created,last_seen) VALUES (?1,?2,?3,?4,?4)').bind(await sha(token), user.id, String(b.device || '').slice(0, 40), now),
    audit(env, user.id, null, created ? 'signup' : 'login')
  ]);
  return json({ token });
}

async function logout(req, env) {
  const u = await currentUser(req, env); if (!u) return json({ ok: true });
  await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?1').bind(u.tokenHash).run();
  return json({ ok: true });
}

async function me(req, env) {
  const u = await currentUser(req, env); if (!u) return json({ error: 'auth' }, 401);
  const { results } = await env.DB.prepare('SELECT f.id, f.name, f.plan, f.plan_until, m.role FROM members m JOIN families f ON f.id=m.family WHERE m.user_id=?1 ORDER BY m.joined').bind(u.id).all();
  return json({ email: u.email, consentVersion: u.consent, policyVersion: POLICY_VERSION, families: results.map(f => ({ id: f.id, name: f.name, role: f.role, plus: hasPlus(f) })) });
}

async function consent(req, env, b) {
  const u = await currentUser(req, env); if (!u) return json({ error: 'auth' }, 401);
  if (Number(b.version) !== POLICY_VERSION || b.agree !== true) return json({ error: 'bad consent' }, 400);
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET consent_version=?1, consent_at=?2 WHERE id=?3').bind(POLICY_VERSION, Date.now(), u.id),
    audit(env, u.id, null, 'consent v' + POLICY_VERSION)
  ]);
  return json({ ok: true });
}

async function createFamily(req, env, b) {
  const u = await currentUser(req, env); if (!u) return json({ error: 'auth' }, 401);
  if (u.consent < POLICY_VERSION) return json({ error: 'consent' }, 403);
  const owned = await env.DB.prepare("SELECT COUNT(*) n FROM members WHERE user_id=?1 AND role='owner'").bind(u.id).first();
  if (owned.n >= 3) return json({ error: 'too many families' }, 400);
  const id = newId('f_'), now = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO families (id,name,owner,created) VALUES (?1,?2,?3,?4)').bind(id, String(b.name || '').slice(0, 40), u.id, now),
    env.DB.prepare("INSERT INTO members (family,user_id,role,joined) VALUES (?1,?2,'owner',?3)").bind(id, u.id, now),
    audit(env, u.id, id, 'family create')
  ]);
  return json({ id, role: 'owner' });
}

async function invite(req, env, b, url) {
  const m = await requireMember(req, env, b.family, { owner: true }); if (m instanceof Response) return m;
  const role = b.role === 'viewer' ? 'viewer' : 'editor';
  const token = rand(18), now = Date.now();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM invites WHERE expires<?1').bind(now),
    env.DB.prepare('INSERT INTO invites (token_hash,family,role,created_by,expires) VALUES (?1,?2,?3,?4,?5)').bind(await sha(token), m.family, role, m.user.id, now + INVITE_TTL),
    audit(env, m.user.id, m.family, 'invite ' + role)
  ]);
  return json({ token, url: `${url.origin}/#join=${token}`, expires: now + INVITE_TTL, role });
}

async function join(req, env, b) {
  const u = await currentUser(req, env); if (!u) return json({ error: 'auth' }, 401);
  if (u.consent < POLICY_VERSION) return json({ error: 'consent' }, 403);
  const th = await sha(String(b.token || ''));
  const inv = await env.DB.prepare('SELECT family, role, expires, used_by FROM invites WHERE token_hash=?1').bind(th).first();
  if (!inv || inv.used_by || inv.expires < Date.now()) return json({ error: 'invite expired' }, 400);
  const ex = await env.DB.prepare('SELECT role FROM members WHERE family=?1 AND user_id=?2').bind(inv.family, u.id).first();
  if (ex) return json({ id: inv.family, role: ex.role });
  await env.DB.batch([
    env.DB.prepare('UPDATE invites SET used_by=?1 WHERE token_hash=?2 AND used_by IS NULL').bind(u.id, th),
    env.DB.prepare('INSERT INTO members (family,user_id,role,joined) VALUES (?1,?2,?3,?4)').bind(inv.family, u.id, inv.role, Date.now()),
    audit(env, u.id, inv.family, 'join ' + inv.role)
  ]);
  return json({ id: inv.family, role: inv.role });
}

async function members(req, env, b) {
  const m = await requireMember(req, env, b.family); if (m instanceof Response) return m;
  const { results } = await env.DB.prepare('SELECT u.id, u.email, m.role, m.joined FROM members m JOIN users u ON u.id=m.user_id WHERE m.family=?1 ORDER BY m.joined').bind(m.family).all();
  return json({ me: m.user.id, role: m.role, members: results });
}

async function removeMember(req, env, b) {
  const m = await requireMember(req, env, b.family, { owner: true }); if (m instanceof Response) return m;
  const uid = String(b.user || '');
  if (uid === m.user.id) return json({ error: 'owner cannot remove self' }, 400);
  await dropMember(env, m.family, uid);
  await audit(env, m.user.id, m.family, 'remove ' + uid).run();
  return json({ ok: true });
}
async function dropMember(env, family, uid) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM members WHERE family=?1 AND user_id=?2').bind(family, uid),
    env.DB.prepare('DELETE FROM subs WHERE family=?1 AND user_id=?2').bind(family, uid)
  ]);
}

async function setRole(req, env, b) {
  const m = await requireMember(req, env, b.family, { owner: true }); if (m instanceof Response) return m;
  const role = b.role === 'viewer' ? 'viewer' : 'editor', uid = String(b.user || '');
  if (uid === m.user.id) return json({ error: 'owner role is fixed' }, 400);
  await env.DB.batch([
    env.DB.prepare("UPDATE members SET role=?1 WHERE family=?2 AND user_id=?3 AND role!='owner'").bind(role, m.family, uid),
    audit(env, m.user.id, m.family, `role ${uid} ${role}`)
  ]);
  return json({ ok: true });
}

async function leave(req, env, b) {
  const m = await requireMember(req, env, b.family); if (m instanceof Response) return m;
  if (m.role === 'owner') return json({ error: 'owner must delete the family' }, 400);
  await dropMember(env, m.family, m.user.id);
  await audit(env, m.user.id, m.family, 'leave').run();
  return json({ ok: true });
}

export async function deleteFamilyData(env, family) {
  await env.DB.batch(['records', 'subs'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE family=?1`).bind(family)).concat([
    env.DB.prepare('DELETE FROM members WHERE family=?1').bind(family),
    env.DB.prepare('DELETE FROM invites WHERE family=?1').bind(family),
    env.DB.prepare('DELETE FROM families WHERE id=?1').bind(family)
  ]));
}
async function deleteFamilyRoute(req, env, b) {
  const m = await requireMember(req, env, b.family, { owner: true }); if (m instanceof Response) return m;
  await deleteFamilyData(env, m.family);
  await audit(env, m.user.id, m.family, 'family delete').run();
  return json({ ok: true });
}

// Deletes the account, every family it owns (with all their records), and its memberships elsewhere.
async function deleteAccount(req, env) {
  const u = await currentUser(req, env); if (!u) return json({ error: 'auth' }, 401);
  const { results } = await env.DB.prepare('SELECT family, role FROM members WHERE user_id=?1').bind(u.id).all();
  for (const r of results) {
    if (r.role === 'owner') await deleteFamilyData(env, r.family);
    else await dropMember(env, r.family, u.id);
  }
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE user_id=?1').bind(u.id),
    env.DB.prepare('DELETE FROM users WHERE id=?1').bind(u.id),
    audit(env, null, null, 'account delete')
  ]);
  return json({ ok: true });
}

async function exportFamily(req, env, url) {
  const m = await requireMember(req, env, url.searchParams.get('family')); if (m instanceof Response) return m;
  const { results } = await env.DB.prepare('SELECT data FROM records WHERE family=?1').bind(m.family).all();
  const records = {}; for (const r of results) { const x = JSON.parse(r.data); records[x.id] = x; }
  return new Response(JSON.stringify({ exported: new Date().toISOString(), family: m.family, records }), {
    headers: { 'content-type': 'application/json', 'content-disposition': 'attachment; filename="baby-lana-export.json"', 'cache-control': 'no-store' }
  });
}
