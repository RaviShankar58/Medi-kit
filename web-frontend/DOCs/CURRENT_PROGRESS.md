# Current Project Progress

> This file is the single concise status record for the project. AI coding agents must update it **only when the user explicitly requests a progress/status update or asks to record progress**. Do not update it automatically after routine coding tasks.

- **Updated:** 2026-11-29
- **Overall status:** In progress
- **Current milestone:** All sections built and reviewed; founder/legal sign-off and launch setup pending

## Completed

- [x] Requirements read: website PRD, `Technical requirement.md` (treated as the README baseline), Backend PRD (reference only), AGENTS.md.
- [x] Competitor research (10 sites: Alsco, Cintas, First Aid Only, Reliance Medical, Safety First Aid, St John UK/VIC/NSW, VMEDO, Apollo). Finding: no Indian provider of scheduled first-aid refills was found.
- [x] Fact-check of the PRD's statistics and legal claims (see Key decisions).
- [x] Vite + React 19 + strict TypeScript 6.0 project at the repo root (`FM/`). Tailwind v4, shadcn/ui on Base UI (button, sheet, tabs, accordion, badge), lucide-react, ESLint, Prettier, Vitest.
- [x] Foundation: design tokens and glass utilities, CSS scroll-reveal, shared components, header/footer, contact link builders, build-time prerender with hydration, `public/_headers`, robots.txt, favicon, CI workflow, root `README.md`.
- [x] All 13 sections in `src/features/*`, in PRD order: Hero, Problem, How it works, Kits, Services, Industries, Platform, Market (`#investors`), Business model, Team, Work with us, FAQ, Contact.
- [x] **Business model** section built: recurring loop diagram + steps, go-to-market, why it compounds, roadmap Phases 1–3 (status in text), investor CTA (WhatsApp/email). No money figures (enforced by a test).
- [x] Review of all 12 agent-written sections (code quality, a11y, SSR determinism, responsive, content vs fact-check). Fixes applied, mainly:
  - copy that overstated what is built (automated alerts, web sign-in, "compliant" without a source) or contradicted other sections ("every quarter" vs 3–4 visits a year)
  - legal wording: OSH Code s.24, Rule 54 scope, Supreme Court 2024 order cited, FirstAid does not certify compliance
  - a11y: heading levels, invalid `dl`, duplicate link names, screen-reader noise in mockups
- [x] Legal citations consolidated in `src/data/legalSources.ts` (used by Industries, Kits, Market, FAQ).
- [x] FAQPage JSON-LD built from `src/data/faq.ts` (`src/lib/structuredData.ts`), plus Organization.
- [x] Site-wide fixes found in browser checks:
  - `cn()` dropped the custom `text-title`/`text-lead`/`text-display` sizes, so all section headings rendered at body size. Fixed in `src/lib/utils.ts` (`createCn` with font-size extension); shadcn primitives now import `cn` from `@/lib/utils`.
  - Aurora glows widened the mobile layout viewport (664px at 360px), so the page loaded zoomed out. Fixed with `overflow-x-clip` on `Section`.
  - Smart QR Kit card used `glass-dark` on a light section (grey, low contrast). Now a solid dark surface.
  - Button focus ring raised from 50% to full opacity.

## In progress

- None.

## Pending

- [ ] Founder/lawyer sign-off on content (see Blockers/risks).
- [ ] Lighthouse/PageSpeed run and a real-device mobile check.
- [ ] Optional: Playwright smoke tests (not installed).
- [ ] Before launch, replace the placeholders in `src/config/site.ts`: phone, WhatsApp number, email, legal name, GSTIN, address. Also the logo and favicon, the OG image, and the canonical URL and sitemap once the domain is known.
- [ ] Legal pages (privacy, terms, refund) and a cookie banner. A banner is only needed if analytics are added.
- [ ] Initialise git and connect GitHub and Cloudflare Pages (not done; no commits made).
- [ ] Optional polish: Smart QR card leaves empty space at 1440px (stretched beside the Annexure card); hero "Refill requested" chip overlaps the kit card header.

## Blockers/risks

