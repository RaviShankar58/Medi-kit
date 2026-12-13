# Frontend Project — Technical README & AI Coding-Agent Instructions

> **Purpose:** This README defines the frontend technology stack, architecture, coding standards, performance requirements, animation approach, testing strategy, and deployment expectations for this project. It is intended to be used by developers and AI coding agents such as Claude Code and Codex.
>
> **Current scope:** A production-quality, frontend-only website. The application will display content and provide client-side interactions. It will not have a custom backend, database, authentication service, or server-side business logic at this stage.

---

## 1. Project Goals and Constraints

### Goals

- Build a modern, responsive, professional website.
- Keep the application lightweight and fast, including on mid-range mobile devices.
- Use a maintainable component-based architecture.
- Support subtle, polished animations without adding unnecessary bundle weight.
- Deploy as a static frontend to **Cloudflare Pages**.
- Use a company-owned `.in` domain connected through Cloudflare.
- Store source code in a GitHub Organization repository.
- Use GitHub pull requests and automated checks before production deployment.
- Keep the architecture ready for a future API/backend, without implementing one now.

### Current constraints

- Frontend only: React runs in the visitor's browser.
- No custom API or server-side application.
- No PostgreSQL, MongoDB, Redis, or other database at this stage.
- No authentication or user account system unless explicitly requested in a future scope change.
- No private secrets in frontend code or environment variables.
- Static content should live in typed data files or content assets, not be duplicated throughout components.
- Do not add a dependency unless it solves a real project requirement.

### Important limitation of a frontend-only application

Browser storage such as `localStorage`, `sessionStorage`, and IndexedDB belongs to an individual browser profile. It is not a central database and does not synchronize information between users or devices. Use it only for non-sensitive preferences or small client-side convenience data. Any future requirement to store shared user data, registrations, accounts, or business records requires a backend or an appropriate managed service.

---

## 2. Technology Stack

Use the following stack as the default. Prefer current stable releases that are mutually compatible. Do not pin old versions simply because they appear in an old tutorial.

| Area | Technology | Usage |
|---|---|---|
| UI framework | **React** | Component-based user interface |
| Language | **TypeScript** | Strict typing and safer refactoring |
| Build tool | **Vite** | Development server and optimized static production build |
| Package manager | **npm** | Dependency installation and scripts; commit `package-lock.json` |
| Styling | **Tailwind CSS v4** | Utility-first styling using the official Vite plugin |
| Component primitives | **shadcn/ui** | Add accessible, customizable components selectively |
| Icons | **Lucide React** | Consistent lightweight SVG icons |
| Routing | **React Router** | Client-side navigation for multi-page experiences |
| Animation | **CSS first; Motion for React when needed** | Lightweight transitions and richer UI animations |
| Local state | **React state/hooks** | Component and page-level state |
| Shared state (only if needed) | **Zustand** | Small cross-page client-side state; do not add pre-emptively |
| Forms (when needed) | **React Hook Form + Zod** | Form state and runtime validation |
| Unit/component tests | **Vitest + React Testing Library** | Fast tests integrated with Vite |
| Browser tests | **Playwright** | Critical end-to-end user flows |
| Linting | **ESLint** | Static code checks |
| Formatting | **Prettier** | Consistent source formatting |
| Hosting | **Cloudflare Pages** | Static production hosting and preview deployments |
| DNS/CDN/security | **Cloudflare Free** | DNS, CDN, HTTPS and baseline network security |
| Source control | **GitHub Organization** | Private repository, pull requests and CI checks |

### 2.1 React + TypeScript + Vite

- Use the official Vite `react-ts` template.
- Prefer functional React components and hooks.
- Use `.tsx` for React components and `.ts` for non-UI TypeScript modules.
- Enable TypeScript strict mode. Do not use `any` to bypass type errors; use a correct type, `unknown`, or a validated type guard.
- Keep components focused. Split a component when it has multiple responsibilities or becomes difficult to understand.
- Use Vite's production build output in `dist/` for deployment.

Create the initial project with:

```bash
npm create vite@latest my-website -- --template react-ts
cd my-website
npm install
npm run dev
```

Use a currently supported Node.js LTS release compatible with the selected Vite and testing-tool versions. Check the official Vite requirements when setting up a new environment.

