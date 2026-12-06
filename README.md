# Griffin Ventures Web Platform (Phase 1)

Student-led Model United Nations organization based in New Delhi (founded 2023 by Nayan Bansal).

## Architecture

- **Framework:** Next.js 15 (App Router), TypeScript strict, Tailwind CSS.
- **Motion:** Lenis smooth scroll + GSAP ScrollTrigger for scroll-bound timelines; Framer Motion for drawers, modals, tabs, and layout transitions.
- **CMS-Ready Data Layer:** All content lives in `/src/types/cms.ts` and `/src/data/*.ts`, accessed strictly through `/src/lib/cmsService.ts`.

## Content & Photo Workflow

1. **Images (`/public/assets/photos/`):** Drop real JPEG/PNG photographs in `public/assets/photos/`. During `npm run prebuild`, `scripts/prebuild-images.mjs` uses `sharp` to output AVIF and WebP variants at `640`, `1280`, and `2400` widths into `public/assets/optimized/` for `<picture>` rendering in `ImageSlot`. Missing photos render flat wine frames with shot descriptions.
2. **Placeholder Audit:** Run `npm run seed:report` (or `npm run audit:content`) to list every remaining `seed: true` / `placeholder` item across `/src/data/`.
3. **India Map Geometry:** `scripts/build-india-map.mjs` generates simplified Natural Earth India geometry via `d3-geo` and computes the Delhi-to-Siliguri haversine straight-line distance (`1,121 km`) at build time.

## Deployment & Phase 2 Note

- **Phase 1 (GitHub Pages):** Configured for static export (`output: "export"`, `basePath`, `trailingSlash: true`). Set `NEXT_PUBLIC_INQUIRY_ENDPOINT` (Formspree or Google Apps Script URL) in GitHub repository Variables before building; without it, the inquiry form provides a clearly labeled WhatsApp fallback link.
- **Phase 2 (`/admin`):** Dynamic authentication, database writes (Supabase / Prisma / Postgres), and live CRUD management in `/admin` require a Node/Serverless runtime host such as Vercel rather than static GitHub Pages.
