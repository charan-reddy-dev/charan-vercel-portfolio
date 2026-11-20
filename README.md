# B. Charan Kumar Reddy: Portfolio

Personal portfolio for **B. Charan Kumar Reddy**: AI infrastructure, distributed systems and data engineering.

**Stack:** Next.js 16 (App Router, TypeScript), Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Three.js and lucide-react. It deploys to Vercel.

## Highlights

- Editorial, numbered sections: `01 / PRESENCE`, `02 / WORK`, `03 / SYSTEMS`, `04 / STACK`, `05 / CONNECT`
- Arched hero portrait that decodes into flowing binary/alphanumeric glyphs: a cursor lens, the `[ 01 MATRIX ]` toggle and an intro sweep, throttled to 24 fps
- Monospace character-scramble micro-interactions, blueprint hairlines with corner crosshairs, and a lazy three.js backdrop
- `Motion: On / Off` toggle; `prefers-reduced-motion` is respected
- Lighthouse (production build): 100 / 100 / 100 / 100 on desktop, 95+ performance on mobile
- SEO and agent discovery: JSON-LD `Person`, a generated OG card, `robots.txt`, `sitemap.xml` and `llms.txt`

## Editing content

All copy, metrics, roles, projects and certifications live in **`src/data/catalogue.json`**. Keep `public/llms.txt` in sync when you change it.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000 (this machine uses: npx next dev -p 3123)
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new>, import the repo, and keep the defaults (Framework: Next.js, Root Directory: `/`). No environment variables are needed.
3. Deploy. Canonical URLs, OG tags, `robots.txt` and `sitemap.xml` pick up the production domain automatically via `VERCEL_PROJECT_PRODUCTION_URL`.
