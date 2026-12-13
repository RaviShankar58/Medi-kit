# Frontend Engineering Instructions for AI Coding Agents

> **Audience:** Claude Code, Codex, and human developers working in this repository.  
> **Purpose:** These rules define how the website must be designed, implemented, tested, secured, and maintained.  
> **Scope:** Production-grade frontend only. The architecture must allow a backend to be added later without rewriting the UI, but no backend or database is to be built unless the user explicitly changes the scope.

---

## 1. Read These Files First

Before making changes, read:

1. `README.md` — selected technology stack and project setup.
2. `AGENTS.md` — engineering rules and required working practices (this file).
3. `CURRENT_PROGRESS.md` — current project status and known outstanding work.
4. The relevant source files, configuration, and tests for the task.

If a file does not exist yet, do not claim that you read it. Do not create or modify `CURRENT_PROGRESS.md` merely because you read it; follow the progress-update rule in Section 5.

### Instruction priority

- Follow the user's latest explicit instruction when it changes scope or an earlier decision.
- Otherwise follow this file and `README.md`.
- Preserve existing working conventions when they do not conflict with the above.
- If instructions conflict or an implementation choice would materially change product behaviour, security, cost, or architecture, explain the conflict and ask one focused question before proceeding. Do not silently make a high-impact decision.

---

## 2. Product Scope and Non-Negotiable Constraints

### Current product scope

Build a professional, production-quality, responsive frontend using **React + TypeScript + Vite**. It will initially display static/local content and provide client-side interactions.

The current release is **frontend-only**:

- No custom backend, API server, server-side business logic, or server functions.
- No database such as PostgreSQL, MongoDB, or Firebase database unless explicitly requested.
- No Redis, queues, worker infrastructure, or paid application server unless explicitly requested.
- No login, registration, roles, or authentication system unless explicitly requested.
- No claims that a form submission, preference, or user action has been saved centrally when it has not.
- No private API keys, credentials, signing secrets, database URLs, or service-role tokens in frontend code.

Do not add infrastructure simply because it may be useful in a future full-stack version. Keep the current release small, affordable, and easy to deploy as a static website on **Cloudflare Pages**, connected to the company's `.in` domain and GitHub repository.

### Production-grade does not mean over-engineered

Production-grade means maintainable, reliable, accessible, secure within the limits of a browser application, tested, observable, performant, and deployable. It does not mean adding Kubernetes, micro-frontends, a global state library, a database, or abstractions that have no current use.

---

## 3. Technology Decisions

Use the stack in `README.md`. The default choices are:

| Concern | Default |
|---|---|
| UI | React functional components |
| Language | TypeScript with strict checking |
| Build/dev tooling | Vite |
| Package manager | npm; commit `package-lock.json` |
| Styling | Tailwind CSS v4, with a small amount of plain CSS where clearer |
| Accessible UI primitives | shadcn/ui, added selectively |
| Icons | `lucide-react` |
| Routing | React Router, only when multiple routes are needed |
| Simple animation | CSS transitions/keyframes |
| Advanced React animation | Motion for React, only when justified |
| Local state | React state/hooks first |
| Shared client state | Zustand only when a real need appears |
| Form validation | Native validation for simple forms; React Hook Form + Zod when complexity warrants it |
| Unit/component tests | Vitest + React Testing Library |
| Browser/e2e tests | Playwright for important user journeys |
| Lint/format | ESLint + Prettier |
| Hosting | Cloudflare Pages static deployment |
| DNS/CDN | Cloudflare |
| Source control | GitHub Organization repository |

### Dependency rules

1. Use stable, mutually compatible releases at implementation time. Check official documentation when a package's setup or API may have changed.
2. Do not copy old configuration from tutorials without checking that it matches the installed major version.
3. Before adding a dependency, explain internally (or briefly in the implementation summary) what requirement it solves and why built-in browser/React/CSS functionality is insufficient.
4. Prefer fewer dependencies, smaller bundles, maintained packages, and packages with clear documentation.
5. Do not install two libraries that solve the same problem.
6. Do not add optional dependencies pre-emptively. Examples: Zustand, Motion, TanStack Query, React Hook Form, Zod, date libraries, chart libraries.
7. Do not use deprecated packages or abandoned packages when a maintained alternative exists.
8. Commit dependency changes and `package-lock.json` together. Use `npm ci` in CI.

