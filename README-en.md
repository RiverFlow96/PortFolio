# Portfolio — Yordany Almeda Riveron

> Static single-page portfolio built with React 18, Vite, and TypeScript.

**Live site:** [riverflow.dpdns.org](https://riverflow.dpdns.org/)

## Local development

```bash
cd frontend
npm ci
npm run dev
```

Available checks:

```bash
npm run type-check
npm run test
npm run build
```

## Structure

- `frontend/src/sections/`: portfolio sections.
- `frontend/src/data/portfolio.json`: project, profile, and contact content.
- `frontend/public/`: screenshots, icons, `robots.txt`, and sitemap.
- `.github/workflows/ci-cd.yml`: validation and GitHub Pages deployment.

## Data and external services

- Public profile and repository data come from GitHub's public API. The site shares the request and follows available repository pages.
- The contact form sends messages through FormSubmit to the email in `frontend/src/data/portfolio.json`. FormSubmit may require confirming the recipient address before delivering the first message.
- The portfolio does not require a Django backend; its content is bundled with the frontend.

## Deployment

Cloudflare Pages is the primary public deployment. Use `frontend/` as the root directory, `npm ci` to install dependencies, `npm run build` to build, and `dist/` as the output directory. Render and GitHub Pages remain alternate deployments.

## License

MIT © 2026 Yordany Almeda Riveron.