### 2.2 Tailwind CSS v4

Use Tailwind CSS v4 through its official Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

Configure `@tailwindcss/vite` in `vite.config.ts` and import Tailwind in the main stylesheet:

```css
@import "tailwindcss";
```

Guidelines:

- Define reusable design tokens for colors, typography, spacing, radii, shadows, and breakpoints.
- Prefer shared components and design tokens over repeating long class strings everywhere.
- Use CSS modules or a small dedicated CSS file when a component needs complex styles that are clearer outside utility classes.
- Do not introduce a second styling framework alongside Tailwind without a clear reason.
- Avoid runtime CSS-in-JS libraries by default.

### 2.3 UI components: shadcn/ui

Use shadcn/ui selectively for common accessible patterns such as buttons, dialogs, dropdown menus, tabs, tooltips, forms, and cards.

Guidelines:

- Add only the components that are actually needed.
- Treat generated shadcn/ui component files as project source code: review and maintain them like other components.
- Customize tokens and variants to match the website's visual system.
- Do not install multiple component libraries to solve the same problem.
- Avoid using a large component library for simple elements that can be built cleanly with semantic HTML and Tailwind.

### 2.4 Icons

Use `lucide-react` for interface icons. Keep icon sizes and stroke widths consistent. Do not use emoji as a replacement for functional interface icons. Avoid importing large icon packs when only a few icons are needed.

### 2.5 Routing

For a website with multiple pages, use React Router in declarative mode with the `react-router` package. Keep route definitions centralized and use route-level lazy loading for pages that are not needed on the initial screen.

If the website is genuinely a single view, do not add a router just for the sake of it. Use ordinary links for external destinations.

Because this project is a client-rendered Vite SPA, verify direct navigation and page refreshes on Cloudflare Pages. Configure SPA fallback behavior if the deployed routing setup requires it.

### 2.6 State management

Start with React's built-in state tools:

- `useState` for local component state.
- `useReducer` for more involved state transitions within a component or feature.
- Context only for values genuinely shared across a component subtree, such as theme or locale.

Add Zustand only when state must be shared across multiple unrelated routes/components and React state/context has become awkward. Do not add Redux or a global state library pre-emptively.

### 2.7 Initial installation commands

Start with the smallest set of dependencies needed for the first pages. Do not install every optional package on day one.

```bash
# Only if the site has multiple client-side routes
npm install react-router

# Icons
npm install lucide-react

# Tailwind CSS v4 for Vite
npm install tailwindcss @tailwindcss/vite

# Optional: add only when the UI needs advanced React animations
npm install motion
```

After Tailwind and the `@/*` import alias are configured, initialize shadcn/ui using its current Vite instructions:

```bash
npx shadcn@latest init -t vite
```

Add only the shadcn/ui components needed by the application, for example:

```bash
npx shadcn@latest add button card dialog dropdown-menu
```

Testing dependencies can be added when the test setup is created:

```bash
npm install -D vitest @testing-library/react @testing-library/dom \
  @testing-library/user-event @testing-library/jest-dom jsdom
```

Playwright can be initialized separately when end-to-end tests are needed:

```bash
npm init playwright@latest
```

Use the latest official setup instructions if the CLI prompts or package names change. Do not install `motion`, Zustand, TanStack Query, React Hook Form, or other optional libraries until the application has a real requirement for them.

### 2.8 Data fetching and forms

There is no backend/API in the current scope.

- Put static/mock content in typed files under `src/data/`.
- Keep data access behind small functions in `src/services/` if that makes future API replacement easier.
- Do not create fake API layers, query clients, or server abstractions without a current requirement.
- Add TanStack Query only when real asynchronous API/server data is introduced.
- Add React Hook Form and Zod only when the application contains forms complex enough to benefit from them. For simple forms, native form controls and built-in validation may be enough.
- Never claim that client-side form submission has been saved centrally when there is no backend.

---

## 3. Animation Strategy — Lightweight by Design

The website may use animations, but performance and usability take priority over visual effects.

### 3.1 Preferred order