---

## 4. Architecture and Project Structure

Use a clear, feature-oriented structure. Adjust it to the actual size of the project; do not create empty folders or placeholder layers with no purpose.

A recommended starting structure is:

```text
project-root/
├── public/
│   ├── images/
│   ├── icons/
│   └── _headers                 # Cloudflare Pages headers, if configured
├── src/
│   ├── app/
│   │   ├── providers/           # App-wide providers only when needed
│   │   ├── router/              # Route definitions and route guards, if any
│   │   └── App.tsx
│   ├── assets/                  # Imported images, fonts, and static assets
│   ├── components/
│   │   ├── ui/                  # Shared primitives / shadcn components
│   │   ├── layout/              # Header, footer, navigation, page shell
│   │   └── shared/              # Reusable application-level components
│   ├── features/                # Feature-specific UI, hooks, types, and logic
│   │   └── example-feature/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── types.ts
│   │       └── utils.ts
│   ├── pages/                   # Route-level page components
│   ├── data/                    # Typed static content and local datasets
│   ├── services/                # Data access boundary; local/static services only for now
│   ├── hooks/                   # Reusable cross-feature hooks
│   ├── lib/                     # Small third-party setup/helpers
│   ├── utils/                   # Pure reusable functions
│   ├── types/                   # Shared domain and utility types
│   ├── config/                  # Centralized public application configuration
│   ├── styles/                  # Global styles, tokens, and typography
│   └── main.tsx
├── tests/                       # Shared test utilities and end-to-end tests, as appropriate
├── .github/
│   └── workflows/               # CI workflows
├── .env.example                 # Names and explanations of public config only
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig*.json
├── vite.config.ts
├── eslint.config.*
├── README.md
├── AGENTS.md
├── CLAUDE.md
└── CURRENT_PROGRESS.md
```

### Structure rules

- Keep feature-specific implementation inside its feature folder. Keep truly reusable UI in `components/`.
- Keep route/page components focused on composition. Put complex feature logic in feature modules or hooks.
- Keep static content in typed data files rather than embedding large content objects in JSX.
- Keep pure functions free of React and side effects where practical.
- Avoid circular dependencies. Shared modules must not import from feature modules that depend on them.
- Keep import paths consistent. Use the `@/` alias only after it is correctly configured in both TypeScript and Vite.
- Do not make a folder or abstraction for a single trivial line unless it improves clarity or creates a real boundary.
- Avoid oversized components. Split code by responsibility, not by an arbitrary line count.
- Keep components presentational where practical; separate data access and business rules from rendering.
- Use named exports consistently unless a framework/tool requires a default export.

---

## 5. Current Progress File — Strict Update Rule

`CURRENT_PROGRESS.md` is the single concise record of project progress, decisions, outstanding tasks, and known blockers.

### When to update it

**Update `CURRENT_PROGRESS.md` only when the user explicitly asks for a progress/status update, asks to record progress, or specifically instructs you to update that file.**

Do not update it automatically after every coding task, commit, conversation, or deployment. Do not spend tokens generating a progress report when the user has not asked for one.

### How to update it when asked

1. Inspect the repository and relevant implementation before writing. Check the actual files, tests, configuration, and Git status. Do not infer completion from previous chat messages alone.
2. Record only verifiable facts. Do not mark work complete merely because code was generated; mark it complete only when the implementation exists and the relevant validation has passed, or clearly label it “implemented, not yet verified.”
3. Preserve earlier decisions and outstanding work unless new evidence or a user decision changes them.
4. Update the existing file in place. Do not create another progress/status document unless requested.
5. Keep the file concise and scannable. Prefer short bullets and checkboxes over paragraphs.
6. Do not omit important completed work, unfinished work, blockers, failed checks, or decisions. Conciseness must not hide unfinished requirements.
7. Include the date of the update and a brief overall status.
8. Mention exact validation commands and their result. If a test/build was not run, say “Not run”; never imply it passed.
9. Keep the update factual and avoid duplicating the entire README or this instruction file.
10. Do not include long reasoning, explanations, code snippets, or generic advice in the progress file.