- Founder decisions still open (PRD Q1–Q12): launch-focus segment (`focus` is false for all industries), whether to publish prices (`showIndicativePrices` in `src/data/kits.ts`), visit-charge wording, brand assets and contact details, geography.
- Content to confirm with the founder:
  - Expiry and low-stock alerts are promised (hero, services, FAQ), but the Backend PRD lists automated alerts as not built. OK only if sent manually today.
  - "Pay only for what is used" sits beside the kit price ranges; visit charges undecided.
  - Team claims (3+ MBBS, 5+ "IIT-trained" engineers) are headline figures without documentation.
  - Partner "monthly compliance reports" vs quarterly for clients; FAQ "GST invoice" vs Platform listing GST invoices as "coming next"; "running in pilot, as of November 2026" vs Backend PRD; "no organised provider" reads close to a first-mover claim.
  - Services: "tracked delivery", "site assessment", "installed on site".
  - The investor deck offered on the site still contains the removed market figures; correct it before sending.
- Legal review needed (**all legal and statistical content needs lawyer/founder sign-off**):
  - FAQ "we do not sell medicines online" vs cash-on-delivery orders in the WhatsApp chat (Drugs and Cosmetics Act).
  - Rule 54 is a central rule; most private factories follow state rules.
  - Supreme Court citation (Bachpan Bachao Andolan v. UoI, WP(C) 558/2019, order 24 Sep 2024) found by web search; link resolves.
  - Unverified citations: MoE guidelines para 5.10(b), NDMA 2016, Maharashtra S&E Act s.20, NBC 2016 Annex E-4(f).
  - Una school audit 13% figure: measure unclear, no Amar Ujala URL. UDISE+ 1.37 lakh UP schools: re-verify.
- Source links: MoE school-safety PDF returns 404 (shown without a link); ILO (403) and India Code (timeout) refuse automated checks, need a browser check.

## Validation (2026-11-29)

- `npm run lint`: pass
- `npm run format:check`: pass
- `npm run typecheck`: pass
- `npm run test:run`: pass (19 files, 70 tests)
- `npm run build`: pass. Initial JS 562 KB / 165 KB gzip (target ≤200 KB gzip); CSS 18 KB gzip; prerendered HTML 389 KiB / ~49 KB gzip.
- Headless Chrome on the production build at 360/768/1024/1440: no horizontal overflow, no console or hydration errors; all reveal content shows with motion on and off. Screenshots reviewed for hero, kits, investors, business model, contact, platform.
- Lighthouse, real-device and screen-reader checks: **not run**

## Next action

1. Founder and lawyer review the content items under Blockers/risks; apply their decisions.
2. Run Lighthouse on the production build and check on a real phone.
3. Set up git, GitHub and Cloudflare Pages once authorised.

## Key decisions

- Frontend-only static site; contact actions hand off to WhatsApp, email or phone (no forms, nothing stored).
- **Static prerender at build time** (Vite SSR build plus a script) for SEO and LCP; still deploys as static files to Cloudflare Pages. Components must render deterministically.
- TypeScript is pinned to ~6.0, because typescript-eslint doesn't support TS 7 yet. ESLint is used instead of the template's oxlint.
- **Fonts:** system font stack (SF on Apple, with Devanagari fallbacks). No web fonts.
- **Animation:** CSS only, with no Motion library. Respects `prefers-reduced-motion`. Glass falls back for `prefers-reduced-transparency` and for browsers without `backdrop-filter`.
- `cn()` comes from `@/lib/utils` everywhere; any new custom type size in `globals.css` must be registered there, or it will be dropped.
- `Section` clips horizontal overflow; `glass-dark` only on dark backgrounds.
- Legal citations live only in `src/data/legalSources.ts`.
- **Brand colour** is first-aid green with a white cross (ISO 7010). **No red cross**: the emblem is protected in India (Geneva Conventions Act 1960).
- **Fact-check outcomes, enforced in content:**
  - The Factories Act 1948 and BOCW Act 1996 were **repealed on 21 Nov 2025**. Cite the OSH Code 2020 s.24 and the OSH (Central) Rules 2026, Rule 54 / Annexure I (17-item list). The law does not require expiry checks.
  - Deck figures **removed**: US$2.8B global market (wrong), ₹4,200 Cr India market and ₹890 Cr refill market (unverifiable).
  - Figures **allowed, with sources**: 2.67 lakh factories (MoSPI ASI 2024-25, exact 2,66,931); ~7 crore construction workers (ILO 2025); ~1.37 lakh UP government schools (UDISE+ 2024-25, re-verify); Una district school audit, 13% expired medicines (HPU / Amar Ujala 2026).
  - Schools: Ministry of Education 2021 guidelines, with Supreme Court enforcement in 2024. Residential societies: no general legal mandate.
- No earnings figures for agents or partners, no testimonials, no "most popular" or "first mover" claims.
