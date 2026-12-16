# Dr Rahul Reddy G: personal website

Next.js 16 (App Router) + React 19 + TypeScript. One page, no CMS, no database.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Node 20.9 or newer. Deploys to Vercel as-is (import the folder, no settings needed).
Set `NEXT_PUBLIC_SITE_URL` to the live domain so social previews use absolute URLs.

## Where things live

| What | File |
|---|---|
| WhatsApp number, clinic address, credentials, footer credit | `lib/site.ts` |
| Awards, numbers, journey stops, services, questions | `lib/data.ts` |
| Page order | `app/page.tsx` |
| Fonts, SEO metadata, Physician schema | `app/layout.tsx` |
| All styles (brand colours are CSS variables at the top) | `app/globals.css` |
| Scroll-pinned progress hook | `hooks/useScrollProgress.ts` |
| One component per section | `components/` |
| Photos | `public/img/` |
| Service illustrations (lens + diagram per area) | `public/art/` |

## Sections

Hero · Precision (pinned zoom) · Story · Numbers (horizontal pinned scroll) · Marquee ·
Recognition (15-card scroll deck with year dial) · Journey (route map drawn on scroll) ·
Work (five service areas; on phones the illustration opens under the tapped item) ·
Questions (WhatsApp) · Connect + footer.

Powered by [Automize Media Labs](https://www.automizemedialabs.com/).