### Required progress format

Keep `CURRENT_PROGRESS.md` in this format:

- **Updated:** `YYYY-MM-DD`
- **Overall status:** Not started / In progress / Blocked / Ready for review / Released
- **Current milestone:** One short phrase
- **Completed:** Concise checklist of verified completed items
- **In progress:** Items actively being implemented
- **Pending:** Important requirements not yet implemented
- **Blockers/risks:** Only real current blockers or risks; write `None known` when appropriate
- **Validation:** Commands/checks run and pass/fail/not-run status
- **Next action:** One to three concrete next steps
- **Key decisions:** Only decisions that future work must preserve

Do not add a changelog or detailed activity diary unless the user asks for one.

---

## 6. Required Working Process for Every Task

1. **Understand the request.** Identify the requested outcome and any acceptance criteria. Do not implement adjacent features that were not requested.
2. **Inspect before editing.** Read the relevant files, existing design patterns, scripts, dependencies, and tests. Check `git status` before changing files so existing user work is not overwritten.
3. **Plan the smallest complete change.** For a multi-file or architectural task, outline the files/areas to change before implementation. Do not create unnecessary abstractions.
4. **Implement completely.** Address all explicit requirements, responsive states, empty/error/loading states where relevant, and accessibility requirements. Do not leave TODOs or fake controls presented as finished functionality.
5. **Validate.** Run the most relevant lint, type-check, test, and production build commands available in the repository. Add or update tests for meaningful behaviour.
6. **Review the diff.** Look for accidental changes, secrets, unused dependencies, broken imports, accessibility regressions, and incomplete requirements.
7. **Report accurately.** Summarize what changed and list the checks actually run. Clearly mention anything not verified. Do not claim deployment or production readiness unless it was genuinely tested.

### Change safety

- Make focused edits; do not perform unrelated refactors.
- Preserve user changes and uncommitted work.
- Do not delete files, rewrite project configuration, change framework versions, or replace major dependencies without a clear need.
- Do not run destructive commands or database/data deletion operations without explicit authorization.
- Do not commit, push, create releases, change DNS, modify Cloudflare settings, or deploy production unless the user explicitly asks for that action.
- Never expose or copy environment secrets into logs, summaries, screenshots, or documentation.

---

## 7. Code Quality and TypeScript Standards

- Keep TypeScript `strict` mode enabled.
- Avoid `any`. If an external value is unknown, type it as `unknown` and validate/narrow it.
- Avoid non-null assertions (`!`) unless safety is established and documented.
- Avoid broad type casts that silence real errors.
- Type component props and public function boundaries.
- Prefer discriminated unions for state that has distinct variants.
- Use `interface` or `type` consistently and choose the clearest option; do not create redundant aliases.
- Keep functions small and single-purpose.
- Avoid deeply nested conditional JSX; extract readable components or derived variables.
- Do not put complex calculations, network access, or side effects in render functions.
- Use `useEffect` only to synchronize with external systems. Do not use it to derive values that can be calculated during render.
- Use stable keys for rendered lists.
- Avoid premature memoization. Use `memo`, `useMemo`, and `useCallback` when profiling or a clear referential-stability requirement justifies them.
- Handle rejected promises and expected runtime failures. Do not silently swallow errors.
- Use an error boundary around suitable application sections where it improves recovery.
- Keep comments for non-obvious reasoning, constraints, and decisions; do not narrate obvious code.
- Do not leave `console.log`, debugging code, unused variables, dead components, or commented-out obsolete implementations in production code.

---

## 8. Design System, Responsive UI, and UX

The website must look intentional and consistent, not like a collection of unrelated components.

### Design system

- Establish reusable design tokens for brand colours, neutrals, typography, spacing, radii, shadows, borders, and motion timings.
- Use semantic colour tokens (for example, background, foreground, muted, primary, destructive) rather than scattering raw hex values throughout components.
- Define a consistent typographic scale and content-width system.
- Reuse shared buttons, inputs, cards, dialogs, navigation, and layout patterns.
- Keep visual hierarchy clear and avoid excessive gradients, shadows, glass effects, and decorative effects.
- Ensure hover, focus, active, disabled, loading, success, and error states are deliberate wherever relevant.
- Prefer semantic HTML over generic `div` elements.

