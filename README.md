# doo.tools V3

Portale multilingua di utility web, costruito con Next.js e pronto per Vercel.

## V3
- 50 tool registrati
- 7 lingue: EN, IT, ES, FR, DE, PT, JA
- URL e slug localizzati
- canonical + hreflang
- sitemap.xml automatica
- robots.txt
- metadata SEO/Open Graph/Twitter
- JSON-LD WebApplication + Breadcrumb
- pagine categoria e linking interno
- elaborazione browser-first per PDF, immagini, QR, testo, sicurezza, calcolatori e developer tool
- API server-side per RDAP/DNS, SSL, status HTTP, headers e IP

## Deploy
```bash
npm install
npm run build
```
Importare il repository in Vercel e collegare `doo.tools`.

## Nota SEO
Nessun posizionamento #1 può essere garantito. La V3 implementa la base tecnica per indicizzazione internazionale; crescita organica richiede Search Console, contenuti utili, backlink, performance e miglioramenti basati sulle query reali.

## Usage counter, reactions and sharing
Every tool page includes a shared `ToolEngagement` component with:
- real tool-use counter;
- reactions (👍🏻 😍 🔥 🤩), one active reaction per browser/tool;
- native mobile sharing plus WhatsApp, Facebook, X, Telegram, LinkedIn and copy-link;
- share counter stored server-side for analytics.

For persistent global counters, connect a free Upstash/Vercel Redis store and expose either `KV_REST_API_URL` + `KV_REST_API_TOKEN` or `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` in Vercel. Without those variables the UI remains functional, but global counts are not persisted.