1. **CSS transitions and keyframes first.** Use them for hover/focus states, button feedback, simple fades, small slides, skeleton shimmer, and other straightforward effects.
2. **Motion for React only when it provides real value.** Use it for coordinated entrance/exit transitions, interactive gestures, staggered sequences, or more complex state-based animation.
3. Avoid adding GSAP, Lottie, Three.js, WebGL, particle systems, or multiple animation libraries unless a specific approved feature genuinely needs them.

### 3.2 Motion for React setup

The Motion package is named `motion` (formerly Framer Motion):

```bash
npm install motion
```

For bundle-conscious usage, prefer `LazyMotion` and the smaller `m` components rather than importing the full `motion` component everywhere:

```tsx
import { LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";

import type { ReactNode } from "react";

export function AnimationProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  );
}
```

Example:

```tsx
import * as m from "motion/react-m";

export function IntroPanel() {
  return (
    <m.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {/* Panel content */}
    </m.section>
  );
}
```

Ensure animated components are rendered under the shared `LazyMotion` provider. Do not mix full `motion.*` imports into those components, as that can defeat the bundle-size optimization.

### 3.3 Animation rules

- Prefer animating `transform` and `opacity`; these are generally more performant than animating layout properties.
- Keep common UI transitions short and subtle. A typical range is approximately 150–350 ms; use longer durations only when the interaction warrants it.
- Avoid animating large areas of the page continuously.
- Avoid scroll-jacking, excessive parallax, constant movement, flashing, and auto-playing decorative animations.
- Avoid animating `width`, `height`, `top`, `left`, or other layout-affecting properties on frequently updated elements when transforms can achieve the same effect.
- Do not animate every card, heading, and paragraph just because an animation library is available.
- Use `IntersectionObserver` or Motion's in-view features sparingly for scroll-triggered entrances. Do not attach expensive scroll listeners to many elements.
- Do not use animation as the only way to communicate state. The final state must remain understandable without motion.
- Avoid layout shift: reserve image/media dimensions and do not make content jump when an animation starts.

### 3.4 Reduced motion and accessibility

Respect the operating system's `prefers-reduced-motion` setting.

- Provide reduced/no-motion alternatives for non-essential animation.
- Disable large movement, parallax, and auto-playing effects for reduced-motion users.
- Keep essential state changes understandable without animation.
- Ensure keyboard users receive the same functional feedback as pointer users.
- Never make a control usable only through hover.

Use Motion's reduced-motion APIs where appropriate, and CSS `@media (prefers-reduced-motion: reduce)` for CSS animations.

---

## 4. Recommended Project Structure

Use a feature-oriented structure that remains simple for a small frontend. Adjust it when the actual product requirements become clear; do not create empty folders or abstractions that are not used.