### Responsive design

- Design mobile-first and verify small, medium, and large viewport widths.
- Prevent horizontal overflow and clipped controls.
- Use responsive images and layouts; avoid fixed widths that break on narrow screens.
- Ensure navigation, menus, dialogs, forms, and touch controls work on mobile.
- Use comfortable touch targets and readable text.
- Test at representative widths, not just a single desktop viewport.

### Accessibility

- Use semantic landmarks, a logical heading hierarchy, labels, and descriptive link/button text.
- All interactive features must work with a keyboard.
- Provide visible focus indicators; never remove outlines without a clear replacement.
- Use accessible names for icon-only buttons.
- Associate form labels and error messages with their controls.
- Do not communicate status by colour alone.
- Add suitable alternative text to meaningful images; use empty alt text for decorative images.
- Manage focus correctly in dialogs and menus.
- Respect `prefers-reduced-motion`.
- Aim for WCAG 2.2 AA as the accessibility target. Do not claim conformance without an appropriate audit.

---

## 9. Animation Rules — Lightweight and Deliberate

Animations are allowed and encouraged when they improve clarity or polish, but they must not compromise performance, accessibility, or usability.

### Preferred implementation order

1. CSS transitions and keyframes for simple interactions and decorative effects.
2. Motion for React (`motion`) only for interactions that genuinely benefit from orchestration, gesture support, or coordinated enter/exit transitions.
3. Do not add GSAP, Lottie, Three.js, WebGL, canvas particle effects, or multiple animation packages unless the user approves a feature that needs them.

### Animation requirements

- Prefer animating `transform` and `opacity` rather than layout-affecting properties such as `top`, `left`, `width`, or `height`.
- Keep durations short and purposeful. Use subtle movement rather than constant motion.
- Avoid animating large numbers of elements simultaneously.
- Avoid scroll-jacking, forced smooth scrolling, flashing, and distracting looping animation.
- Do not delay access to content while an entrance animation runs.
- Content must remain understandable when animation is disabled.
- Respect reduced-motion preferences in both CSS and Motion components.
- Avoid expensive blur, large animated shadows, filters, and complex effects on mobile.
- Use lazy loading or dynamic imports if an animation feature materially increases the initial bundle.
- Do not animate every card, heading, and section by default. Use motion only where it has a clear purpose.
- Verify animations on a lower-powered mobile device or throttled browser profile when practical.

If Motion is installed, follow its current official bundle-optimisation guidance. Prefer its lazy feature-loading API where appropriate. Do not assume a package import is tree-shaken; inspect the production bundle when animation weight matters.

---

## 10. Performance and Core Web Vitals

Performance is a feature and must be considered during implementation, not added at the end.

### Targets

Aim for Google's “Good” Core Web Vitals at the 75th percentile for real users:

- LCP: **2.5 seconds or less**.
- INP: **200 milliseconds or less**.
- CLS: **0.1 or less**.

Use these as targets, not guarantees. Actual results depend on devices, networks, content, and third-party services.

### Implementation rules

- Keep the initial route bundle small. As a working target, aim for roughly **200 KB or less of compressed initial JavaScript** where realistic; document exceptions rather than compromising necessary functionality.
- Use route-level code splitting for non-critical pages when there are multiple routes.
- Lazy-load below-the-fold images and non-critical components.
- Do not lazy-load the main above-the-fold/LCP image; size and prioritise it appropriately.
- Use AVIF or WebP for photographic images when supported; use SVG for suitable vector artwork.
- Resize and compress images to the rendered dimensions. Do not ship multi-megabyte images when a smaller file is sufficient.
- Set image width/height or aspect ratio to avoid layout shifts.
- Subset and optimise fonts. Prefer WOFF2 and avoid loading multiple unnecessary weights.
- Avoid large icon packs, moment libraries, UI suites, and animation libraries when a small import or native alternative is enough.
- Avoid unnecessary third-party scripts, trackers, embeds, and auto-playing media.
- Avoid excessive re-rendering and expensive work on every render.
- Use Vite's production build and inspect bundle output when adding large dependencies.
- Test production builds, not only the Vite development server.

