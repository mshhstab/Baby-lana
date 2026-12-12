# Baby Lana 👶🏻

Bilingual (Arabic / English) baby tracker PWA for iPhone: breastfeeding L/R timer, bottle, solids (from 6 months), sleep timer, diapers, pumping, growth charts, medicine, temperature, notes, daily stats, next-feed countdown, and family sync between phones.

- `public/` static app (no build step)
- `src/worker.js` Cloudflare Worker: serves `public/` and `/api/sync` (D1)
- `schema.sql` D1 schema

## Deploy
Cloudflare dashboard → Workers & Pages → Create → Import a repository → `baby-lana`.
Wrangler auto-provisions the D1 database on first deploy and the Worker creates its table on first sync.
Or from a terminal: `npx wrangler deploy`.

## AI assistant (optional)
Add a Worker secret `GEMINI_API_KEY` (free key from aistudio.google.com). Optional var `GEMINI_MODEL` overrides the model.
Only anonymous numbers (age in days, log counts/amounts) are sent; no name, notes or birth date.

## lana-app (multi-family version, branch work)
Separate Worker `lana-app` with its own D1 database; the family's live `baby-lana` Worker is untouched.
- Accounts: email one-time codes (`src/auth.js`), families with roles (owner / editor / viewer), 24h single-use invite links, export, family and account deletion, explicit guardian consent (policy v1, `public/privacy.html`).
- Secrets: `RESEND_API_KEY` (sign-in emails), `GEMINI_API_KEY` (paid tier). Var `MAIL_FROM`.
- Create the database in the EU jurisdiction: `npx wrangler d1 create lana-app --jurisdiction eu`, then add its `database_id` to `wrangler.toml`.
- Tests: `npx wrangler dev --local --port 8787` then `node test/api.test.mjs` (on localhost the sign-in code is returned in the response, so no email key is needed).
