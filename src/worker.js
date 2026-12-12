// Baby Lana API: accounts (src/auth.js), per-family sync, AI assistant and push. Static files are served from ./public.
import { authApi, requireMember, AUTH_SCHEMA, json } from './auth.js';
export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(cron(env)); },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) await ensureSchema(env);
    if (url.pathname.startsWith('/api/auth/') || url.pathname.startsWith('/api/family/') || url.pathname.startsWith('/api/account/')
      || url.pathname === '/api/me' || url.pathname === '/api/consent') return authApi(req, env, url);
    if (url.pathname.startsWith('/api/push/')) return pushApi(req, env, url);
    if (url.pathname === '/api/sync' && req.method === 'POST') return sync(req, env, ctx);
    if (url.pathname === '/api/ask' && req.method === 'POST') return ask(req, env);
    return env.ASSETS.fetch(req);
  }
};
let ready = false;
async function ensureSchema(env) {
  if (ready) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS records (family TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, srv INTEGER NOT NULL, PRIMARY KEY (family, id))'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_family_srv ON records (family, srv)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, family TEXT NOT NULL, user_id TEXT, device TEXT, lang TEXT, tz INTEGER, sub TEXT NOT NULL, created INTEGER)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_subs_family ON subs (family)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)'),
    ...AUTH_SCHEMA.map(q => env.DB.prepare(q))
  ]);
  ready = true;
}
async function sync(req, env, ctx) {
  await ensureSchema(env);
  let b; try { b = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const m = await requireMember(req, env, b.family); if (m instanceof Response) return m;
  if (!m.plus) return json({ error: 'plus' }, 402);
  const fam = m.family;
  let changes = Array.isArray(b.changes) ? b.changes.slice(0, 2000) : [];
  if (m.role === 'viewer') changes = []; // viewers read only
  const now = Date.now();
  // detect brand-new, just-logged entries for partner / health notifications
  const fresh = changes.filter(r => r && r.kind === 'entry' && !r.deleted && typeof r.id === 'string' && now - (Number(r.updatedAt) || 0) < 30 * 60000
    && (['breast', 'bottle', 'solids', 'diaper', 'temp'].includes(r.type) || (r.type === 'med' && r.data && r.data.course)));
  let newOnes = [];
  if (fresh.length) {
    const ph = fresh.map((_, i) => '?' + (i + 2)).join(',');
    const { results: ex } = await env.DB.prepare(`SELECT id FROM records WHERE family=?1 AND id IN (${ph})`).bind(fam, ...fresh.map(r => r.id)).all();
    const have = new Set(ex.map(r => r.id)); newOnes = fresh.filter(r => !have.has(r.id));
  }
  const stmts = [];
  for (const r of changes) {
    if (!r || typeof r.id !== 'string' || r.id.length > 64) continue;
    const data = JSON.stringify(r); if (data.length > 20000) continue;
    stmts.push(env.DB.prepare(
      `INSERT INTO records (family,id,data,updated,srv) VALUES (?1,?2,?3,?4,?5)
       ON CONFLICT(family,id) DO UPDATE SET data=excluded.data, updated=excluded.updated, srv=excluded.srv
       WHERE excluded.updated > records.updated`).bind(fam, r.id, data, Number(r.updatedAt) || 0, now));
  }
  if (stmts.length) await env.DB.batch(stmts);
  if (newOnes.length && ctx) ctx.waitUntil(notifyNew(env, fam, String(b.device || ''), newOnes, new URL(req.url).origin));
  const cursor = Number(b.cursor) || 0;
  const { results } = await env.DB.prepare('SELECT data, srv FROM records WHERE family=?1 AND srv>?2 ORDER BY srv LIMIT 5000').bind(fam, cursor).all();
  const max = results.reduce((m, r) => Math.max(m, r.srv), cursor);
  return json({ records: results.map(r => JSON.parse(r.data)), cursor: max });
}

// ---------- AI assistant (Gemini). Key lives in the GEMINI_API_KEY secret, never in the client. ----------
const MODELS = ['gemini-2.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-2.5-flash'];
const SYS = {
  ar: `أنت مساعد لطيف لأهل طفل رضيع، تتكلم باللهجة السعودية البسيطة. عندك بيانات سجلها (بدون أي معلومات شخصية): العمر بالأيام، الرضعات، النوم، الحفاظات، الحرارة، الأدوية، النمو.
- جاوب باختصار (٣-٦ أسطر) ومن البيانات المرفقة متى ما أمكن، واذكر الأرقام.
- قارن بالمعدلات المعروفة لعمره (مثل توصيات الأكاديمية الأمريكية لطب الأطفال ومنظمة الصحة العالمية) بدون تخويف.
- إذا فيه علامة خطر (حرارة ٣٨ أو أكثر تحت ٣ شهور، قلة الحفاظات المبللة، خمول، صعوبة تنفس، جفاف، قيء متكرر) قل بوضوح: تواصلوا مع الطبيب.
- لا تشخّص ولا تعطي جرعات أدوية. ذكّر إن هذا مو بديل عن الطبيب لما يكون السؤال طبي.
- لا تخترع بيانات غير موجودة.`,
  en: `You are a warm assistant for parents of a baby. You get her anonymous log (age in days, feeds, sleep, diapers, temperature, medicine, growth).
- Answer briefly (3-6 lines), using the attached data and its numbers where possible.
- Compare with typical ranges for the baby's age (AAP/WHO guidance) without alarming.
- If there is a red flag (fever 38°C+ under 3 months, few wet diapers, lethargy, breathing trouble, dehydration, repeated vomiting) clearly say: contact your doctor.
- Do not diagnose or give medicine doses. Remind that this is not a substitute for a doctor when the question is medical.
- Never invent data.`
};
const SUMMARY = {
  ar: 'اكتب ملخص الصباح عن يوم أمس والليلة الماضية من البيانات: الرضعات، النوم، الحفاظات، وأي شي يستاهل الانتباه، وجملة تشجيع للأهل في الأخير. ٤-٦ نقاط قصيرة تبدأ بإيموجي.',
  en: "Write a morning summary of yesterday and last night from the data: feeds, sleep, diapers, anything worth attention, and one encouraging line for the parents at the end. 4-6 short bullet points starting with an emoji."
};
async function ask(req, env) {
  if (!env.GEMINI_API_KEY) return json({ error: 'nokey' }, 503);
  let b; try { b = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const m = await requireMember(req, env, b.family); if (m instanceof Response) return m;
  if (!m.plus) return json({ error: 'plus' }, 402);
  const lang = b.lang === 'en' ? 'en' : 'ar';
  const ctx = JSON.stringify(b.context || {}).slice(0, 30000);
  const contents = [];
  if (b.mode === 'chat') {
    for (const h of (Array.isArray(b.history) ? b.history.slice(-8) : []))
      contents.push({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: String(h.text || '').slice(0, 2000) }] });
    contents.push({ role: 'user', parts: [{ text: `DATA:\n${ctx}\n\nQUESTION:\n${String(b.question || '').slice(0, 1000)}` }] });
  } else {
    contents.push({ role: 'user', parts: [{ text: `DATA:\n${ctx}\n\n${SUMMARY[lang]}` }] });
  }
  const body = JSON.stringify({ systemInstruction: { parts: [{ text: SYS[lang] }] }, contents, generationConfig: { temperature: 0.4 } });
  const models = env.GEMINI_MODEL ? [env.GEMINI_MODEL, ...MODELS] : MODELS;
  let last = '';
  for (const m of models) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body });
    if (r.ok) {
      const j = await r.json();
      const text = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
      if (text) return json({ text, model: m });
      last = 'empty'; continue;
    }
    last = r.status + ' ' + (await r.text()).slice(0, 200);
    if (r.status === 400 || r.status === 401 || r.status === 403) break; // bad key: no point trying others
  }
  return json({ error: last }, 502);
}

