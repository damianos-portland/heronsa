# HERON S.A. — Building The Future

A cinematic, scroll-driven WebGL experience for HERON Construction S.A. — engineered to be the benchmark construction/infrastructure website in Europe (Awwwards / FWA / CSS Design Awards target).

> **Full creative + technical spec:** [`docs/MASTER-BLUEPRINT.md`](docs/MASTER-BLUEPRINT.md)
> *(UX strategy, creative direction, IA, all 11 scenes, Three.js architecture, animation system, DB schema, CMS, admin, folder structure, SEO, roadmap.)*

## Stack
Next.js 14 (App Router) · TypeScript · React Three Fiber + drei + postprocessing · GSAP · Lenis · Framer Motion · Zustand · Tailwind.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## What's built (Phase 0)
- **Single persistent WebGL canvas** with a scroll-driven camera dolly (`components/canvas/CameraRig.tsx`).
- **Scene 01 — Blueprint:** custom shader grid (infinite, distance-faded, energy pulse), drifting technical drawings, self-rotating landmark wireframe.
- **Scene 02 — Foundations:** instanced concrete footings + steel columns + rebar that assemble on scroll; DOM stat pillars with count-up.
- **Two-speed UX:** SSR'd semantic DOM content (SEO/a11y) over the canvas; `prefers-reduced-motion` disables immersive WebGL.
- **Chrome + construction gauge** (scroll progress as a survey-staff rail).
- Authentic, scraped HERON content in `content/` (history, stats, ISO).

## Next phases
See the roadmap in the Master Blueprint — Scenes 03–11, `/projects/[slug]` digital twins, Live Construction Center, Certifications Vault, Sanity CMS + admin dashboard.

## Content notes
Founded **1991** by Giorgos Charalambopoulos (not 1981). Items marked ⚠ in the blueprint (management names, ISO certificate numbers, contractor class, project media) need client onboarding.
