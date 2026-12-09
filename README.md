# Baby Lana 👶🏻

Bilingual (Arabic / English) baby tracker PWA for iPhone: breastfeeding L/R timer, bottle, solids (from 6 months), sleep timer, diapers, pumping, growth charts, medicine, temperature, notes, daily stats, next-feed countdown, and family sync between phones.

- `public/` static app (no build step)
- `src/worker.js` Cloudflare Worker: serves `public/` and `/api/sync` (D1)
- `schema.sql` D1 schema

## Deploy
Cloudflare dashboard → Workers & Pages → Create → Import a repository → `baby-lana`.
Wrangler auto-provisions the D1 database on first deploy and the Worker creates its table on first sync.
Or from a terminal: `npx wrangler deploy`.