// ================= Web Push (VAPID keys auto-generated and kept in D1) =================
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = str => { str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; return Uint8Array.from(atob(str), c => c.charCodeAt(0)); };
const enc = new TextEncoder();
const concat = (...a) => { const out = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let o = 0; for (const x of a) { out.set(x, o); o += x.length; } return out; };

async function kvGet(env, k) { const r = await env.DB.prepare('SELECT v FROM kv WHERE k=?1').bind(k).first(); return r ? r.v : null; }
async function kvSet(env, k, v) { await env.DB.prepare('INSERT INTO kv (k,v) VALUES (?1,?2) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, v).run(); }

async function vapid(env) {
  await ensureSchema(env);
  let v = await kvGet(env, 'vapid');
  if (!v) {
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
    const pub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
    v = JSON.stringify({ jwk, pub });
    await env.DB.prepare('INSERT OR IGNORE INTO kv (k,v) VALUES (?1,?2)').bind('vapid', v).run();
    v = await kvGet(env, 'vapid');
  }
  const o = JSON.parse(v);
  o.key = await crypto.subtle.importKey('jwk', o.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  return o;
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
async function encryptPayload(sub, payload) {
  const uaPub = unb64u(sub.keys.p256dh), auth = unb64u(sub.keys.auth);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(auth, shared, concat(enc.encode('WebPush: info\0'), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(enc.encode(payload), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);
  return concat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}
async function sendPush(env, v, row, msg, origin) {
  const sub = JSON.parse(row.sub);
  const aud = new URL(sub.endpoint).origin;
  const head = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: origin || 'https://baby-lana.workers.dev' })));
  const sig = b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, v.key, enc.encode(head + '.' + body)));
  const r = await fetch(sub.endpoint, { method: 'POST', body: await encryptPayload(sub, JSON.stringify(msg)), headers: {
    'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'high',
    Authorization: `vapid t=${head}.${body}.${sig}, k=${v.pub}` } });
  if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM subs WHERE endpoint=?1').bind(row.endpoint).run();
  return r.status;
}
async function pushFamily(env, fam, build, { exceptDevice, origin } = {}) {
  const { results } = await env.DB.prepare('SELECT * FROM subs WHERE family=?1').bind(fam).all();
  if (!results.length) return [];
  const v = await vapid(env); const out = [];
  for (const row of results) {
    if (exceptDevice && row.device === exceptDevice) continue;
    const msg = build(row.lang === 'en' ? 'en' : 'ar'); if (!msg) continue;
    try { out.push(await sendPush(env, v, row, msg, origin)); } catch (e) { out.push('err ' + e.message); }
  }
  return out;
}
// Children: each child is a 'profile' record (the first has id 'profile'); entries carry `child` unless they belong to the first.
async function getProfile(env, fam, child = 'profile') {
  const r = await env.DB.prepare("SELECT data FROM records WHERE family=?1 AND id=?2").bind(fam, child).first();
  try { return r ? JSON.parse(r.data) : {}; } catch { return {}; }
}
const CHILD = "COALESCE(json_extract(data,'$.child'),'profile')";
const timersIdOf = child => child === 'profile' ? 'timers' : 'timers@' + child;
const keyOf = (k, fam, child) => k + fam + (child === 'profile' ? '' : '@' + child);
// Masculine wording when the child is a boy.
const PT_M = {
  ar: { feverUrgent: 'عمره أقل من ٣ شهور: تواصلوا مع الطبيب أو الطوارئ الحين.', napBody: d => `صاحي من ${d}، هذا الوقت المناسب لعمره`,
    medGiven: (by, m) => `✅ ${by === 'dad' ? 'بابا أعطاه' : by === 'mom' ? 'ماما أعطته' : (by ? by + ' أعطاه' : 'انعطى')} ${m}`,
    wetBody: k => `${k} حفاظات مبللة بس في آخر ٢٤ ساعة. المعتاد ٦ أو أكثر، تأكدوا إنه يرضع كفاية.` },
  en: { feverUrgent: 'He is under 3 months: contact your doctor or ER now.', napBody: d => `Awake for ${d}, right on time for his age`,
    wetBody: k => `Only ${k} wet diapers in the last 24h. 6+ is typical; check he is feeding enough.` }
};
const P = (l, p) => p && p.sex === 'm' ? { ...PT[l], ...PT_M[l] } : PT[l];
const PT = {
  ar: { breast: 'رضاعة طبيعية', bottle: 'رضّاعة', solids: 'أكل صلب', diaper: 'حفاظ', wet: 'مبلل', dirty: 'براز', mixed: 'الاثنين', dry: 'ناشف', ml: 'مل', min: 'د', h: 'س',
    logged: (n, what, by) => by ? `${by==='dad'?'بابا سجّل':by==='mom'?'ماما سجّلت':by+' سجّل'} ${what}` : `تم تسجيل ${what} لـ ${n}`, fever: (n, c) => `🌡️ حرارة ${n} ${c}°`, feverBody: 'تم تسجيل حرارة مرتفعة. راقبوها وتواصلوا مع الطبيب إذا لزم.',
    feverUrgent: 'عمرها أقل من ٣ شهور: تواصلوا مع الطبيب أو الطوارئ الحين.', next: n => `⏰ وقت رضعة ${n}`, nextBody: d => `آخر رضعة قبل ${d}`,
    med: n => `💊 وقت دواء ${n}`, medGiven: (by, m) => `✅ ${by === 'dad' ? 'بابا أعطاها' : by === 'mom' ? 'ماما أعطتها' : (by ? by + ' أعطاها' : 'انعطت')} ${m}`,
    nap: n => `😴 قرب وقت نوم ${n}`, napBody: d => `صاحية من ${d}، هذا الوقت المناسب لعمرها`,
    wet: (n, k) => `🧷 حفاظات ${n} المبللة قليلة`, wetBody: k => `${k} حفاظات مبللة بس في آخر ٢٤ ساعة. المعتاد ٦ أو أكثر، تأكدوا إنها ترضع كفاية.`, test: '✅ الإشعارات شغالة' },
  en: { breast: 'Breastfeed', bottle: 'Bottle', solids: 'Solids', diaper: 'Diaper', wet: 'Wet', dirty: 'Dirty', mixed: 'Both', dry: 'Dry', ml: 'ml', min: 'm', h: 'h',
    logged: (n, what, by) => by ? `${by==='dad'?'Dad':by==='mom'?'Mom':by} logged ${what}` : `${what} logged for ${n}`, fever: (n, c) => `🌡️ ${n}: temperature ${c}°`, feverBody: 'High temperature logged. Keep watching and call the doctor if needed.',
    feverUrgent: 'She is under 3 months: contact your doctor or ER now.', next: n => `⏰ Time to feed ${n}`, nextBody: d => `Last feed was ${d} ago`,
    med: n => `💊 Medicine time for ${n}`, medGiven: (by, m) => `✅ ${by === 'dad' ? 'Dad' : by === 'mom' ? 'Mom' : (by || 'Someone')} gave ${m}`,
    nap: n => `😴 Nap time soon for ${n}`, napBody: d => `Awake for ${d}, right on time for her age`,
    wet: n => `🧷 Few wet diapers for ${n}`, wetBody: k => `Only ${k} wet diapers in the last 24h. 6+ is typical; check she is feeding enough.`, test: '✅ Notifications are working' }
};
const fmtDur = (ms, L) => { const m = Math.round(ms / 60000); return m < 60 ? `${m}${L.min}` : `${Math.floor(m / 60)}${L.h} ${m % 60}${L.min}`; };
const ageDays = p => { if (!p.birth) return 99; return Math.floor((Date.now() - Date.parse(p.birth + 'T00:00:00+03:00')) / 864e5); };