```text
my-website/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── _headers                  # Cloudflare Pages response headers, if used
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── providers.tsx         # Only shared providers that are required
│   │   └── router.tsx             # Route definitions, if routing is used
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── layout/                # Header, footer, navigation, page shell
│   │   └── common/                # Reusable components shared by features
│   │
│   ├── features/                  # Feature-specific components and logic
│   │   └── example-feature/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── types.ts
│   │       └── index.ts
│   │
│   ├── pages/                     # Route-level page components
│   ├── data/                      # Typed static/mock data
│   ├── hooks/                     # Reusable application hooks
│   ├── services/                  # Data access boundary; no fake backend
│   ├── store/                     # Zustand stores, only if required
│   ├── lib/                       # Small library setup/helpers
│   ├── types/                     # Shared TypeScript types
│   ├── utils/                     # Pure utility functions
│   ├── styles/
│   │   └── globals.css
│   └── main.tsx
│
├── e2e/                           # Playwright end-to-end tests
├── .github/
│   └── workflows/
│       └── ci.yml                 # Lint, type-check, tests and build
│
├── .env.example
├── .gitignore
├── components.json                # shadcn/ui configuration, if used
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.ts            # If Playwright is installed
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

### Structure rules

- Keep page components focused on composing layouts and features.
- Keep feature-specific code within its feature folder until it is genuinely shared.
- Move components into `components/common/` only when multiple unrelated features use them.
- Keep reusable UI primitives in `components/ui/`.
- Keep pure functions free of React and browser side effects where possible.
- Avoid giant `utils.ts`, `constants.ts`, or `components.tsx` files.
- Avoid deeply nested folders without a clear benefit.
- Use barrel exports only when they improve clarity; avoid circular imports.

---

## 5. TypeScript and Code Quality Standards

- Enable `strict: true` and keep strict checks enabled.
- Avoid `any`, non-null assertions (`!`), and broad type casts unless there is a documented reason.
- Define explicit types for shared data structures and component props.
- Use discriminated unions for state with multiple possible variants.
- Keep business/data transformations outside JSX when practical.
- Prefer small, pure functions that are easy to test.
- Avoid premature abstraction and unnecessary generic components.
- Use named exports for ordinary components/utilities unless a framework/tool requires a default export.
- Use consistent file naming: `PascalCase.tsx` for components; `camelCase.ts` for utilities/hooks; hooks should start with `use`.
- Do not suppress ESLint or TypeScript errors simply to make a build pass. Fix the root cause or document a narrowly scoped exception.
- Do not leave `console.log`, debug code, unused imports, or dead commented-out blocks in production code.

### Suggested naming conventions

- Components: `UserProfileCard.tsx`
- Hooks: `useViewport.ts`
- Utilities: `formatCurrency.ts`
- Types: `user.types.ts` or colocated `types.ts`
- Tests: `UserProfileCard.test.tsx`

---

## 6. Performance Requirements

Performance is a first-class requirement, not a final cleanup task.

### 6.1 JavaScript and code splitting

- Keep the initial JavaScript payload small. Aim for approximately **200 KB or less of compressed initial JavaScript** where practical; treat this as a target, not an absolute rule if a justified feature requires more.
- Use dynamic imports and `React.lazy`/`Suspense` for large route-level pages and optional features.
- Do not load charting, animation, editor, map, or other heavy libraries on the initial page unless they are immediately required.
- Inspect bundle output when a dependency noticeably increases the bundle.
- Avoid importing an entire utility or icon library when only a few functions/icons are needed.
- Prefer native browser APIs and CSS for simple functionality.
- Remove unused dependencies.

### 6.2 Images and fonts

- Prefer AVIF or WebP for photographic images, with suitable fallbacks where required.
- Compress images before committing them.
- Provide explicit image `width` and `height` (or aspect ratio) to prevent layout shifts.
- Use responsive image sizes where appropriate; do not send a desktop-sized hero image to every mobile visitor.
- Lazy-load below-the-fold images. Do not lazy-load the primary above-the-fold/LCP image if that delays rendering.
- Prefer SVG for simple logos and vector illustrations.
- Avoid large base64-encoded images in source code.
- Use a system font stack or a small number of optimized self-hosted WOFF2 font files. Avoid loading many font families and weights.

### 6.3 CSS and rendering

- Avoid unnecessary global CSS and expensive selectors.
- Avoid excessive blur, large fixed shadows, and full-screen backdrop filters on mobile.
- Use CSS containment/content visibility only where it has been measured and is safe for the layout.
- Avoid unnecessary React re-renders. Use memoization only when there is a demonstrated benefit; do not wrap every component in `memo` or every value in `useMemo`.
- Use stable list keys and avoid index keys when list items can be reordered or inserted.

### 6.4 Core Web Vitals goals

Aim for Google's "good" thresholds on real-user measurements:

| Metric | Target |
|---|---:|
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |

Measure on mobile as well as desktop. Do not claim performance targets have been met without measuring them.

---

## 7. Responsive Design and Accessibility

- Design mobile-first, then enhance tablet and desktop layouts.
- Support narrow mobile screens, common laptop sizes, and wide desktop screens.
- Avoid fixed widths that cause horizontal scrolling.
- Use semantic HTML: `header`, `nav`, `main`, `section`, `footer`, `button`, and links appropriately.
- Use a real `<button>` for actions and `<a>` for navigation.
- All form controls must have labels and meaningful validation messages.
- All meaningful images need useful alternative text; decorative images should have empty alt text.
- Maintain visible keyboard focus indicators.
- Ensure the entire interface can be operated with a keyboard.
- Use sufficient text/background contrast; target WCAG 2.2 AA where practical.
- Do not communicate status using color alone.
- Test dialogs, menus, forms, and navigation with keyboard interaction.
- Respect reduced-motion preferences.

---

## 8. SEO and Metadata

This is a client-rendered Vite SPA, so do not assume it has the same out-of-the-box SEO characteristics as a server-rendered framework.

For the current scope:

- Provide a meaningful page title and meta description for every route.
- Add canonical URLs where appropriate.
- Configure `robots.txt` and generate a sitemap for public pages.
- Add Open Graph and social-sharing metadata.
- Use semantic headings in a logical hierarchy.
- Use descriptive URLs and link text.
- Avoid making essential content available only after a user interaction.
- Validate important pages with search engine inspection tools after deployment.

If strong search visibility for many content-heavy pages becomes a major requirement, reassess whether static prerendering or a framework such as Astro/Next.js is more appropriate. Do not migrate pre-emptively without a real requirement.

---

## 9. Frontend Security Rules

A frontend bundle is public. Anything sent to the browser can be inspected by visitors.

- Never put private API keys, database credentials, service-account keys, signing secrets, or cloud access tokens in source code.
- Any variable prefixed with `VITE_` is bundled for browser access and must be treated as public.
- Commit `.env.example` with placeholder names only; never commit `.env`, `.env.local`, or real credentials.
- Validate and sanitize untrusted values before rendering or using them. Prefer React's normal escaping; do not use `dangerouslySetInnerHTML` unless there is a reviewed, sanitized use case.
- Do not store passwords, authentication secrets, payment details, or sensitive personal information in localStorage/sessionStorage.
- Do not assume client-side checks provide authorization. There is no secure authorization boundary in a frontend-only application.
- Use HTTPS only in production.
- Keep dependencies updated and review security advisories.
- Add third-party scripts only when required and approved. Consider their privacy, performance, and supply-chain impact.

### Security headers

Use Cloudflare Pages `_headers` for suitable response headers, then test them in the deployed site. A starting point may include:

```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY

