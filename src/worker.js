// Baby Lana sync API: stores records per family code in D1. Static files are served from ./public.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/sync' && req.method === 'POST') return sync(req, env);
    if (url.pathname === '/api/ask' && req.method === 'POST') return ask(req, env);
    return env.ASSETS.fetch(req);
  }
};
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
let ready = false;
async function ensureSchema(env) {
  if (ready) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS records (family TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, srv INTEGER NOT NULL, PRIMARY KEY (family, id))'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_family_srv ON records (family, srv)')
  ]);
  ready = true;
}
async function sync(req, env) {
  await ensureSchema(env);
  let b; try { b = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const fam = String(b.family || '');
  if (!/^[A-Z0-9]{4}(-[A-Z0-9]{4}){2}$/.test(fam)) return json({ error: 'bad family' }, 400);
  const changes = Array.isArray(b.changes) ? b.changes.slice(0, 2000) : [];
  const now = Date.now();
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
  const cursor = Number(b.cursor) || 0;
  const { results } = await env.DB.prepare('SELECT data, srv FROM records WHERE family=?1 AND srv>?2 ORDER BY srv LIMIT 5000').bind(fam, cursor).all();
  const max = results.reduce((m, r) => Math.max(m, r.srv), cursor);
  return json({ records: results.map(r => JSON.parse(r.data)), cursor: max });
}

// ---------- AI assistant (Gemini). Key lives in the GEMINI_API_KEY secret, never in the client. ----------
const MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-2.5-flash'];
const SYS = {
  ar: `أنت مساعد لطيف لأهل طفلة رضيعة، تتكلم باللهجة السعودية البسيطة. عندك بيانات سجلها (بدون أي معلومات شخصية): العمر بالأيام، الرضعات، النوم، الحفاظات، الحرارة، الأدوية، النمو.
- جاوب باختصار (٣-٦ أسطر) ومن البيانات المرفقة متى ما أمكن، واذكر الأرقام.
- قارن بالمعدلات المعروفة لعمرها (مثل توصيات الأكاديمية الأمريكية لطب الأطفال ومنظمة الصحة العالمية) بدون تخويف.
- إذا فيه علامة خطر (حرارة ٣٨ أو أكثر تحت ٣ شهور، قلة الحفاظات المبللة، خمول، صعوبة تنفس، جفاف، قيء متكرر) قل بوضوح: تواصلوا مع الطبيب.
- لا تشخّص ولا تعطي جرعات أدوية. ذكّر إن هذا مو بديل عن الطبيب لما يكون السؤال طبي.
- لا تخترع بيانات غير موجودة.`,
  en: `You are a warm assistant for parents of a baby girl. You get her anonymous log (age in days, feeds, sleep, diapers, temperature, medicine, growth).
- Answer briefly (3-6 lines), using the attached data and its numbers where possible.
- Compare with typical ranges for her age (AAP/WHO guidance) without alarming.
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
  const fam = String(b.family || '');
  if (!/^[A-Z0-9]{4}(-[A-Z0-9]{4}){2}$/.test(fam)) return json({ error: 'bad family' }, 400);
  await ensureSchema(env);
  const known = await env.DB.prepare('SELECT 1 FROM records WHERE family=?1 LIMIT 1').bind(fam).first();
  if (!known) return json({ error: 'unknown family' }, 403);
  const lang = b.lang === 'en' ? 'en' : 'ar';
  const ctx = JSON.stringify(b.context || {}).slice(0, 30000);
  const contents = [];
  if (b.mode === 'chat') {
    for (const m of (Array.isArray(b.history) ? b.history.slice(-8) : []))
      contents.push({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: String(m.text || '').slice(0, 2000) }] });
    contents.push({ role: 'user', parts: [{ text: `DATA:\n${ctx}\n\nQUESTION:\n${String(b.question || '').slice(0, 1000)}` }] });
  } else {
    contents.push({ role: 'user', parts: [{ text: `DATA:\n${ctx}\n\n${SUMMARY[lang]}` }] });
  }
  const body = JSON.stringify({ systemInstruction: { parts: [{ text: SYS[lang] }] }, contents, generationConfig: { temperature: 0.4, maxOutputTokens: 800 } });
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