function wakeWindow(d) {
  if (d < 28) return [35, 60]; if (d < 84) return [60, 90]; if (d < 150) return [75, 120]; if (d < 210) return [120, 180];
  if (d < 300) return [150, 210]; if (d < 420) return [180, 240]; return [240, 360];
}
async function notifyNew(env, fam, device, list, origin) {
  for (const e of list) {
    const p = await getProfile(env, fam, typeof e.child === 'string' ? e.child : 'profile'); const name = p.name || 'Baby';
    const d = e.data || {};
    if (e.type === 'med') { // a scheduled dose was given: replace the reminder on the other phones
      const by = typeof e.by === 'string' ? e.by.slice(0, 20) : '';
      await pushFamily(env, fam, l => ({ title: P(l, p).medGiven(by, String(d.name || '').slice(0, 40)), body: String(d.dose || '').slice(0, 40), tag: 'med-' + d.course }), { exceptDevice: device, origin });
      continue;
    }
    if (e.type === 'temp') {
      const c = Number(d.c); if (!(c >= 38)) continue;
      const urgent = ageDays(p) < 90;
      await pushFamily(env, fam, l => ({ title: PT[l].fever(name, c), body: urgent ? P(l, p).feverUrgent : PT[l].feverBody, tag: 'fever' }), { exceptDevice: device, origin });
      continue;
    }
    await pushFamily(env, fam, l => {
      const L = PT[l]; let det = '';
      if (e.type === 'bottle') det = `${d.ml || 0} ${L.ml}`;
      if (e.type === 'breast') det = [d.L && `${l === 'ar' ? 'يسار' : 'L'} ${Math.round(d.L / 60)}${L.min}`, d.R && `${l === 'ar' ? 'يمين' : 'R'} ${Math.round(d.R / 60)}${L.min}`].filter(Boolean).join(' · ');
      if (e.type === 'diaper') det = L[d.kind] || '';
      if (e.type === 'solids') det = d.food || '';
      return { title: (e.type === 'diaper' ? '🧷 ' : '🍼 ') + L.logged(name, L[e.type], typeof e.by === 'string' ? e.by.slice(0, 20) : ''), body: det, tag: 'log-' + e.type };
    }, { exceptDevice: device, origin });
  }
}

