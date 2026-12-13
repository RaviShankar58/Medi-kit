# BasicKit website

A single-page showcase site for BasicKit: first-aid kits for Indian institutions, kept stocked, in date and inspection-ready through scheduled refills, expiry alerts and compliance reports. It speaks to buyers: the problem, how refills work, the kits and the team behind them.

This is the `web-frontend/` folder of the BasicKit repo. The WhatsApp bot (Kit Assistant) lives in [`../backend/`](../backend/); see the [root README](../README.md) for how the two fit together.

The site is **frontend only**. It has no server, database or form storage, and it makes no calls to the backend. Every "get in touch" action opens WhatsApp, email or the phone dialler with a pre-filled message. The WhatsApp chat goes to the bot's number with `KIT-HOME01` pre-filled, which starts the bot's demo kit flow.

Project rules and specifications live in [`DOCs/`](DOCs/):

- `AGENTS.md`: engineering rules
- `Technical requirement.md`: the stack baseline
- the website PRD (PDF)
- `Backend-PRD.md`: the backend that may be integrated later
- `CURRENT_PROGRESS.md`

## Stack

React 19 · TypeScript (strict) · Vite 8 · Tailwind CSS v4 · shadcn/ui on Base UI (button, sheet, tabs) · lucide-react · Vitest + Testing Library · ESLint + Prettier. The site deploys as static files to Cloudflare Pages.

There is no animation library. Motion is CSS only: transitions and keyframes, plus one shared `IntersectionObserver` for scroll reveals.

## Scripts

Run these from `web-frontend/`.

| Command                           | What it does                                                          |
| --------------------------------- | --------------------------------------------------------------------- |
| `npm run dev`                     | Dev server at http://localhost:5173                                   |
| `npm run build`                   | Type-check, client build, SSR build, then prerender `dist/index.html` |
| `npm run preview`                 | Serve the production build locally                                    |
| `npm run lint`                    | ESLint                                                                |
| `npm run format` / `format:check` | Prettier (with Tailwind class sorting)                                |
| `npm run typecheck`               | `tsc -b`                                                              |
| `npm test` / `npm run test:run`   | Vitest, watch mode / single run                                       |

Use Node 22.12 or later. CI and Cloudflare use the version in `.node-version`.

## How the build works

`npm run build` does a normal Vite client build, then a server build of `src/entry-server.tsx`. Next, `scripts/prerender.mjs` renders `<App />` to HTML and injects it, along with the JSON-LD structured data, into `dist/index.html`. The browser then hydrates that HTML (`src/main.tsx`).

As a result, crawlers and first paint get real content, with no server at runtime. Components must therefore render deterministically: do not read `window` or `document`, or use dates or random values, during render.

## Project structure

```text
src/
  app/App.tsx                 shell: skip link, header, <main>, footer
  pages/HomePage.tsx          section order for the single page
  features/<section>/         one folder per page section (components/, types.ts, index.ts, tests)
  data/<section>.ts           typed content for each section: edit copy here, not in JSX
  components/ui/              shadcn/ui primitives (project-owned source)
  components/layout/          SiteHeader, MobileNav, SiteFooter
  components/shared/          Section, SectionHeader, Reveal, GlassCard, IconTile, Aurora, SourceNote, Logo, WhatsAppIcon
  config/site.ts              brand name, contact details, section ids, navigation
  lib/                        contact link builders, scroll-reveal observer, structured data, cn()
  hooks/                      useScrolled, useActiveSection, useRevealRef, usePrefersReducedMotion
  styles/globals.css          design tokens, glass utilities, motion, reveal CSS
  types/content.ts            shared content types (SourceRef, FaqItem, EnquiryIntent)
  entry-server.tsx            build-time render used by scripts/prerender.mjs
public/                       favicon, robots.txt, _headers (Cloudflare Pages)
```

## Design system

- **Colour.** The brand is first-aid green: ISO 7010 E003, a white cross on green. Never use a red cross; the emblem is protected in India under the Geneva Conventions Act, 1960. Components use the semantic tokens in `globals.css`, not hex values. Kit status colours (success, warning, alert) always come with a text label or icon.
- **Glass.** Use the utilities `glass`, `glass-strong`, `glass-subtle`, `glass-tint` and `glass-dark`. Each one:
  - falls back to an opaque surface where `backdrop-filter` is unsupported, or when the user prefers reduced transparency
  - uses a lighter blur on phones

  Place `<Aurora>` glows behind glass so it has colour to refract.

- **Motion.** `<Reveal>` fades content in on scroll. Above-the-fold content uses `animate-fade-up` instead, so the LCP is never delayed. Nothing is hidden when JavaScript is missing. `prefers-reduced-motion` turns all motion off.
- **Hero WhatsApp demo.** A phone drawn in HTML/CSS plays two scripted flows (order a kit; scan a kit's QR and order a refill). The script is data in `src/data/hero.ts`; `src/features/hero/timeline.ts` turns it into screens, and a small timer hook advances it. It autoplays only after hydration, pauses off screen and in hidden tabs, has a pause button and step buttons, and stays still (showing the whole flow) for reduced motion and in the prerendered HTML.
- **Type.** The system font stack: SF Pro on Apple devices, Segoe UI or Roboto elsewhere, with Devanagari fallbacks ready for Hindi. Nothing is downloaded.

## Editing content

Copy, kits, statistics and contact details are typed data in `src/data/*.ts` and `src/config/site.ts`. Every statistic or legal claim must carry a `SourceRef`, which renders as a visible "Source:" line.

**Before launch, replace these placeholders:**

- the phone number, WhatsApp number and email in `src/config/site.ts`
- the legal name, GSTIN and address, which are hidden while `null`
- the logo (`src/components/shared/Logo.tsx`, `public/favicon.svg`)
- the social share image, and the canonical URL and sitemap once the domain is known

## Deployment (Cloudflare Pages)

| Setting           | Value                |
| ----------------- | -------------------- |
| Root directory    | `web-frontend`       |
| Build command     | `npm run build`      |
| Output directory  | `dist`               |
| Production branch | `main`               |
| Node version      | from `.node-version` |

GitHub Actions (`.github/workflows/ci.yml` at the repository root, running in `web-frontend/`) runs lint, the format check, type-check, tests and the build on every pull request and every push to `main`. Cloudflare Pages Git integration handles preview and production deploys.

Security and cache headers are in `public/_headers`; check them on the deployed site. A Content Security Policy is not set yet; add one once the third-party origins (analytics, maps) are decided.
