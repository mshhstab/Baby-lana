# Baby Lana 👶🏻

Bilingual (Arabic / English) baby tracker PWA for iPhone: breastfeeding L/R timer, bottle, solids (from 6 months), sleep timer, diapers, pumping, growth charts, medicine, temperature, notes, daily stats, next-feed countdown, and family sync between phones.

- `public/` static app (no build step)
- `src/worker.js` Cloudflare Worker: serves `public/` and `/api/sync` (D1)
- `schema.sql` D1 schema

## Deploy
```
npx wrangler d1 create baby-lana        # put the id in wrangler.toml
npx wrangler d1 execute baby-lana --remote --file schema.sql
npx wrangler deploy
```