async function cron(env) {
  await ensureSchema(env);
  const { results: fams } = await env.DB.prepare('SELECT family, MAX(tz) tz FROM subs GROUP BY family').all();
  const now = Date.now();
  for (const { family: fam, tz } of fams) {
    try {
      const { results: kids } = await env.DB.prepare("SELECT id, data FROM records WHERE family=?1 AND json_extract(data,'$.kind')='profile' AND COALESCE(json_extract(data,'$.deleted'),0)=0").bind(fam).all();
      for (const kid of kids) {
        const child = kid.id; const p = JSON.parse(kid.data); const name = p.name || 'Baby';
        // 1) next-feed reminder (once per last feed)
        const interval = Number(p.feedIntervalEff ?? p.feedInterval) || 0;
        const last = await env.DB.prepare(`SELECT id, json_extract(data,'$.t') t FROM records WHERE family=?1 AND ${CHILD}=?2 AND json_extract(data,'$.kind')='entry'
          AND json_extract(data,'$.type') IN ('breast','bottle','solids') AND COALESCE(json_extract(data,'$.deleted'),0)=0 ORDER BY t DESC LIMIT 1`).bind(fam, child).first();
        const timers = await env.DB.prepare("SELECT data FROM records WHERE family=?1 AND id=?2").bind(fam, timersIdOf(child)).first();
        const feeding = timers && JSON.parse(timers.data).breast;
        if (interval > 0 && last && !feeding && now >= last.t + interval * 3600e3 && now < last.t + (interval + 3) * 3600e3
            && (await kvGet(env, keyOf('nf:', fam, child))) !== last.id) {
          await kvSet(env, keyOf('nf:', fam, child), last.id);
          await pushFamily(env, fam, l => ({ title: PT[l].next(name), body: PT[l].nextBody(fmtDur(now - last.t, PT[l])), tag: 'nextfeed-' + child }));
        }
        // 1b) nap reminder: when the age-based wake window starts (once per sleep)
        const sleeping = timers && JSON.parse(timers.data).sleep;
        const ls = await env.DB.prepare(`SELECT id, json_extract(data,'$.end') e FROM records WHERE family=?1 AND ${CHILD}=?2 AND json_extract(data,'$.kind')='entry'
          AND json_extract(data,'$.type')='sleep' AND COALESCE(json_extract(data,'$.deleted'),0)=0 ORDER BY e DESC LIMIT 1`).bind(fam, child).first();
        if (ls?.e && !sleeping) {
          const [wmin, wmax] = wakeWindow(ageDays(p));
          const at = ls.e + wmin * 60000;
          if (now >= at && now < ls.e + wmax * 60000 && (await kvGet(env, keyOf('nap:', fam, child))) !== ls.id) {
            await kvSet(env, keyOf('nap:', fam, child), ls.id);
            await pushFamily(env, fam, l => ({ title: PT[l].nap(name), body: P(l, p).napBody(fmtDur(now - ls.e, PT[l])), tag: 'nap-' + child }));
          }
        }
        // 1c) medicine course reminders (once per due dose)
        const { results: crs } = await env.DB.prepare(`SELECT id, data FROM records WHERE family=?1 AND ${CHILD}=?2 AND json_extract(data,'$.kind')='medcourse'
          AND COALESCE(json_extract(data,'$.deleted'),0)=0 AND COALESCE(json_extract(data,'$.stopped'),0)=0`).bind(fam, child).all();
        for (const row of crs) {
          const c = JSON.parse(row.data);
          const dz = await env.DB.prepare(`SELECT COUNT(*) n, MAX(json_extract(data,'$.t')) last FROM records WHERE family=?1 AND json_extract(data,'$.type')='med'
            AND json_extract(data,'$.data.course')=?2 AND COALESCE(json_extract(data,'$.deleted'),0)=0`).bind(fam, c.id).first();
          const total = Math.max(1, Math.round(c.days * 24 / c.every));
          if (dz.n >= total) continue;
          const due = dz.n ? dz.last + c.every * 3600e3 : c.start;
          const key = 'med:' + c.id;
          if (now >= due && now < due + 3 * 3600e3 && (await kvGet(env, key)) !== String(due)) {
            await kvSet(env, key, String(due));
            await pushFamily(env, fam, l => ({ title: PT[l].med(name), body: `${String(c.name || '').slice(0, 40)} · ${String(c.dose || '').slice(0, 40)}`, tag: 'med-' + c.id }));
          }
        }
        // 2) low wet diapers: checked once a day at 8 PM local time
        const local = new Date(now - (tz || -180) * 60000); // tz = getTimezoneOffset() (minutes, Riyadh = -180)
        const today = local.toISOString().slice(0, 10);
        if (local.getUTCHours() === 20 && ageDays(p) >= 6 && (await kvGet(env, keyOf('wet:', fam, child))) !== today) {
          await kvSet(env, keyOf('wet:', fam, child), today);
          const since = now - 864e5;
          const first = await env.DB.prepare(`SELECT MIN(json_extract(data,'$.t')) t FROM records WHERE family=?1 AND ${CHILD}=?2 AND json_extract(data,'$.kind')='entry'`).bind(fam, child).first();
          const r = await env.DB.prepare(`SELECT COUNT(*) n, SUM(CASE WHEN json_extract(data,'$.data.kind') IN ('wet','mixed') THEN 1 ELSE 0 END) w FROM records
            WHERE family=?1 AND ${CHILD}=?3 AND json_extract(data,'$.type')='diaper' AND COALESCE(json_extract(data,'$.deleted'),0)=0 AND json_extract(data,'$.t')>?2`).bind(fam, since, child).first();
          if (first?.t && first.t < since && r.n > 0 && (r.w || 0) < 6)
            await pushFamily(env, fam, l => ({ title: PT[l].wet(name), body: P(l, p).wetBody(r.w || 0), tag: 'wet-' + child }));
        }
      }
    } catch (e) { console.log('cron', fam, e.message); }
  }
}

