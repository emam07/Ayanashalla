# Project Context — `ayanshala`

> Purpose of this doc: give a future Claude session full context on this repo without re-exploring it. Read this first.

## What this site is

- **Client / domain:** An **architecture company** website. Built by the user (contract dev) for the client — second architecture-firm project of theirs.
- **Aesthetic reference:** [hba.com](https://hba.com/) — high-end architecture firm site. Same tier of polish, different identity.
- **Pivot 2026-05-16:** The door-reveal landing concept was tried and rejected by the user ("not looking good bad it is let it be remove that"). Replaced with a conventional but **image-heavy, animation-rich multi-page site** — full-bleed hero, scroll-triggered reveals, working Work / Studio / Journal / Contact pages.
- **Out of scope:** the `Order` component — ignored, never built. Door reveal is also dead, do not resurrect without explicit go-ahead.

## Snapshot

- **Name:** `ayanshala` (Next.js project)
- **Stack:** Next.js `15.5.4` (App Router) · React `19.1.0` · Tailwind CSS `v4` · JavaScript (no TypeScript) · ESLint `v9` flat config
- **Path alias:** `@/*` → repo root (e.g. `@/components/order` = `./components/order`)
- **Working dir:** `F:\AYAANASHALA\ayanshala`
- **Git:** local branch `master`; remote `main` is the default for PRs; no remotes configured yet (`git remote -v` is empty). Only one commit so far: `6a4c7bd Initial commit from Create Next App`.
- **Scripts:** `npm run dev` · `npm run build` · `npm start` · `npm run lint`

## Directory layout

```
ayanshala/
├── app/
│   ├── layout.js               # RootLayout: Geist + Geist Mono + Fraunces fonts, brand metadata, mounts <Nav/> and <Footer/>
│   ├── page.js                 # /  — renders <Home/>
│   ├── globals.css             # Tailwind v4 + palette CSS vars + @theme wiring + reduced-motion guard
│   ├── not-found.js            # 404
│   ├── favicon.ico             # still default Next.js — replace with logo-derived favicon later
│   ├── work/
│   │   ├── page.js             # /work — project grid (all 6 projects)
│   │   └── [slug]/page.js      # /work/<slug> — project detail; generateStaticParams pre-renders all
│   ├── studio/page.js          # /studio — about, team, practice, recognition
│   ├── journal/page.js         # /journal — essay list (4 placeholder posts, non-navigating)
│   └── contact/page.js         # /contact — studio info + non-functional contact form
├── components/
│   ├── logo.js                 # SVG mark (house silhouette + doorway) + Fraunces wordmark
│   ├── nav.js                  # client; fixed; transparent over dark hero pages, opaque elsewhere; mobile sheet
│   ├── footer.js               # ink-bg footer with studio info
│   ├── reveal.js               # client; framer-motion whileInView fade-up wrapper
│   ├── home.js                 # server; composes HomeHero + manifesto + selected work + studio teaser
│   └── home-hero.js            # client; full-bleed ken-burns hero with staggered headline reveal
├── lib/
│   └── projects.js             # 6 sample projects (data + helpers)
├── docs/PROJECT_CONTEXT.md     # this file
├── public/                     # empty after starter-asset purge — drop /projects/<slug>/*.jpg here later
├── next.config.mjs             # remotePatterns for picsum.photos + images.unsplash.com
├── eslint.config.mjs           # extends next/core-web-vitals
├── jsconfig.json               # @/* → repo root
├── postcss.config.mjs          # @tailwindcss/postcss
├── package.json                # deps: next, react, framer-motion; dev: tailwindcss v4, eslint
└── README.md                   # still default Next.js boilerplate — rewrite later
```

## Current state of the code

### `app/layout.js`
Default `create-next-app` output. Loads Geist Sans + Geist Mono via `next/font/google`, exposes them as CSS vars (`--font-geist-sans`, `--font-geist-mono`), and wraps `{children}` in `<body className="… antialiased">`. Metadata is still the placeholder `title: "Create Next App"`.

### `app/page.js` — **broken**
The original Next.js starter marketing page was deleted. The new file (12 lines) reads:

```jsx
import Image from "next/image";
import Hoome from "../components/home";
import Order from "@/components/order";

export default function Home() {
  return (<div>
    <Hoome/>
    </div>
  );
}
```

Problems:
1. **`components/home` does not exist** → import fails → page won't compile.
2. **`components/order` does not exist** → same.
3. `Image` is imported but unused.
4. `Order` is imported but never rendered.
5. Component variable name is `Hoome` (probable typo of `Home`, but `Home` is taken by the page itself — pick a clearer name like `HomeSection` or rename the page export).

### `app/globals.css`
Tailwind v4 setup (`@import "tailwindcss";`). Defines `--background` / `--foreground` CSS vars with a `prefers-color-scheme: dark` override, and exposes them to Tailwind theme via `@theme inline`. Body font-family currently hardcoded to `Arial, Helvetica, sans-serif` — note this overrides the Geist font wiring from `layout.js`.

### Config files
- **`next.config.mjs`** — empty default.
- **`jsconfig.json`** — only configures the `@/*` path alias. No `baseUrl`, no other compiler options.
- **`eslint.config.mjs`** — flat config, extends `next/core-web-vitals`, ignores `node_modules`, `.next`, `out`, `build`, `next-env.d.ts`.
- **`postcss.config.mjs`** — single plugin: `@tailwindcss/postcss`.

## Git state

- Branch: `master` (note: PRs target `main`).
- Modified (unstaged): `app/page.js` (the broken rewrite above; the original starter is still in commit `6a4c7bd`).
- Untracked: `components/` and `docs/` (both empty until now).

## Where to begin next session

1. **Build the door-reveal landing.** That is the actual first task. Plan it before coding — see "Door-reveal: implementation notes" below.
2. **Create `components/home.js`** as a default export so `app/page.js` compiles. The first version of this component is the door scene + reveal.
3. **Drop the `Order` import** from `app/page.js` (the component is on hold). Also drop the unused `Image` import.
4. **Cleanup as you go:**
   - Remove the hardcoded `font-family: Arial …` in `globals.css` body so the Geist fonts wired in `layout.js` actually apply (architecture sites benefit from a real typeface).
   - Update `metadata.title` / `description` in `layout.js` to the real brand once we have copy.
5. **Lint check:** `npm run lint` will flag unused imports.

## Brand kit (locked, 2026-05-16)

User delegated brand decisions to Claude. These were proposed and (assumed) approved:

- **Brand name:** **Ayaanashala** (note: differs from folder `ayanshala`, which is just the project codename). The `-shala` (Sanskrit: hall/abode) suffix is the brand anchor.
- **Tagline:** **"Of land, light, and lineage."** Quieter alternate: "Architecture of place."
- **Palette** (CSS vars):
  - `--bone` `#F2ECE0` — page background (warm ivory / lime plaster)
  - `--ink` `#171411` — primary text (warm near-black, not pure black)
  - `--stone` `#736B5E` — secondary text, hairlines, borders
  - `--terracotta` `#B4593A` — the single accent; use sparingly (hover, CTAs, door handle)
  - `--shadow` `#1F2A3B` — deep section blocks / footer
- **Type:**
  - Display: **Fraunces** (Google Fonts, variable, optical sizing) — firm name, headlines, project titles
  - Body: **Geist Sans** (already wired in `layout.js`)
  - Mono: **Geist Mono** — project codes, dates, dimensions
- **Logo:**
  - Mark: minimal monoline — square with a low triangular gable on top (reduced "house"), enclosing a quiet `A`. Single-weight stroke. Reads small and large.
  - Wordmark: `ayaanashala` set lowercase in Fraunces with tight tracking. Lowercase reads more architectural than caps.
  - Delivered as SVG, color via `currentColor`.

## Door-reveal: KILLED

Built once, rejected on first view ("not looking good"). All door-reveal code removed (`door-scene.js`, the sessionStorage flag, `Home` orchestrator). Do not bring it back without explicit user request.

## Build status (v2 — full multi-page site, shipped 2026-05-16)

### Pages (`app/`)
- `/` — full-bleed ken-burns hero (dark image, brand mark + tagline overlaid, scroll cue + "now on site" featured-project chip), then manifesto, then offset selected-work grid (4 projects), then ink-bg studio teaser.
- `/work` — 3-column project grid, hover scale on covers, reveal-on-scroll cards.
- `/work/[slug]` — full-bleed hero with project image, summary + meta table (location/year/status/area/client/typology), alternating image+narrative blocks, "next project" handoff link at bottom. Pre-rendered for all 6 projects via `generateStaticParams`.
- `/studio` — manifesto headline, full-width studio photo, parallel Practice + Team lists, Recognition / Lectures / Press strip.
- `/journal` — 4 placeholder essays (article cards, NOT links — individual essay routes don't exist yet).
- `/contact` — studio address/email/phone/hours + working contact form (submits client-side to "thank you" state; no backend wired).
- `/not-found` — themed 404.

### Components (`components/`)
- `nav.js` (client) — `fixed top-0 z-40`, transparent over `/` and `/work/<slug>` heroes (becomes opaque on scroll > 8px), opaque elsewhere. Active link highlighted terracotta. Mobile menu = fullscreen bone sheet with staggered link reveal.
- `footer.js` (server) — ink-bg, wordmark + tagline, studio address, contact links, COA · IIA marker.
- `home-hero.js` (client) — `min-h-screen`, **two looping `<video>` backgrounds that crossfade** (`/hero-1.mp4` and `/hero-2.mp4` from `/public/`). Each holds 15s, fades over 2.4s, then swaps. Autoplay + muted + playsInline; both pause if OS has `prefers-reduced-motion`. Picsum hero image is the `poster` fallback when files aren't present. Staggered headline reveal (label/headline/tagline at 0.4s / 0.6s / 0.95s), pulsing scroll cue.
- `home.js` (server) — composes hero + manifesto + selected-work + studio teaser. Offset grid (alternating cards y-translated for rhythm).
- `reveal.js` (client) — `whileInView` fade-up wrapper, used everywhere for scroll-triggered reveals.
- `logo.js` (server) — `<Logo variant="mark" | "wordmark" | "full" />`. Mark = single SVG of a house silhouette with a doorway carved in. Uses `currentColor`.

### Data (`lib/projects.js`)
6 hand-written sample projects across Residential / Hospitality / Cultural / Civic, geographically spread (Jodhpur, Alibaug, Auroville, Varanasi, Mumbai, Spiti). Each has `cover`, 3 gallery `images`, `summary`, and a 3-paragraph `description` array. Export `getProject(slug)` helper.

### Images
- Placeholder cover/gallery URLs come from `picsum.photos` with stable seeds and `?grayscale`. Seeds are namespaced (`ayaana-<project>-<n>`) so the same seed always returns the same photo.
- `next.config.mjs` allows `picsum.photos`, `fastly.picsum.photos`, and `images.unsplash.com` for `next/image`.
- **Swap with real photography** by dropping files in `/public/projects/<slug>/cover.jpg` etc and changing the URLs in `lib/projects.js`.

### Visual language
- Bone background, ink text, stone for secondary text, terracotta as the single accent (used on hover and active nav). Shadow = deep navy for inset blocks.
- Fraunces (display) for everything wordmark-y; Geist Sans for body; Geist Mono for tiny tracked-out caps labels.
- All headlines are lowercase Fraunces.
- Tiny labels use `text-[10px] uppercase tracking-[0.4em]` consistently across pages.

### Build verification
- `npm run build` ✓ compiles in ~10s, generates 15 static pages including the 6 project detail routes. No errors.
- Route weights: `/` 151 kB First Load JS, others 102 — 150 kB. framer-motion is the dominant chunk.
- ⚠️ Still ESLint warning about `@typescript-eslint/parser` (eslint-config-next looks for TS). Harmless — does not block build.
- ⚠️ Not opened in a real browser by Claude — user must run `npm run dev` and walk through it.

## Known follow-ups

- **Real photography.** All images are picsum.photos placeholders (random grayscale). Replace with real architecture photos: drop into `/public/projects/<slug>/` and update URLs in `lib/projects.js`. Same for the hero image, studio teaser, studio interior, and journal post images.
- **Journal essay routes.** `/journal` lists 4 posts but they are not links — `/journal/[slug]/page.js` doesn't exist yet. Build when the user gives essay content.
- **Contact form.** Form is purely client-side; on submit it flips to a "thank you" state, but nothing is sent anywhere. Wire to a backend (resend, formspree, an API route) when the client has an inbox.
- **Real brand copy.** Tagline, manifesto, project descriptions, team names, addresses, recognition list, etc. are all placeholders Claude wrote. User to validate / replace with the client's actual material.
- **Favicon.** Still default Next.js — derive from the logo mark.
- **README.** Still create-next-app boilerplate — rewrite once the site stabilizes.
- **ESLint TS-parser noise.** `eslint-config-next` errors on `Cannot find module 'typescript'`. Harmless (build passes). Silence by `npm i -D typescript`, or trim the config.
- **Animation polish.** Hero ken-burns is linear over 24s — could ease. Reveal stagger could be tightened. Project-card offset rhythm could be more dramatic on `/work`. All open for taste-pass once user reacts.

## Build plan (already executed — kept for reference / re-runs)

1. `npm i framer-motion`.
2. `app/layout.js`: Fraunces via `next/font/google`, expose as `--font-display`. Metadata → Ayaanashala + tagline.
3. `app/globals.css`: drop Arial override; palette vars wired via `@theme inline` (`--color-bone`, `--color-ink`, `--color-stone`, `--color-terracotta`, `--color-shadow`).
4. `components/logo.js` — SVG mark + wordmark, `currentColor`.
5. `components/door-scene.js` — full-viewport SVG facade, centered door, wordmark, "click to enter" prompt. Client component.
6. `components/home.js` — sessionStorage orchestrator; renders DoorScene or Hero based on phase.
7. `app/page.js`: drop unused `Image` import, drop `Order` import. Render `<Home />` only.
8. Manual test: `npm run dev`, click door, confirm reveal; reload (sessionStorage persists) → skips door; close tab + reopen → replays. Test with reduced-motion OS setting on.

## What we know about the reference site (hba.com)

User-provided polish reference. Not yet inspected by Claude in this session — fetch it before doing finer art-direction calls. User wants comparable *tier of polish*, with the door reveal as our clear differentiator.

## Conventions observed so far

- App Router (not Pages Router).
- JavaScript, not TypeScript.
- Tailwind v4 utility classes (no `tailwind.config.js` — v4 reads from `@theme` in CSS).
- Default-exported React components.
- Path alias `@/` from repo root is available; relative imports also used in `page.js`. Pick one style going forward.
