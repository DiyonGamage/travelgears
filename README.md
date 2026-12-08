# Travelgears

Trail-tested camping gear and guided escapes across Sri Lanka. A single-page Next.js storefront with a rental cart, gear search, activity filters, and WhatsApp enquiry flows.

**Live preview:** https://diyongamage.github.io/travelgears/

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Deploy

Pushes to `main` deploy automatically to GitHub Pages via `.github/workflows/deploy.yml`.

The workflow builds a static export under the `/travelgears` base path:

```bash
GITHUB_PAGES=true GITHUB_PAGES_BASE_PATH=/travelgears \
NEXT_PUBLIC_BASE_PATH=/travelgears \
NEXT_PUBLIC_SITE_URL=https://diyongamage.github.io \
npm run build
```

Without `GITHUB_PAGES=true`, `next build` produces a normal server build for `next start`.

## Structure

- `app/` — layout, metadata, global styles, fonts
- `components/` — hero, header, cart, search, sections
- `lib/data.ts` — products, categories, escapes, contact details
- `lib/assets.ts` — base-path-aware asset helper
- `public/og.jpg` — 1200×630 social preview card