async function pushApi(req, env, url) {
  const v = await vapid(env);
  if (url.pathname === '/api/push/key') return json({ key: v.pub });
  let b; try { b = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const m = await requireMember(req, env, b.family); if (m instanceof Response) return m;
  const fam = m.family;
  const sub = b.sub;
  if (url.pathname === '/api/push/subscribe') {
    if (!sub || typeof sub.endpoint !== 'string' || !/^https:\/\//.test(sub.endpoint) || !sub.keys?.p256dh || !sub.keys?.auth) return json({ error: 'bad sub' }, 400);
    if (!m.plus) return json({ error: 'plus' }, 402);
    await env.DB.prepare(`INSERT INTO subs (endpoint,family,user_id,device,lang,tz,sub,created) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)
      ON CONFLICT(endpoint) DO UPDATE SET family=excluded.family, user_id=excluded.user_id, device=excluded.device, lang=excluded.lang, tz=excluded.tz, sub=excluded.sub`)
      .bind(sub.endpoint, fam, m.user.id, String(b.device || ''), b.lang === 'en' ? 'en' : 'ar', Number(b.tz) || 0, JSON.stringify(sub), Date.now()).run();
    return json({ ok: true });
  }
  if (url.pathname === '/api/push/unsubscribe') {
    await env.DB.prepare('DELETE FROM subs WHERE endpoint=?1 AND family=?2').bind(String(b.endpoint || ''), fam).run();
    return json({ ok: true });
  }
  if (url.pathname === '/api/push/test') {
    const row = await env.DB.prepare('SELECT * FROM subs WHERE endpoint=?1 AND family=?2').bind(String(b.endpoint || ''), fam).first();
    if (!row) return json({ error: 'not subscribed' }, 404);
    const st = await sendPush(env, v, row, { title: PT[row.lang === 'en' ? 'en' : 'ar'].test, body: 'Baby Lana 👶🏻', tag: 'test' }, url.origin);
    return json({ status: st }, st < 300 ? 200 : 502);
  }
  return json({ error: 'not found' }, 404);
}