### Performance verification

Use Lighthouse/PageSpeed Insights and browser developer tools. Record material regressions. Test representative mobile conditions. Do not claim the website supports a specific concurrency level solely because the app builds successfully.

---

## 11. Future Backend Readiness — Without Building a Backend Now

The frontend must be structured so a future backend can be integrated without rewriting every page and component.

### Required separation

- UI components render data and emit user actions; they should not know where data is stored.
- Keep static content under `src/data/` with explicit TypeScript types.
- Where useful, expose content through small functions in `src/services/` rather than importing large data objects throughout the UI.
- Keep reusable domain types separate from presentation-only types.
- Keep configuration in one place rather than scattering URLs and feature flags across components.
- Keep business rules out of visual components when they are substantial enough to test independently.

### When a backend is later authorised

- Introduce a typed API/service layer and keep HTTP calls out of presentational components.
- Define request/response DTOs and validate untrusted server responses at runtime where appropriate.
- Centralise API base URL, request defaults, error mapping, and cancellation behaviour.
- Add a data-fetching/cache library such as TanStack Query only when real asynchronous server data is introduced and it provides value.
- Handle loading, empty, success, error, retry, and offline states explicitly.
- Design authentication around secure server-managed sessions or a vetted identity provider; do not invent a browser-only authentication scheme.
- Store secrets only on the server or in the relevant provider's secret manager.
- Choose a database and hosting architecture from actual data, security, availability, and cost requirements at that time.
- Add server-side authorization. Hiding a button or route in React is not access control.

### Do not do these things now

- Do not create fake API endpoints or a mock backend that looks like production functionality.
- Do not install a database client or backend SDK without a current requirement.
- Do not add TanStack Query solely to fetch local static files.
- Do not add authentication UI that implies real account security before an identity/backend service exists.
- Do not put future server secrets into `VITE_*` variables. Vite-exposed variables are bundled into client code and must be treated as public.

---

## 12. Browser Storage and User Data

This is a frontend-only application. Browser storage is local to a browser profile and is not a shared, reliable, central user database.

Allowed uses, when required:

- `localStorage`: non-sensitive preferences such as theme or language.
- `sessionStorage`: temporary, non-sensitive per-tab/session state.
- IndexedDB: larger non-sensitive client-side data or explicitly designed offline functionality.
- Cookies: only when a concrete requirement exists; configure `Secure`, `SameSite`, and `HttpOnly` where applicable. JavaScript cannot set `HttpOnly`.

Rules:

- Store the minimum amount of data necessary.
- Never store passwords, private keys, payment card data, session secrets, or sensitive personal data in browser storage.
- Treat all browser-provided values as untrusted. Validate before using them.
- Handle missing, malformed, stale, or version-incompatible stored data without crashing the app.
- Use namespaced and, where appropriate, versioned storage keys.
- Do not assume browser storage will persist forever; users and browsers can clear it or evict it.
- Do not represent local browser storage as company backup or cross-device synchronisation.
- Do not store private user data in public CDN cache responses.

---

## 13. Frontend Security Requirements

A frontend-only application cannot securely enforce access to private data or keep a secret from its visitors. Be explicit about that limitation.

### Required practices

- Never commit secrets or credentials. Use `.env.local` for local public configuration only and keep it ignored by Git.
- Treat every `VITE_*` variable as public. It is exposed in the browser bundle.
- Keep `.env.example` limited to variable names, safe examples, and explanations; never put real tokens in it.
- Avoid unsafe HTML injection. Do not use `dangerouslySetInnerHTML` unless the content is trusted or correctly sanitised and there is a clear approved need.
- Validate and encode data appropriately when rendering or using URLs.
- Use HTTPS for every production page and external API integration.
- Avoid unnecessary third-party scripts and restrict them to trusted sources.
- Use secure external-link attributes where links open a new tab (`rel="noopener noreferrer"` where appropriate).
- Do not rely on client-side route hiding as security.
- Keep dependencies updated and review security advisories.
- Do not disable browser security controls to make a feature work.

