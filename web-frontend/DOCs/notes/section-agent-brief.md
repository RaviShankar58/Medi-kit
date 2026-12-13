# Brief for section-building agents: FirstAid single-page website

Project root: `/Users/ravishankar/Desktop/My workspace/FM` (not a git repo). Several agents build different sections **at the same time** in this one folder, so stay strictly inside the files you are assigned.

## 1. Product context
FirstAid is a compliance-first first-aid **service** for Indian institutions: schools and colleges, corporate offices, factories, construction sites and residential societies.
- Core message (PRD FR-H1): "We don't just sell first-aid kits. We keep them ready, compliant and stocked, forever."
- Model: supply a kit once, then keep it alive with:
  - scheduled refill visits (3–4 a year)
  - expiry alerts 30–60 days ahead, plus low-stock alerts
  - on-demand refills
  - quarterly compliance reports a client can show labour inspectors
- Clients are charged only for the medicines and items used.
- Every kit carries a QR code. Scanning it opens a WhatsApp chat (already built and in pilot) where anyone can:
  - see the kit's contents and how to use each item
  - mark items used and request a refill
  - order at the listed price, cash on delivery
  - confirm the restock when it arrives
- Invoices are issued under a **licensed partner** who holds a drug licence. FirstAid runs sales, marketing, technology, logistics, client management and refill operations.
- Sales comes from commission agents and in-house hires.
- The North Zone warehouse is near the UP border.
- The site's audience, in priority order: institutional buyers, then people who might work with FirstAid (licensed partners, sales agents/hires) and **investors**.
- Tone: trustworthy, clear, institutional. Plain language, no hype, no emojis. Indian English, rupee amounts like ₹2,000.

The full specs are in `DOCs/` (website PRD text is summarised here; `DOCs/AGENTS.md` holds the engineering rules). You do not need to read all of them; this brief has what you need.

## 2. Competitor research findings to use
- No Indian site was found offering a scheduled first-aid refill service. Indian kits are sold one-off through marketplaces (IndiaMART, 1mg, Flipkart). Closest models abroad: Alsco and Cintas cabinet services (US), and St John NSW and St John Victoria restock (Australia).
- Patterns to adopt:
  - a numbered 4–5 step process
  - open with the buyer's problems as questions ("Do your kits have items missing or past expiry?")
  - name the service mechanics as tiles: Replenishment, Expiry management, Checks, Records
  - show the proof artefact: the QR sticker and a sample compliance report
  - size kits by headcount and risk
  - WhatsApp as a primary channel
  - three comparison cards for the kit tiers
- Patterns to avoid:
  - headline-less carousels
  - "largest" or "#1" claims without proof
  - placeholder logos or avatars
  - discount clutter
  - vague "compliant" claims without naming the law, and without saying a trained first-aider is still the client's duty
- Copy ideas you may use or adapt:
  - "Stocked, in date and on record, every quarter."
  - "Pay for the medicines you use, not a box that sits on the wall."
  - "Scan the kit. Message us on WhatsApp. The refill is on its way."
  - "A quarterly report you can hand to the labour inspector."
  - "Expired items replaced before they become a liability."
  - "One install, years of scheduled visits: first aid as a recurring service." (investors)
  - "Hold a drug licence? Service kits in your city with us." (partners)

## 3. Stack and what already exists (do not modify these shared files)
React 19, strict TypeScript, Vite 8, Tailwind CSS v4, shadcn/ui on Base UI, lucide-react icons. **No new npm dependencies. No Motion/GSAP. CSS-only animation.**

Shared modules you **use but must not edit**:
- `src/config/site.ts`
  - `siteConfig`: name, contact placeholders, hours
  - `sectionIds`: hero `top`, problem, how-it-works, kits, services, industries, platform, market = `investors`, business-model, team, work-with-us, faq, contact
- `src/types/content.ts`: `SourceRef {label, url?, year?}`, `FaqItem {id, question, answer}`, `EnquiryIntent = 'quote'|'partner'|'sales'|'investor'|'general'`.
- `src/lib/contact.ts`: `whatsappHref(intent)`, `mailtoHref(intent)`, `telHref()`. There is **no backend**: never build a form that pretends to submit. Every contact action is a WhatsApp, email or tel link with a pre-filled message.
- `src/lib/utils.ts`: `cn()`.
- `src/components/shared/`
  - `Section`: `<Section id={sectionIds.x}>` gives vertical rhythm and a container, and sets `aria-labelledby="${id}-title"`. Pass `contained={false}` for full-bleed content.
  - `SectionHeader`: `sectionId`, `eyebrow?`, `title`, `description?`, `align 'left'|'center'`, `tone 'default'|'inverted'`. Renders the `h2` with id `${sectionId}-title`.
  - `Reveal`: `<Reveal as="div|li|article|figure|span|header" delay={ms}>` fades and lifts its content in once, on scroll. Stagger 60–90 ms per item and keep groups to about 6 or fewer.
  - `GlassCard`: `variant 'default'|'strong'|'subtle'|'tint'|'dark'`, `interactive` adds a hover lift.
  - `IconTile`: `icon={LucideIcon}`, `tone 'brand'|'warning'|'alert'|'neutral'|'inverted'`, `size 'sm'|'md'|'lg'`. iOS-style rounded icon tile.
  - `Aurora`: `tone 'green'|'teal'|'coral'|'amber'`, `className` for position and size, e.g. `"-top-32 -left-24 size-[36rem]"`. A static soft colour glow behind glass.
  - `SourceNote`: `sources={SourceRef[]}`, `tone`. **Required under every statistic or legal claim.**
  - `Logo`, `LogoMark`.
