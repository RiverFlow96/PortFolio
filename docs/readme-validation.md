# Validación y reproducción / Validation and reproduction

Baseline of this iteration: merged PR #6, main 7cb55373b7a8c50eaced63d087e2d18a22c3bfea. No application code, dependencies or deployment workflow changes.

## Separation of duties

- `readme-evidence.yml`: read-only validation on any documentation/application PR to main, manual dispatch or reusable workflow call. Checks the **committed** graphics without generating or overwriting them. Uses the exact PR base (or optional baseline input) and both language versions. The job uploads GFM-rendered HTML, full screenshots, motion frames and validation.json.
- `readme-generate.yml`: manual, read-only capture of the existing SPA build. Outputs generated media and provenance manifest as a reviewable artifact. It never pushes to a branch. Download the artifact, review the real captures, copy only the screenshots/demos and manifest to a documentation branch, commit and open a PR.
- Local regeneration: install dependencies in frontend, run `npx playwright install chromium`, build with VITE_BASE_PATH=/, then from root run `node docs/readme-capture.mjs && node docs/readme-media.mjs --record` (ffmpeg required). No form submissions.

## Integrity and freshness

The manifest records Git blob hashes of the five JPEGs and finite GIF, and the exact frontend source revision. Initial provenance is the PR #6 base (the PR changed docs only). A different frontend tree or missing source revision fails validation rather than regenerating silently. This intentionally conservative freshness check can require review even for an unrelated frontend change. All referenced graphics are checked for local existence, size, decoding, SVG text bounds, overlap and approximate contrast. Unreferenced graphics fail. Motion frames are captured separately; the full GFM matrix covers both languages, themes, motion settings and 1440/390/320 px. The GitHub public UI check is best-effort and reports actual observations or unverified status; GFM API HTML plus approximate CSS is not proof of the proprietary UI.

External links are checked by bounded GET requests with retries for temporary errors and 404/410. Access restrictions, network failures and temporary errors are not labeled broken; confirmed 404/410 fail validation. HTTP success is not functional or identity verification. The actual public CI badge is fetched once and reused in local renders; other external resources are blocked. Its URL is probed separately. The actual public GitHub UI is checked at desktop and mobile for both languages; lower SVGs are replayed from the exact source selected by GitHub in a clean browser document, separately from on-page hero playback.

## License

MIT appeared in earlier README text, but no root LICENSE, LICENSE.md, LICENSE.txt or COPYING was found, and no explicit owner choice was established. Both translations now say that confirmation is pending; this review does not grant or revoke permissions. A separate owner-approved decision is required before adding a license file. See https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository.

## Review

The actual site is not changed. Native GFM semantics, accessibility and mobile geometry are checked, but contrast estimates are not formal WCAG certification. The independent artistic score remains open until review of actual screenshots and GitHub playback.

The product homepage screenshot switches to the original mobile capture at narrow viewports. Desktop, mobile and stack screenshots remain linked; the three published demos are taken from the repository's own portfolio.json. No application changes.
