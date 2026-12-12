# مهاد · Mihaad 👶🏻

Bilingual (Arabic / English) baby tracker for families: breastfeeding L/R timer, bottle, solids, sleep, diapers, pumping, growth (WHO curves for girls and boys), medicine courses, temperature, milestones, AI assistant, and family sync between phones.
Grew out of the Baby Lana family app; this is the multi-family product version.

- `public/` static app (no build step)
- `src/worker.js` Cloudflare Worker: serves `public/`, sync, assistant, push and cron reminders
- `src/auth.js` accounts, families, roles, invites, export and deletion

## Deploy
Worker `mihaad-app` with its own D1 database.
- Accounts: email one-time codes (`src/auth.js`), families with roles (owner / editor / viewer), 24h single-use invite links, export, family and account deletion, explicit guardian consent (policy v1, `public/privacy.html`).
- Secrets: `RESEND_API_KEY` (sign-in emails), `GEMINI_API_KEY` (paid tier). Var `MAIL_FROM`.
- Create the database in the EU jurisdiction: `npx wrangler d1 create mihaad-app --jurisdiction eu`, then add its `database_id` to `wrangler.toml`.
- Tests: `npx wrangler dev --local --port 8787` then `node test/api.test.mjs` (on localhost the sign-in code is returned in the response, so no email key is needed).
