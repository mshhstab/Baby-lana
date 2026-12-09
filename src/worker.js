// Baby Lana sync API: stores records per family code in D1. Static files are served from ./public.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/sync' && req.method === 'POST') return sync(req, env);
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