### HTTP security headers

Configure suitable headers for the Cloudflare Pages deployment, typically including:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy` with a privacy-conscious value
- `Permissions-Policy` restricting browser capabilities not used by the site
- A carefully tested Content Security Policy (CSP), when compatible with the site's assets and required third parties
- `frame-ancestors` protection through CSP when the site should not be embedded

Do not copy a restrictive CSP blindly; it can break fonts, images, analytics, or scripts. Identify required origins and test the policy. Enable HSTS only after HTTPS and all required subdomains have been verified. Do not add `includeSubDomains` or preload casually.

### Cloudflare expectations

- Use Cloudflare for authoritative DNS, CDN/proxy where supported, HTTPS, and baseline DDoS/security features.
- Keep DNS records for the website separate from email records if email is introduced later.
- Do not proxy MX records. Preserve Google Workspace verification, MX, SPF, DKIM, and DMARC records if Workspace is added later.
- Use Full (strict) SSL/TLS when the origin supports a valid certificate.
- Configure cache behaviour deliberately. Do not cache private or user-specific responses publicly.
- Do not enable aggressive challenges for every visitor without evidence; avoid disrupting legitimate users and search crawlers.
- Treat Cloudflare Free features and limits as plan-dependent; verify current provider documentation before relying on a feature.

---

## 14. Caching Strategy for a Static Frontend

Use content-hashed Vite asset filenames and let the build generate distinct filenames when content changes.

Suggested policy (verify actual hosting output and deployment behaviour):

| Resource | Typical policy |
|---|---|
| HTML entry document | Revalidate; do not give it a long immutable lifetime |
| Hashed JS/CSS bundles | Long-lived, e.g. one year with `immutable` |
| Versioned images/fonts | Long-lived when the URL changes whenever the file changes |
| Unversioned images/files | Shorter lifetime or revalidation |
| Public static JSON | Set according to how often content changes |
| Private/user-specific data | Do not put in shared public CDN cache |

- Ensure a deployment cannot leave users with HTML that references deleted assets.
- Prefer filename versioning/content hashes over frequent manual full-cache purges.
- Verify cache headers and cache status in browser developer tools and Cloudflare analytics.
- Do not assume every request is cached or that a CDN removes the need for performance testing.

---

## 15. SEO and Metadata

Even for an application-style website, configure the basics:

- A meaningful page title and meta description for each important public route.
- A canonical URL when the primary custom domain is known.
- Open Graph and social sharing metadata where relevant.
- Favicon and suitable application icons.
- `robots.txt` and sitemap only when appropriate for the site's public pages.
- Semantic page content and descriptive link text.
- Correct handling of unknown routes and page refreshes.

A client-rendered React SPA may have SEO limitations compared with server rendering. Do not promise strong search visibility for content that is not rendered for crawlers. If SEO becomes a primary requirement, revisit static pre-rendering or a framework such as Next.js rather than silently adding a server to the current Vite architecture.

---

## 16. Testing and Quality Gates

Add tests in proportion to risk and complexity. Tests must verify user-visible behaviour, not implementation details unnecessarily.

### Minimum checks for a meaningful change

Run the scripts that exist in the repository, typically:

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
```

If a script is not defined, do not claim it ran. Either run the closest available check or clearly state that the script is missing. Do not add scripts that are only placeholders.

### Testing expectations

- Unit-test non-trivial pure utilities and business rules.
- Component-test interactions, validation, and important states.
- Test keyboard operation and accessible names for interactive controls.
- Use Playwright for critical journeys and deployment smoke tests when applicable.
- Test direct navigation and browser refresh on nested routes.
- Test loading, empty, error, disabled, and success states where relevant.
- Check common viewport sizes and at least one mobile browser profile.
- Test reduced-motion behaviour for animated UI.
- Avoid flaky tests, arbitrary long sleeps, and dependence on live third-party services where a deterministic test is possible.

### Definition of done

A task is not complete until:

