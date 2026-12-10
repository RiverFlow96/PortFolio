<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/assets/readme/banner-mobile-static.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/banner-static.svg">
  <source media="(max-width: 600px)" srcset="docs/assets/readme/banner-mobile.svg">
  <img src="docs/assets/readme/banner.svg" alt="RiverFlow — Code. Design. Automate. Full-stack engineering portfolio" width="100%">
</picture>

# RiverFlow · PortFolio

**Software with purpose.** An interactive editorial portfolio showcasing Yordany Almeda Riveron's web applications, open-source tools and engineering decisions.

[**Explore live portfolio ↗**](https://portfolio-p6iv.onrender.com/) · [Source](frontend/src/) · [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Español](README.md)

[![CI and GitHub Pages](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml)

---

## 01 / The product

<p align="center"><a href="https://portfolio-p6iv.onrender.com/"><picture><source media="(max-width: 600px)" srcset="docs/assets/readme/screenshots/mobile.jpg"><img src="docs/assets/readme/screenshots/desktop.jpg" alt="Actual homepage screenshot, responsive desktop or mobile view" width="100%"></picture></a></p>

**Editorial design. Visible engineering.** The interface combines Geist typography, charcoal and coral, a pointer-reactive SVG field and a composition centered on selected work.

<p align="center"><img src="docs/assets/readme/screenshots/projects.jpg" alt="Actual selected projects gallery screenshot" width="100%"></p>

[Desktop homepage](docs/assets/readme/screenshots/desktop.jpg) · [Mobile homepage](docs/assets/readme/screenshots/mobile.jpg) · [Technology section screenshot](docs/assets/readme/screenshots/stack.jpg)

Images are captured in Chromium against the real build; the interface is not recreated.

### Interactive tour

![Actual FreeMarket case study screenshot](docs/assets/readme/screenshots/case-study.jpg)

[Play the actual tour (finite GIF, on demand)](docs/assets/readme/demos/tour.gif) · [Open the site](https://portfolio-p6iv.onrender.com/)

## 02 / Experience and projects

| Experience | Implementation |
| --- | --- |
| Responsive interface | Mobile, tablet and desktop layouts |
| Flow Field and scroll | Reactive SVG, coordinated reveals and reduced motion |
| Case studies | Screenshots, features, conceptual architecture and code links |
| Engineering Lab | Public documentation and code-analysis tools |
| Profile and contact | Public GitHub API and FormSubmit form |
| Accessibility and SEO | Keyboard navigation, dialog focus and static metadata |

**Selected work**

| Project | What it demonstrates |
| --- | --- |
| [FreeMarket](https://github.com/RiverFlow96/FreeMarket) · [Demo](https://freemarket-7vy.pages.dev/) | Commerce, buyer and seller flows |
| [Task Manager Pro](https://github.com/RiverFlow96/FullStack-TodoList) · [Demo](https://fullstack-todolist.pages.dev/) | Productivity, authentication and AI suggestions |
| [Restaurant Page](https://github.com/RiverFlow96/Restaurant-Page) · [Demo](https://restaurant-page-11v.pages.dev/) | Menu, location and reservations |
| [SDD Workflow Kit](https://github.com/RiverFlow96/sdd-workflow-kit) | Specification-driven development and CLI |
| [UML Generator](https://github.com/RiverFlow96/uml-generator) | Static analysis and diagram generation |

## 03 / Technology

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/assets/readme/tech-flow-en-mobile-static.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/tech-flow-en-static.svg">
  <source media="(max-width: 600px)" srcset="docs/assets/readme/tech-flow-en-mobile.svg">
  <img src="docs/assets/readme/tech-flow-en.svg" alt="Technology flow: TypeScript, React, Tailwind CSS, Vite, Vitest, Playwright and Lighthouse" width="100%">
</picture>

**Supporting tools:** React Router 6, PostCSS, Lucide React, React Icons and Testing Library. Delivery uses GitHub Actions, Render and GitHub Pages.

Python, Django, PostgreSQL, Java and AI automation appear in the **author's projects**, not as dependencies of this SPA.

## 04 / Architecture

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/assets/readme/architecture-en-mobile-static.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/architecture-en-static.svg">
  <source media="(max-width: 600px)" srcset="docs/assets/readme/architecture-en-mobile.svg">
  <img src="docs/assets/readme/architecture-en.svg" alt="Architecture: source, build, hosting, browser, local content, GitHub API and FormSubmit" width="100%">
</picture>

The browser runs the React SPA. Editorial content is bundled from [portfolio.json](frontend/src/data/portfolio.json). Public data is fetched from GitHub and contact uses FormSubmit. Render hosts the main site; GitHub Pages is an alternative deployment. There is no Django backend in this repository.

## 05 / Engineering and quality

| Check | Process coverage |
| --- | --- |
| Vitest | Data and contact form |
| Playwright | Responsive layout, SEO without JavaScript, navigation, case studies, keyboard and scrolling |
| TypeScript / Vite | Type checking and compilation |
| Screenshots | Visual evidence at 375, 780 and 1440 px |
| Lighthouse | Informational desktop and mobile lab audit |

See [Actions results](https://github.com/RiverFlow96/PortFolio/actions) and the [workflow](.github/workflows/ci-cd.yml). Lighthouse has no score thresholds; laboratory measurements are not real-user Core Web Vitals.

## 06 / Local development

Requirements: Git, Node.js 20 (CI version) and npm. Browser tests require Playwright Chromium or installed Chrome according to the configuration.

```bash
git clone https://github.com/RiverFlow96/PortFolio.git
cd PortFolio/frontend
npm ci
npm run dev
```

<details>
<summary><strong>Tests, build and preview</strong></summary>

| Command | Purpose |
| --- | --- |
| `npm run test:unit` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm test` | All tests |
| `npm run type-check` | TypeScript |
| `npm run build` | Production build |
| `npm run preview` | Serve the build |

CI installs Chromium with `npx playwright install chromium`. See [playwright.config.ts](frontend/playwright.config.ts) for local configuration.

</details>

<details>
<summary><strong>Repository structure</strong></summary>

```text
frontend/
  public/           Assets, icons and SEO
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

- Update content in [portfolio.json](frontend/src/data/portfolio.json).
- The browser calls GitHub's public API; no private token is required.
- FormSubmit may require recipient confirmation before the first delivery.
- Render: root `frontend/`, install `npm ci`, build `npm run build`, publish `dist/`.
- GitHub Pages: CI uses `VITE_BASE_PATH=/PortFolio/`.
- When changing domains, update canonical, JSON-LD, robots and sitemap together.

</details>

## 07 / Authorship

**Yordany Almeda Riveron · RiverFlow** — [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Portfolio](https://portfolio-p6iv.onrender.com/)

**License: pending owner confirmation.** Previous documentation mentioned MIT, but no LICENSE file or explicit authorization to formalize that choice was found. This revision neither grants nor revokes a license.

[Design references and decisions](docs/readme-benchmark.md) · [Validation and media reproduction](docs/readme-validation.md)
