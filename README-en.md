<p align="center"><img src="docs/assets/readme/banner.svg" alt="RiverFlow — Code. Design. Automate. A full-stack engineering portfolio" width="100%"></p>

# RiverFlow · PortFolio

**Software with purpose.** Yordany Almeda Riveron’s interactive portfolio brings together web products, open-source tools, and the engineering decisions behind them.

[**Explore the live portfolio**](https://portfolio-p6iv.onrender.com/) · [Source](frontend/src/) · [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Español](README.md)

[![CI and GitHub Pages](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml)

---

## 01 / The product

<p align="center"><a href="https://portfolio-p6iv.onrender.com/"><img src="docs/assets/readme/screenshots/desktop.jpg" alt="Real desktop screenshot of the RiverFlow home page" width="100%"></a></p>

**Editorial design. Visible engineering.** Geist typography, a charcoal and coral palette, and a responsive SVG Flow Field frame a real project in the hero.

<p align="center"><img src="docs/assets/readme/screenshots/projects.jpg" alt="Real screenshot of the selected-work gallery" width="100%"></p>

<p align="center"><img src="docs/assets/readme/screenshots/mobile.jpg" alt="Real screenshot of the home page at 390 pixels" width="32%"> <img src="docs/assets/readme/screenshots/stack.jpg" alt="Real screenshot of the portfolio’s technology section" width="64%"></p>

Chromium captures the running build. The images are not mockups.

### Interactive tour

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/screenshots/case-study.jpg">
  <img src="docs/assets/readme/demos/tour.gif" alt="Real walkthrough: navigation, scrolling, and opening a case study">
</picture>

[Static alternative: case study](docs/assets/readme/screenshots/case-study.jpg) · [Open the site](https://portfolio-p6iv.onrender.com/)

## 02 / Experience and selected work

| Experience | Implementation |
| --- | --- |
| Responsive interface | Mobile, tablet, and desktop layouts |
| Flow Field and scroll | Pointer-responsive SVG, coordinated reveals, and reduced motion |
| Case studies | Screenshots, features, conceptual architecture, and source links |
| Engineering Lab | Public tools for documentation and code analysis |
| Profile and contact | GitHub’s public API and a FormSubmit contact form |
| Accessibility and SEO | Keyboard navigation, dialog focus, and static metadata |

| Project | What it shows |
| --- | --- |
| [FreeMarket](https://github.com/RiverFlow96/FreeMarket) | E-commerce with buyer and seller flows |
| [Task Manager Pro](https://github.com/RiverFlow96/FullStack-TodoList) | Productivity, authentication, and AI suggestions |
| [Restaurant Page](https://github.com/RiverFlow96/Restaurant-Page) | A site for menu browsing, location, and reservations |
| [SDD Workflow Kit](https://github.com/RiverFlow96/sdd-workflow-kit) | Specification-driven development and CLI tooling |
| [UML Generator](https://github.com/RiverFlow96/uml-generator) | Static analysis and diagram generation |

## 03 / Technology

| Layer | Portfolio stack |
| --- | --- |
| UI | React 18, React Router 6, Tailwind CSS 3 |
| Language and build | TypeScript, Vite 5, PostCSS |
| Icons | Lucide React, React Icons |
| Quality | Vitest, Testing Library, Playwright, Lighthouse |
| Delivery | GitHub Actions, Render, GitHub Pages |

Python, Django, PostgreSQL, Java, and AI automation are used in the author’s projects, not as dependencies of this SPA.

## 04 / Architecture

![Architecture: source, static build, hosting, browser, local data, GitHub API, FormSubmit, and CI](docs/assets/readme/architecture.svg)

The browser runs the React SPA. Editorial content is bundled from [portfolio.json](frontend/src/data/portfolio.json). Public data comes from GitHub, and the contact form uses FormSubmit. Render hosts the primary site; GitHub Pages is an alternate deployment. This repository has no Django backend.

## 05 / Engineering and quality

| Check | Coverage |
| --- | --- |
| Vitest | Public data and contact form |
| Playwright | Responsive behavior, SEO without JavaScript, navigation, keyboard, case studies, and scroll |
| TypeScript / Vite | Type checks and production build |
| Screenshots | Representative views at 375, 780, and 1440 px |
| Lighthouse | Informational mobile and desktop lab audit |

See [Actions](https://github.com/RiverFlow96/PortFolio/actions) and [the CI workflow](.github/workflows/ci-cd.yml). Lighthouse is informational, not a proxy for real-user Core Web Vitals.

## 06 / Local development

Install Git, Node.js 20 (the version used by CI), and npm.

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
| `npm run build` | Production bundle |
| `npm run preview` | Serve the bundle locally |

CI installs Chromium with `npx playwright install chromium`. See [playwright.config.ts](frontend/playwright.config.ts) for local configuration.

</details>

<details>
<summary><strong>Repository structure</strong></summary>

- [frontend/src/](frontend/src/): React components, section layouts, data, and interactions.
- [frontend/public/](frontend/public/): screenshots, icons, and SEO files.
- [frontend/e2e/](frontend/e2e/): browser tests.
- [docs/assets/readme/](docs/assets/readme/): document graphics and real screenshots.
- [.github/workflows/](.github/workflows/): CI and deployment workflows.

</details>

<details>
<summary><strong>Configuration and deployment</strong></summary>

- Edit content in [portfolio.json](frontend/src/data/portfolio.json).
- GitHub’s public browser requests do not require a private token.
- FormSubmit may require the recipient to confirm their email before the first submission is delivered.
- Render: set `frontend/` as root, install with `npm ci`, build with `npm run build`, and publish `dist/`.
- GitHub Pages: CI uses `VITE_BASE_PATH=/PortFolio/`.
- When changing domains, update the canonical URL, JSON-LD, robots file, and sitemap together.

</details>

## 07 / Author

**Yordany Almeda Riveron · RiverFlow** — [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Portfolio](https://portfolio-p6iv.onrender.com/)

The repository does not contain a LICENSE file. Licensing is pending confirmation from the owner.

[Design references and decisions](docs/readme-benchmark.md) · [Validation and media reproduction](docs/readme-validation.md)