- `src/components/ui/`
  - `button.tsx`: `Button`, `buttonVariants({variant: 'default'|'glass'|'secondary'|'inverted'|'outline'|'ghost'|'link', size: 'sm'|'default'|'lg'|'xl'|'icon'...})`. To style a link as a button: `<a className={cn(buttonVariants({size:'lg'}), '...')} href=...>`.
  - `tabs.tsx`, `accordion.tsx`, `badge.tsx`, `sheet.tsx`: shadcn on Base UI. Read their source for the API. You may pass `className` to restyle them, e.g. glass.
- `src/styles/globals.css`: **read it first.** It defines the design tokens and the glass utilities.

### Design system cheat-sheet
- **Semantic colours:** `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`/`text-primary` (first-aid green), `bg-secondary`, `text-brand-50…950` (green scale), `success`, `warning` (amber), `alert` (coral red). Never hard-code hex values in components.
- **Status:** ok uses success, low uses warning, expired or out uses alert. **Always add a text label or icon as well; never colour alone.**
- **Glass:** `glass`, `glass-strong`, `glass-subtle`, `glass-tint`, `glass-dark` (pair with white text). Glass needs colour behind it, so put an `<Aurora>` or two behind glass cards. Avoid stacking more than two glass layers inside each other, which is costly on phones.
- **Type:**
  - `text-display`: hero h1 only.
  - `text-title`: section h2, which SectionHeader already uses.
  - `text-lead`: intro paragraphs.
  - h3: roughly `text-lg md:text-xl font-semibold tracking-tight`.
  - body: `text-[0.9375rem] leading-relaxed text-muted-foreground`.
- **Radius:** cards `rounded-3xl`, tiles `rounded-2xl`, pills `rounded-full`.
- **Layout:** `container-page` (Section adds it), mobile-first grids, generous whitespace.
- **Motion utilities:**
  - `hover-lift`
  - `animate-fade-up` / `animate-fade-in`: on-load entrance, hero only; add `[animation-delay:120ms]` for stagger.
  - `animate-float`: tiny ±8px drift, use at most once or twice per page.
  - `animate-pulse-ring`: status dot.
  - Easing token `ease-[var(--ease-out-soft)]`; durations `duration-200`, `duration-300`.
  - For a custom keyframe, use a `<style>` block? **No.** Use Tailwind arbitrary properties, or SVG `<animate>` only if essential. Prefer transitions triggered by Reveal's `[data-revealed]` attribute, e.g. `group` + `group-data-revealed:...`. Reveal puts `data-revealed` on its element once it is visible, so give the Reveal `className="group/reveal"` and a child `group-data-revealed/reveal:opacity-100`.

## 4. Hard rules
1. **Files:** create or edit ONLY the files listed in your assignment:
   - your `src/features/<feature>/**` folders, already stubbed with a placeholder `XSection` component and `index.ts`; keep the export names
   - your `src/data/<feature>.ts` files
   - tests inside your feature folders

   If you think a shared file needs a change, don't make it; put the suggestion in your report.
2. **Structure per feature:**
   - `components/` holds the section and its sub-components (PascalCase.tsx, named exports)
   - `types.ts` holds feature-only types
   - `index.ts` exports only the section
   - content lives in `src/data/<feature>.ts` as typed constants, not hard-coded in big JSX blocks
3. **Server-safe rendering:** the page is prerendered at build time with `renderToString`, then hydrated.
   - Do not touch `window`/`document` during render; effects only.
   - No `Math.random()`, `Date.now()` or `new Date()` in render output.
   - Output must be deterministic.
4. **Accessibility (WCAG 2.2 AA target):**
   - Semantic elements; one h2 per section (via SectionHeader), then h3/h4.
   - Lists are `ul`/`ol`. Decorative icons and SVGs get `aria-hidden`.
   - Interactive elements are real `<a>`/`<button>` with visible focus.
   - Primary touch targets are at least 44px.
   - External links get `target="_blank" rel="noopener noreferrer"`.
   - Text contrast: don't go lighter than `text-muted-foreground` on light glass, or `text-white/70` on dark.
5. **Honesty in content:**
   - No invented statistics, client names or logos, testimonials, certifications, awards or "most popular" claims.
   - UI mockups with sample data must carry a small visible caption such as "Illustrative".
   - No agent or partner earnings figures (founder approval pending).
   - No statement that a law is satisfied unless your assignment gives the legal fact with a source.
6. **No red cross symbols** (a protected emblem in India). The first-aid symbol is a white cross on green.
7. **No images or external assets.** No founder photos or brand assets exist yet. Build visuals as HTML/CSS mockups or inline SVG. No stock photos, no external URLs for images or fonts.
8. **Responsive:** must look right at 360px, 768px, 1024px and 1440px. No horizontal overflow; long words wrap.
9. **Performance:** CSS transitions on transform/opacity only. No scroll listeners (Reveal already uses a shared IntersectionObserver). No infinite animations except a small status pulse or float.

## 5. Verification before you report
Run from the project root:
- `npx tsc -b`: fix errors in your files. Errors in other agents' folders may come and go while they work; ignore them, but mention them.
- `npx eslint <your folders/files>`
- `npx prettier --write <your folders/files>`
- `npx vitest run <your feature folders>`: add at least one meaningful React Testing Library test per assigned section. Render the section and assert on key headings and links by role; test interactions such as tabs or accordion with `@testing-library/user-event`. jsdom has no IntersectionObserver, and Reveal handles that.

Do NOT run `npm run build`, `npm install` or the dev server: other agents share the folder.

## 6. Report back (final message, under 350 words)
- Files created or changed.
- What each section shows, and how it uses animation and glass.
- Every content assumption or claim the founder must confirm.
- Check results (tsc, eslint, vitest).
- Any suggested shared-file changes.