/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

Add a Content Security Policy only after identifying all required script, style, font, image, and connection origins. Start with a policy appropriate to the actual application and test it thoroughly; an incorrect CSP can break the website. If the site must be embedded in another website, do not use `X-Frame-Options: DENY` without reviewing that requirement.

Enable HSTS in Cloudflare only after HTTPS is working consistently on the primary domain and every affected subdomain. Do not enable `includeSubDomains` or preload without checking all subdomains first.

---

## 10. Browser Storage and Caching

### Browser-side storage

Use storage sparingly:

| Storage | Acceptable use in this project |
|---|---|
| `localStorage` | Theme, language, non-sensitive UI preferences |
| `sessionStorage` | Temporary, tab-scoped UI state |
| IndexedDB | Larger offline data only if a real feature requires it |
| Cache API | Offline/resource caching only if a real feature requires it |
| Cookies | Only when a specific feature requires them; configure secure attributes appropriately |

Never use browser storage as a replacement for a central database.

### CDN and browser cache

- Cache fingerprinted Vite assets (such as files under `/assets/`) for a long time because their filenames change when their contents change.
- Keep the HTML entry point revalidated so users receive the latest asset references after deployment.
- Do not publicly cache private or user-specific responses if APIs are introduced later.
- Avoid aggressive manual cache rules until the default hosting behavior is understood.
- Verify `Cache-Control` headers and cache behavior after deploying.

The `_headers` example above sets immutable caching for versioned `/assets/` files. Configure HTML caching separately if the hosting defaults do not already provide the intended revalidation behavior.

---

## 11. Testing Strategy

### Unit and component tests

Use Vitest, React Testing Library, and `@testing-library/user-event`.

Test:

- Pure utility functions.
- Important component states and interactions.
- Form validation and error states.
- Loading, empty, and error states where applicable.
- Accessibility-relevant behavior, such as labels and keyboard interactions.

Prefer tests that behave like a user rather than tests coupled to component internals.

### End-to-end tests

Use Playwright for important user journeys, such as:

- Homepage loads successfully.
- Navigation between public pages works.
- Menus/dialogs open and close.
- Forms display correct client-side validation.
- Responsive navigation works on mobile.
- Direct URL navigation and refresh work on deployed routes.

Do not add large numbers of brittle tests for purely decorative details.

### Performance/load tests

Use Lighthouse/PageSpeed Insights for page performance and k6 for HTTP/load testing when required.

