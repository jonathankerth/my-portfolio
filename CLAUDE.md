# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server (default http://localhost:3000)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint (`next/core-web-vitals` via `.eslintrc.json`; `eslint.config.js` defines a stricter airbnb-based config but is not what `next lint` runs)

There are no tests in this repo. Don't claim test coverage; if a change needs verification, run `npm run dev` and exercise the affected section in a browser.

## Architecture

Single-page Next.js **Pages Router** site. The entire site lives in `src/pages/index.jsx` (~26 KB) — Hero, About, Resume, Projects, Tech Stack are all anchor-linked `<Section id="...">` blocks inside one component. Navigation is in-page scroll, not Next routing. The `featuredProject`, `techStackSections`, and social link arrays are inlined in this file; that is the source of truth for portfolio content. Edit content there, not by creating new pages or data files.

`src/pages/_document.js` contains an **inline pre-paint script** that reads `localStorage.theme` and sets `html.dark` before React hydrates — this prevents a light/dark flicker. The same logic is mirrored at runtime by `src/components/useTheme.js`. If you change the storage key or class strategy, update both places or you will reintroduce the flicker.

`src/components/SPALayout.jsx` is the layout wrapper (navbar, progress bar, footer, back-to-top button). Load any new heavy visual via `next/dynamic` with `ssr: false`, and skip it for `prefers-reduced-motion`, `saveData` and slow connections.

Styling is **Tailwind with `darkMode: 'class'`**. Global rules (CSS variables `--bg-base` and `--fg-base`, scrollbar theming, background gradients, the CSS-only scroll progress bar) live in `globals.css` at the repo root (not in `src/`).

**Scroll smoothness is deliberate.** Don't add scroll-triggered entrance animations, `backdrop-blur`, always-running canvases, per-frame scroll listeners, or hover effects that move or resize things (Chrome applies hover when scrolling stops, which reads as a jump). Use `IntersectionObserver` for scroll-dependent state.

`next.config.js` allow-lists four remote image hostnames (`api.checklyhq.com`, three S3 buckets) and sets immutable cache headers for static assets plus a strict set of security headers. Adding images from a new host requires adding that host to `remotePatterns`.

This is a JS project with `jsconfig.json` (`allowJs`, `checkJs: false`) — there is no TypeScript checking. Components use `.jsx` for React files and `.js` for non-JSX modules; follow that split.

## Resume

`public/resume/index.html` and `public/resume/styles.css` are the resume. **Edit only those two files.** The PDF (`public/Jonathan-Gallardo-Kerth-Resume.pdf`), the homepage preview (`public/resume/preview.png`) and `scripts/resume.hash` are generated from them.

- Committing a change to the resume runs `.githooks/pre-commit`, which rebuilds the generated files and adds them to the commit. It stops the commit if the resume isn't exactly one page. `npm install` turns the hook on. `npm run resume` runs the same step by hand (needs a Mac with Chrome).
- `npm run build` fails if the generated files don't match the HTML, so an out-of-date PDF can't be deployed.
- Never invent or inflate facts. Jonathan is careful about ownership words (built, helped build, developed features for). Ask him when unsure. No em dashes.
- When facts change, his LinkedIn and GitHub profile README need the same change.

## Conventions worth knowing

- The pre-paint theme script in `_document.js` and `useTheme.js` are paired — change them together.
- Adding a section: add a new `<Section id="...">` block in `index.jsx` and add `{ href: '#id', label: '...' }` to `navLinks` in `Navbar.jsx`. The Navbar's scroll-spy observes section IDs directly.
- Deploys to Vercel; `@vercel/analytics` only mounts when `NEXT_PUBLIC_VERCEL_URL` is set (i.e. on Vercel, not locally).
