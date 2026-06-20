# Deploying HERON — "Building The Future"

The app is a standard Next.js 14 project (App Router). It builds clean and is
ready for Vercel. No environment variables are required for the current demo.

## Option A — Vercel CLI (fastest, from this folder)

The CLI isn't installed and there's no cached login, so run these yourself.
In Claude Code you can prefix with `!` to run them in-session:

```bash
# 1. one-time auth (opens browser / emails a code)
! npx vercel login

# 2. deploy a preview (links the project the first time — accept defaults)
! npx vercel

# 3. promote to production (gives the public URL to share in the pitch)
! npx vercel --prod
```

Framework preset: **Next.js** (auto-detected). Build command `next build`,
output handled automatically. Node 20.x.

## Option B — Git + Vercel dashboard (recommended for ongoing work)

```bash
# create a repo (gh CLI)
! gh repo create heron-future --private --source . --push
```

Then on vercel.com → **Add New Project** → import `heron-future` → Deploy.
Every push to `main` ships a production build; PRs get preview URLs.

## Custom domain

In Vercel → Project → Settings → Domains, add the client domain (e.g. a
`demo.heronsa.gr` subdomain) and point DNS as Vercel instructs.

## Environment variables (when wiring beyond the demo)

| Var | Used by | Notes |
|-----|---------|-------|
| `RESEND_API_KEY` (or SMTP) | `/api/inquiry` | send the contact/quote/job emails |
| `SANITY_PROJECT_ID` / `SANITY_DATASET` / `SANITY_API_TOKEN` | CMS (next phase) | when content moves to Sanity |

## Pre-flight (already green)

- `npm run build` ✓  (Next 14.2.35, 17 routes, all project pages SSG)
- First-load JS ~149 kB on the journey; Three.js stays in lazy chunks
- `/api/inquiry` validates and returns `{ ok }`
- Bilingual GR (default) / EN; `prefers-reduced-motion` respected
