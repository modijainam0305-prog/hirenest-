# HireNest Global — Next.js

Next.js 16 (App Router) + React 19 + Tailwind CSS v4 version of the HireNest Global site,
migrated from the Lovable / TanStack Start project in `../hirenest-`.

## Run

```bash
npm install
cp .env.example .env.local   # fill in EmailJS keys (optional: defaults are built in)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Structure

| Path | What it is |
| --- | --- |
| `src/app/layout.tsx` | Root layout: `<html>`, SEO defaults, fonts, nav/footer, loading screen, smooth scroll |
| `src/app/<route>/page.tsx` | One per URL: sets page metadata and renders the view |
| `src/app/not-found.tsx`, `src/app/error.tsx` | 404 and error screens |
| `src/views/*Page.tsx` | Page content (client components with animations) |
| `src/components/site/` | Site components (Navigation, Footer, EarthHero 3D globe, WorldMap, …) |
| `src/components/ui/` | shadcn/ui kit |
| `src/lib/seo.ts` | Shared metadata helper and site URL |
| `src/lib/emailjs.ts` | EmailJS IDs (from `NEXT_PUBLIC_EMAILJS_*` env vars) |
| `public/assets/` | Images and textures, served at `/assets/...` |

## Adding a page

1. Create `src/views/NewPage.tsx` (start it with `"use client";` if it uses hooks or animations).
2. Create `src/app/new-page/page.tsx` that exports `metadata` (via `pageMetadata`) and renders the view.
3. Add the link to `links` in `src/components/site/Navigation.tsx`.