The site is static, so load testing should evaluate the public site/CDN delivery, cache behavior, and actual user journey. A virtual-user count is not the same thing as a guaranteed number of simultaneously active human visitors. Test representative traffic patterns and verify the hosting plan's limits.

---

## 12. GitHub Workflow and CI/CD

Use a GitHub Organization repository. Start with GitHub Free; upgrade only if required organization controls become necessary.

### Branching and pull requests

- `main`: production-ready code.
- `feature/<short-name>`: new functionality.
- `fix/<short-name>`: bug fixes.
- `chore/<short-name>`: tooling and maintenance.

For every change:

1. Create a branch.
2. Make a focused change.
3. Run lint, type-check, tests, and production build locally.
4. Open a pull request.
5. Review the change and CI results.
6. Merge after checks pass.

GitHub Free supports pull requests and basic reviews. If the organization later needs enforced required reviewers or advanced private-repository rules, evaluate GitHub Team at that point.

### Continuous integration

GitHub Actions should run on pull requests and pushes to `main`:

- Install with `npm ci`.
- Run ESLint.
- Run TypeScript type checking.
- Run unit/component tests.
- Run the production build.

Keep the CI workflow fast. Run the full Playwright browser suite on pull requests or on the chosen release cadence, depending on its execution time.

### Deployment approach

Use **Cloudflare Pages' Git integration** as the initial deployment mechanism:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Install command | `npm ci` (or the provider's equivalent clean install) |
| Preview deployments | Pull requests / non-production branches |
| Production deployment | Successful push/merge to `main` |

Use GitHub Actions for quality checks and Cloudflare Pages Git integration for deployments. Do not set up a second competing deployment workflow unless there is a specific reason.

---

## 13. Environment Variables

Use Vite environment files only for public, browser-safe configuration.

Example `.env.example`:

```dotenv
VITE_APP_NAME=My Website
VITE_PUBLIC_SITE_URL=https://example.in
```

Rules:

- Only expose values that are safe for every visitor to see.
- All `VITE_` variables are public after bundling.
- Keep real local values in ignored `.env.local` files.
- Configure production public values in Cloudflare Pages environment settings when needed.
- Never add secrets to Vite environment variables.

---

## 14. Suggested npm Scripts

Keep package scripts predictable. The exact script set may be adjusted to the installed tooling.

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "typecheck": "tsc -b --pretty",
    "test": "vitest",
    "test:run": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

If Playwright has not been installed yet, omit `test:e2e` until it is configured. Ensure the build and type-check scripts match the generated Vite TypeScript configuration.

---

## 15. Deployment and Launch Checklist

### Before the first deployment

- [ ] React + TypeScript + Vite project builds successfully.
- [ ] TypeScript strict mode is enabled.
- [ ] Tailwind CSS is configured using the Vite plugin.
- [ ] Only necessary UI and animation dependencies are installed.
- [ ] No secrets are present in the repository or frontend bundle.
- [ ] Responsive layouts work on mobile, tablet, and desktop.
- [ ] Keyboard navigation and reduced-motion behavior are checked.
- [ ] Page titles and metadata are present.
- [ ] Images are optimized and have dimensions/alt text.
- [ ] Unit/component tests pass.
- [ ] Production build succeeds.

### Cloudflare Pages

- [ ] GitHub repository is connected.
- [ ] Production branch is `main`.
- [ ] Build command is `npm run build`.
- [ ] Output directory is `dist`.
- [ ] Preview deployments work.
- [ ] Custom `.in` domain is configured.
- [ ] DNS records are correct.
- [ ] HTTPS certificate is active.
- [ ] HTTP redirects to HTTPS.
- [ ] SPA direct navigation and refresh work.
- [ ] Cache headers have been checked.
- [ ] Security headers have been checked.

### After deployment

- [ ] Test the site on real mobile and desktop browsers.
- [ ] Check important routes directly, not only through homepage navigation.
- [ ] Run Lighthouse/PageSpeed checks.
- [ ] Check browser console and network errors.
- [ ] Verify monitoring/alerting if configured.
- [ ] Verify a previous deployment can be restored if a release fails.

---

## 16. Rules for Claude Code, Codex, and Other AI Coding Agents

