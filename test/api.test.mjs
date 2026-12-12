// End-to-end checks for accounts, roles, invites, sync isolation and deletion.
// Run: npx wrangler dev --local --port 8787 (fresh .wrangler state), then: node test/api.test.mjs
const B = process.env.BASE || 'http://localhost:8787';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
async function call(path, body, token, method) {
  const h = { 'content-type': 'application/json' }; if (token) h.authorization = 'Bearer ' + token;
  const r = await fetch(B + path, { method: method || (body === undefined ? 'GET' : 'POST'), headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
  let j = {}; try { j = await r.json(); } catch {}
  return { s: r.status, j };
}
const rnd = Math.random().toString(36).slice(2, 8);
async function login(email) {
  const a = await call('/api/auth/start', { email }); ok(a.s === 200 && /^\d{6}$/.test(a.j.dev), 'code sent to ' + email);
  const bad = await call('/api/auth/verify', { email, code: a.j.dev === '000000' ? '111111' : '000000' }); ok(bad.s === 400 && bad.j.left === 4, 'wrong code rejected, tries counted');
  const v = await call('/api/auth/verify', { email, code: a.j.dev }); ok(v.s === 200 && v.j.token, 'verified');
  const again = await call('/api/auth/verify', { email, code: a.j.dev }); ok(again.s === 400, 'code single use');
  return v.j.token;
}
const dad = await login(`dad-${rnd}@test.sa`), mom = await login(`mom-${rnd}@test.sa`), gma = await login(`gma-${rnd}@test.sa`), str = await login(`x-${rnd}@test.sa`);

ok((await call('/api/family/create', { name: 'x' }, dad)).s === 403, 'family needs consent first');
ok((await call('/api/consent', { version: 1, agree: false }, dad)).s === 400, 'consent must be explicit');
for (const t of [dad, mom, gma, str]) ok((await call('/api/consent', { version: 1, agree: true }, t)).s === 200, 'consent saved');
const fam = (await call('/api/family/create', { name: 'Lana' }, dad)).j.id; ok(/^f_/.test(fam), 'family created');

const inv = await call('/api/family/invite', { family: fam, role: 'editor' }, dad); ok(inv.s === 200 && inv.j.url.includes('#join='), 'invite link');
ok((await call('/api/family/invite', { family: fam, role: 'editor' }, mom)).s === 403, 'non-member cannot invite');
ok((await call('/api/family/join', { token: inv.j.token }, mom)).j.role === 'editor', 'mom joined as editor');
ok((await call('/api/family/join', { token: inv.j.token }, str)).s === 400, 'invite single use');
const inv2 = await call('/api/family/invite', { family: fam, role: 'viewer' }, dad);
ok((await call('/api/family/join', { token: inv2.j.token }, gma)).j.role === 'viewer', 'grandma joined as viewer');
ok((await call('/api/family/invite', { family: fam, role: 'editor' }, mom)).s === 403, 'editor cannot invite');

const rec = { id: 'e1', kind: 'entry', type: 'diaper', t: Date.now(), data: { kind: 'wet' }, updatedAt: Date.now() };
const s1 = await call('/api/sync', { family: fam, cursor: 0, changes: [rec] }, dad); ok(s1.s === 200 && s1.j.records.length === 1, 'dad syncs');
const s2 = await call('/api/sync', { family: fam, cursor: 0, changes: [] }, mom); ok(s2.j.records[0]?.id === 'e1', 'mom sees it');
await call('/api/sync', { family: fam, cursor: 0, changes: [{ ...rec, id: 'g1', updatedAt: Date.now() }] }, gma);
const s3 = await call('/api/sync', { family: fam, cursor: 0, changes: [] }, dad); ok(!s3.j.records.some(r => r.id === 'g1'), 'viewer writes ignored');
ok((await call('/api/sync', { family: fam, cursor: 0, changes: [] }, str)).s === 403, 'stranger blocked from sync');
ok((await call('/api/sync', { family: fam, cursor: 0, changes: [] })).s === 401, 'no token blocked');
ok((await call('/api/sync', { family: fam, cursor: 0, changes: [] }, 'A'.repeat(43))).s === 401, 'fake token blocked');
ok((await call('/api/family/export?family=' + fam, undefined, str)).s === 403, 'stranger cannot export');
const ex = await fetch(B + '/api/family/export?family=' + fam, { headers: { authorization: 'Bearer ' + mom } }); ok(ex.ok && (await ex.json()).records.e1, 'member export');

const mem = await call('/api/family/members', { family: fam }, dad); ok(mem.j.members.length === 3, 'three members');
const momId = mem.j.members.find(m => m.email.startsWith('mom')).id;
ok((await call('/api/family/remove', { family: fam, user: momId }, gma)).s === 403, 'viewer cannot remove');
ok((await call('/api/family/role', { family: fam, user: momId, role: 'viewer' }, dad)).s === 200, 'owner changes role');
ok((await call('/api/family/remove', { family: fam, user: momId }, dad)).s === 200, 'owner removes mom');
ok((await call('/api/sync', { family: fam, cursor: 0, changes: [] }, mom)).s === 403, 'removed member blocked');
ok((await call('/api/family/leave', { family: fam }, dad)).s === 400, 'owner cannot just leave');

ok((await call('/api/account/delete', {}, dad)).s === 200, 'account deleted');
ok((await call('/api/me', undefined, dad)).s === 401, 'session gone after delete');
ok((await call('/api/sync', { family: fam, cursor: 0, changes: [] }, gma)).s === 403, 'family gone with owner');
const relog = await login(`dad-${rnd}@test.sa`); const me = await call('/api/me', undefined, relog);
ok(me.j.families.length === 0 && me.j.consentVersion === 0, 'fresh account after re-signup, no old data');

for (let i = 0; i < 2; i++) await call('/api/auth/start', { email: `rate-${rnd}@test.sa` });
await call('/api/auth/start', { email: `rate-${rnd}@test.sa` });
ok((await call('/api/auth/start', { email: `rate-${rnd}@test.sa` })).s === 429, 'code sending rate limited');
ok((await call('/api/auth/start', { email: 'not-an-email' })).s === 400, 'bad email rejected');
console.log(fails ? `${fails} FAILED` : 'all passed'); process.exit(fails ? 1 : 0);
