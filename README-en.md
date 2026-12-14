<p align="center"><img src="docs/assets/readme/banner.svg" alt="RiverFlow — Code. Design. Automate. Full-stack software engineering portfolio" width="100%"></p>

# RiverFlow · Portfolio

**Software with purpose.** An editorial, interactive portfolio showcasing the applications, open-source tools, and engineering decisions of Yordany Almeda Riveron.

[**Explore the live portfolio ↗**](https://riverflow.dpdns.org/) · [Source code](frontend/src/) · [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Español](README.md)

[![CI and GitHub Pages](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml) · React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · MIT declared in prior documentation

![Repository stack: React 18, TypeScript, Vite 5, Tailwind CSS 3, and Playwright](docs/assets/readme/stack-strip.svg)

---

## 01 / The product

<p align="center"><a href="https://riverflow.dpdns.org/"><img src="docs/assets/readme/screenshots/desktop.jpg" alt="Screenshot of the RiverFlow portfolio homepage on desktop" width="100%"></a></p>

**Editorial design. Visible engineering.** The interface pairs Geist typography with charcoal and coral, a pointer-reactive SVG field, and a composition centered on selected work.

<p align="center"><img src="docs/assets/readme/screenshots/projects.jpg" alt="Screenshot of the featured projects gallery" width="100%"></p>

<p align="center"><img src="docs/assets/readme/screenshots/mobile.jpg" alt="Screenshot of the homepage on a 390-pixel mobile screen" width="32%"> <img src="docs/assets/readme/screenshots/stack.jpg" alt="Screenshot of the portfolio technology section" width="64%"></p>

Screenshots are captured in Chromium from the production build. The interface is not recreated for these images.

### Interactive tour

![Recorded demo of navigation, scrolling, and opening a case study](docs/assets/readme/demos/tour.gif)

[Static case study image](docs/assets/readme/screenshots/case-study.jpg) · [Open the site](https://riverflow.dpdns.org/)

## 02 / Experience and projects

| Experience | Implementation |
| --- | --- |
| Responsive interface | Layouts for mobile, tablet, and desktop |
| Flow Field and scroll | Reactive SVG, coordinated entrance effects, and reduced-motion support |
| Case studies | Screenshots, features, conceptual architecture, and source links |
| Engineering Lab | Public documentation and code-analysis tools |
| Profile and contact | Public GitHub API and Resend contact form |
| Accessibility and SEO | Keyboard navigation, dialog focus handling, and static metadata |

**Selected work**

| Project | What it demonstrates |
| --- | --- |
| [FreeMarket](https://github.com/RiverFlow96/FreeMarket) | E-commerce and buying and selling flows |
| [Task Manager Pro](https://github.com/RiverFlow96/FullStack-TodoList) | Productivity, authentication, and AI suggestions |
| [Restaurant Page](https://github.com/RiverFlow96/Restaurant-Page) | Web experience for menus, location, and reservations |
| [SDD Workflow Kit](https://github.com/RiverFlow96/sdd-workflow-kit) | Specification-driven development and a CLI |
| [UML Generator](https://github.com/RiverFlow96/uml-generator) | Static analysis and diagram generation |

## 03 / Technology

![Technology flow: TypeScript, React, Tailwind CSS, and Vite, validated with Vitest, Playwright, and Lighthouse](docs/assets/readme/tech-flow.svg)

| Layer | Portfolio stack |
| --- | --- |
| Interface | React 18, React Router 6, Tailwind CSS 3 |
| Language and build | TypeScript, Vite 5, PostCSS |
| Icons | Lucide React, React Icons |
| Quality | Vitest, Testing Library, Playwright, Lighthouse |
| Delivery | GitHub Actions, Render, GitHub Pages |

Python, Django, PostgreSQL, Java, and AI automation are used in the author's **other projects**. They are not dependencies of this single-page app.

## 04 / Architecture

![Architecture: source code to static build, hosting, and browser; local data, GitHub API, and Resend; CI validates and publishes to GitHub Pages](docs/assets/readme/architecture.svg)

The browser runs the React single-page app. Editorial content is bundled from [portfolio.json](frontend/src/data/portfolio.json). Public profile data comes from GitHub, and the contact form uses Resend. Render serves the primary site; GitHub Pages is an alternate deployment. This repository does not contain a Django backend.

## 05 / Engineering and quality

| Check | Coverage |
| --- | --- |
| Vitest | Data and contact form |
| Playwright | Responsive layout, SEO without JavaScript, navigation, case studies, keyboard, and scrolling |
| TypeScript / Vite | Type checking and production build |
| Screenshots | Visual evidence at 375, 780, and 1440 px |
| Lighthouse | Informational audits for lab, mobile, and desktop |

See the [Actions results](https://github.com/RiverFlow96/PortFolio/actions) and the [workflow](.github/workflows/ci-cd.yml). Lighthouse does not enforce score thresholds, and its measurements are not the same as real-user Core Web Vitals.

## 06 / Local development

Requirements: Git, Node.js 20 (the version used by CI), and npm. Browser tests require Playwright Chromium or Chrome, depending on the local configuration.

```bash
git clone https://github.com/RiverFlow96/PortFolio.git
cd PortFolio/frontend
npm ci
npm run dev
```

<details>
<summary><strong>Tests, build, and preview</strong></summary>

| Command | Purpose |
| --- | --- |
| `npm run test:unit` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm test` | All tests |
| `npm run type-check` | TypeScript |
| `npm run build` | Build for production |
| `npm run preview` | Serve the production build |

CI installs Chromium with `npx playwright install chromium`. See [playwright.config.ts](frontend/playwright.config.ts) for the local configuration.

</details>

<details>
<summary><strong>Repository structure</strong></summary>

```text
frontend/
  public/           Assets, icons, and SEO files
  src/
    components/     Reusable components
    data/           Content and GitHub API
    hooks/          Scroll reveal
    layout/         Navigation and footer
    pages/          Page composition
    sections/       Hero, projects, profile, stack, contact
  e2e/              Browser tests
docs/
  assets/readme/    Graphics and screenshots
.github/workflows/  CI and deployment
```

</details>

<details>
<summary><strong>Configuration and deployment</strong></summary>

- Update portfolio content in [portfolio.json](frontend/src/data/portfolio.json).
- The public GitHub API is called from the browser and does not require a private token.
- Set `RESEND_API_KEY` as a Cloudflare Pages production secret and deploy again for it to take effect. The test sender only works with the Resend account email. For a verified domain, configure `RESEND_FROM`. Static hosting also offers a manual email link.
- Cloudflare Pages (primary domain): root `frontend/`, build `npm run build`, publish `dist/`.
- Render (existing alternative): root `frontend/`, install `npm ci`, build `npm run build`, publish `dist/`.
- GitHub Pages: CI uses `VITE_BASE_PATH=/PortFolio/`.
- When changing the domain, update canonical URLs, JSON-LD, robots, and sitemap together.

</details>

## 07 / Credits

**Yordany Almeda Riveron · RiverFlow** — [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Portfolio](https://riverflow.dpdns.org/)

MIT is declared in earlier documentation. No LICENSE file was found at the repository root during review.

[Design references and decisions](docs/readme-benchmark.md) · [Validation and asset reproduction](docs/readme-validation.md)
