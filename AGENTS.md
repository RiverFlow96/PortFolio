# Repository guide

Portfolio for Yordany Almeda Riveron (RiverFlow), built as a static React 18, Vite, and TypeScript SPA. The primary public deployment is Cloudflare Pages at `https://riverflow.dpdns.org/`. There is no Django backend in this repository.

## Commands

Run frontend commands from `frontend/`:

```bash
npm run dev
npm run type-check
npm test
npm run build
npm run preview
```

## Frontend integration

- Vite's `@` alias maps to `frontend/src/`.
- `frontend/src/data/portfolio.json` is the source of truth for portfolio profile, project, and contact information.
- Public GitHub profile/repository data is fetched from GitHub's API and falls back to the local profile content if unavailable.
- Contact submissions use FormSubmit; the recipient is configured in `portfolio.json`. The owner must activate the form via the provider confirmation email for the live domain. The client distinguishes activation from acceptance, times out after 15 seconds and retains the message with a prefilled mailto fallback. CI mocks the provider; verify actual delivery separately in the recipient mailbox.
- SEO metadata is static in `frontend/index.html` so non-JS crawlers receive it; it uses the primary Cloudflare Pages URL. Update canonical, structured data, `robots.txt`, and sitemap together when the public domain changes.

## Design system

The actual CSS tokens live in `frontend/src/index.css`: near-black background, red accent, Geist type, and spring animation curves. Prefer these tokens to stale color/font references elsewhere.

## Scroll motion

`frontend/src/hooks/useScrollReveal.ts` observes opt-in `data-rf-reveal` elements inside the home page. Use `heading`, `card`, or `row` variants and optional `data-rf-delay` (0–2). Never hide pending content. Reveals run once, skip initially visible content, respect reduced-motion preferences and stop when a child receives focus. Keep the hero visible on initial render and avoid adding per-frame scroll listeners for decorative motion.

## Sections

`frontend/src/pages/HomePage.tsx` composes Hero → Projects (including Engineering Lab) → About → HowIWork → TechStack → Contact. Preserve section IDs used by Navbar's scroll tracking.

## Quality evidence

The CI captures responsive screenshots at 375, 780 and 1440 px and generates Lighthouse baseline reports for PRs. Retrieve artifacts from the Actions run; the initial audit is informational, not a score gate. Lighthouse lab measurements are not real-user Core Web Vitals.

## Commits

Use `<type>(<scope>): <imperative description>` with lowercase text and no trailing period.