- All explicit acceptance criteria are addressed.
- The implementation follows this architecture and does not add unapproved scope.
- Relevant lint/type/test/build checks pass, or limitations are clearly reported.
- No obvious responsive, accessibility, or security regression remains.
- No secret, debug code, accidental file, or unused dependency was introduced.
- The final response accurately states what changed and what was not verified.

---

## 17. GitHub, CI/CD, and Cloudflare Pages Deployment

### Git workflow

- Use a private GitHub repository unless the user chooses otherwise.
- Keep `main` deployable and use feature branches for changes.
- Use pull requests for meaningful changes.
- Include a concise PR summary, test evidence, and screenshots for visual changes when useful.
- Use branch protection/rules when the selected GitHub plan supports the required controls. Do not claim that GitHub Free private repositories support paid-plan review enforcement.
- Do not commit generated build output such as `dist/` unless a specific deployment design requires it.
- Never commit `.env.local`, credentials, or build secrets.

### CI checks

The CI workflow should use the repository's real scripts and should normally:

1. Check out the repository.
2. Set up a supported Node.js LTS version.
3. Run `npm ci`.
4. Run linting.
5. Run TypeScript type checking.
6. Run unit/component tests.
7. Run the production build.

Do not add redundant deployment pipelines if Cloudflare Pages Git integration already handles build and preview deployments. Choose one clear deployment path and document it.

### Cloudflare Pages configuration

For a standard Vite static build, the expected defaults are:

- Build command: `npm run build`
- Build output directory: `dist`
- Install command: `npm ci`
- Production branch: `main` (unless the user chooses another branch)

Verify these values against the actual repository scripts and Cloudflare configuration. Configure the custom `.in` domain only when the user has purchased it and authorised DNS changes.

For React Router paths, verify that direct URL navigation and refresh work after deployment. Configure the required SPA fallback/404 behaviour for Cloudflare Pages rather than assuming development-server routing will work in production.

### Deployment safety

- Preview deployments should be used to review changes before production.
- Do not deploy production, change DNS/nameservers, or modify live Cloudflare settings without explicit user instruction.
- Verify the deployed site after an authorised deployment.
- Keep a rollback method using a previous known-good deployment or commit.

---

## 18. Observability and Operations

Keep monitoring proportional to the stage and cost constraints.

- Configure an external uptime check when the user asks to operationalise the live site.
- Add frontend error monitoring only when a project DSN/account is available and its privacy implications are understood.
- Avoid sending personal or sensitive information in logs, analytics events, or error reports.
- Keep analytics and tracking optional; do not add trackers without a product requirement and appropriate privacy notice/consent assessment.
- Document provider limits, alert contacts, and recovery steps when those services are configured.
- A successful build does not prove 24/7 availability or support for 1,000 simultaneous visitors.
- Load-test the deployed site using a realistic request pattern before making capacity claims. Static CDN delivery can scale well, but actual limits depend on provider terms, traffic, cache behaviour, assets, and abuse controls.

---

## 19. Documentation Requirements

Keep documentation useful and accurate:

- `README.md`: project overview, stack, setup, scripts, architecture summary, and deployment overview.
- `AGENTS.md`: detailed engineering instructions for coding agents (this file).
- `CLAUDE.md`: Claude Code entry point that refers to this shared instruction file.
- `CURRENT_PROGRESS.md`: concise project status, updated only when the user explicitly requests it.
- `.env.example`: safe public configuration placeholders only.

When setup, scripts, deployment commands, or architecture materially change, update the relevant documentation in the same task. Do not update the progress file unless requested under Section 5.

---

## 20. How to Respond to the User

After completing a task:

- Be concise and specific.
- State the files or main areas changed.
- State the validation commands actually run and whether they passed.
- State any important limitation, unimplemented requirement, or decision needed from the user.
- Do not paste large code blocks when the code is already in the repository.
- Do not generate a progress report or update `CURRENT_PROGRESS.md` unless the user asked for it.
- Do not claim a task is deployed, tested in production, secure, fully accessible, or load-tested unless that has actually been verified.

**Primary principle:** Build the smallest complete, maintainable solution that meets the user's requirements today, while keeping clean boundaries for tomorrow's backend integration. Prioritise correctness, clarity, security, accessibility, performance, and low operating cost over unnecessary complexity.