Treat this README as the project's technical baseline. Follow these rules whenever implementing or modifying the application.

1. **Inspect before changing.** Read the existing source, `package.json`, TypeScript/Vite configuration, and relevant components before editing. Do not overwrite an existing project structure without understanding it.
2. **Respect the scope.** This is a frontend-only static application. Do not add a backend, database, authentication system, Redis, Docker, Kubernetes, or cloud server unless explicitly requested.
3. **Use the agreed stack.** React, TypeScript, Vite, Tailwind CSS v4, selective shadcn/ui, Lucide React, and CSS-first animation. Use Motion for React only when its capabilities are genuinely needed.
4. **Keep it lightweight.** Before adding a dependency, explain why native browser functionality or an existing dependency is not sufficient. Avoid duplicate libraries.
5. **Animation must be purposeful.** Prefer CSS for simple transitions. If Motion is used, follow the `LazyMotion`/`m` approach, respect reduced motion, and avoid unnecessary continuous or scroll-linked effects.
6. **Keep code modular, not over-engineered.** Use the proposed folder structure as a guide. Do not create abstractions, providers, hooks, or folders that have no current use.
7. **Use strict TypeScript.** Do not introduce `any` or suppress errors as a shortcut.
8. **Preserve accessibility.** Use semantic HTML, keyboard support, visible focus states, meaningful labels, alt text, and reduced-motion behavior.
9. **Protect performance.** Optimize assets, lazy-load non-critical routes/features, avoid unnecessary re-renders, and inspect the production bundle when adding large dependencies.
10. **Protect security.** Never put secrets in client-side code. Treat every `VITE_` variable as public. Do not store sensitive data in browser storage.
11. **Test changes.** Run the relevant lint, type-check, unit tests, and production build. Add or update tests for important behavior.
12. **Do not silently change architecture.** Ask before replacing the selected framework, styling approach, hosting provider, or state-management approach.
13. **Do not invent product requirements.** If a page, behavior, or data source is unspecified, identify the assumption and keep implementation minimal.
14. **Keep documentation current.** Update this README or other relevant docs when the agreed architecture or setup changes.
15. **Report completion clearly.** At the end of a task, summarize files changed, behavior implemented, checks run, results, and any known limitations. Do not claim tests or builds passed unless they were actually run.

### Expected workflow for an AI agent

Before implementation:

- Summarize the requested change in one or two sentences.
- Identify the files likely to change.
- Call out any missing requirement that materially blocks implementation. Otherwise, make a conservative assumption and proceed.

During implementation:

- Make small, focused changes.
- Reuse existing components and design tokens.
- Avoid unrelated refactoring.
- Keep the project buildable after each logical change.

After implementation:

- Run relevant checks.
- Review the final diff for accidental changes, secrets, dead code, and dependency additions.
- Report what was changed and any remaining follow-up work.

---

## 17. Official Documentation

Use official documentation as the source of truth when installing or configuring tools. Check current instructions rather than relying on outdated blog posts.

- [React](https://react.dev/)
- [Vite — Getting Started](https://vite.dev/guide/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Tailwind CSS — Vite installation](https://tailwindcss.com/docs/installation/using-vite)
- [shadcn/ui — Vite installation](https://ui.shadcn.com/docs/installation/vite)
- [Lucide](https://lucide.dev/guide/packages/lucide-react)
- [React Router](https://reactrouter.com/)
- [Motion for React](https://motion.dev/docs/react)
- [Motion — LazyMotion and bundle size](https://motion.dev/docs/react-lazy-motion)
- [Motion — Accessibility](https://motion.dev/docs/react-accessibility)
- [Vitest](https://vitest.dev/guide/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright](https://playwright.dev/docs/intro)
- [Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)

---

## 18. Final Architecture Decision

The initial application should remain a **React + TypeScript + Vite static frontend**, styled with **Tailwind CSS v4**, using **shadcn/ui selectively**, **Lucide React** for icons, and **CSS-first animations** with **Motion for React only for more advanced interactions**. Use **Cloudflare Pages** for static hosting, connected to GitHub, with the company's `.in` domain and Cloudflare Free for DNS/CDN/security.

Do not introduce backend infrastructure until a concrete feature requires server-side processing or shared persistent data.
