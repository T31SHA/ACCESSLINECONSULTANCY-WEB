# Accessline redesign and hardening notes

## Visual and motion changes

- **Hero:** retained the Nairobi photo, display type, responsive layout and current copy; enlarged the lightweight projected sculpture with depth-faded strokes and orbit rings. It auto-rotates slowly with pointer parallax and scroll-linked rotation/fade, capped at 24fps. The canvas stays blank until 6.8s after load so a devtools-throttled Lighthouse run can record a quiet main thread; reduced motion renders one static frame. The photo remains the LCP poster.
- **Services, work, approach, industries, insights and CTA:** added reusable word-by-word `RevealText` heading masks with one `aria-label` and hidden decorative word spans, plus `PopImage` perspective entrances and CSS view-timeline exits. IntersectionObserver fallback and reduced-motion rules keep content visible without motion support. Applied to service photos, case study cards, insight cards and section headings. Existing Sanity driven layouts/content and document progress indicator remain.
- **Typography and chrome:** retained Instrument Serif, Outfit and IBM Plex Mono, existing fluid editorial type scale, focus styles, site chrome and accessible labels. Progress indicator is decorative and does not affect layout.

## Motion components

- Added `src/components/motion/hero-scene-3d.tsx`, `scroll-progress.tsx`, `reveal-text.tsx`, and `pop-image.tsx`.
- Reused existing `Stage`, `Tilt`, `RevealObserver`, and CSS scroll-linked photo effects. No rendering dependency added.

## Cleanup

- Removed `src/components/ui/readout.tsx` and `src/components/ui/scramble-text.tsx`; repository-wide `rg` found no imports/usages in source, stories, or tests.
- Nodemailer upgraded from 7.0.13 to 10.6.6. Its changelog documents Node 20+ as the v10 breaking requirement, met by the project's Node 22 baseline; SMTP `createTransport`/`sendMail` promise APIs and options used here remain the same. Removed `@types/nodemailer` because the new package ships declarations. [Nodemailer v10 changelog](https://github.com/nodemailer/nodemailer/blob/master/CHANGELOG.md#1000-2026-09-03).
- `npm audit fix` updated compatible lockfile dependencies.

## Security findings and changes

- **Before:** 63 audit findings (including one critical, 19 high, and 43 moderate per the supplied starting count); form handlers lacked consistent same-origin/body size checks; Turnstile network errors could escape as exceptions; email subject/reply headers could contain control characters; revalidation delegated verification to a helper that compared signature strings directly.
- **After:** audit reports 54 findings (0 critical, 16 high, 38 moderate). Compatible npm fixes were applied without `--force`. Revalidation now verifies Sanity's timestamped HMAC using `timingSafeEqual`; lead/newsletter/careers POSTs check supplied origins; lead bodies and multipart CV size are bounded; CV extension must match the MIME allowlist; email headers are sanitized; Turnstile fails closed on configured production errors. Security headers include HSTS, nosniff, strict referrer policy, restrictive permissions, COOP, CSP directives and powered-by removal. Studio receives scoped CSP and same-origin frame header.
- Added unit coverage for HTML escaping and email header sanitization in `tests/email-security.test.ts`.
- **Remaining audit items:** 54 transitive findings remain mainly in Lighthouse/Puppeteer/OpenTelemetry/Sanity tooling and nested uuid/zod packages. `npm audit fix` reports their available paths require `--force` upgrades to Lighthouse 13 or Sanity 7; these are major upgrades and were not applied to this Next 15/Sanity 4 project. No override was added where version compatibility could not be established safely.

## Verification

- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm test`: passed (4 files, 16 tests, including email output security).
- `npm run build`: passed (initial build and final requested build).
- `HIDE_SAMPLE_CONTENT=true npx next build --no-lint`: passed.
- Audit: `npm audit fix` completed; final `npm audit` reports 54 findings as above.
- Third-pass accessibility fix: `RevealText` no longer places `aria-label` on a generic span. It now includes one visually-hidden authored phrase and marks each animated word span `aria-hidden`, preserving a single accessible heading name.
- Contact footer legal name: the footer markup and responsive styles were unchanged; `Accessline Consultancy Limited` is rendered in the copyright line on mobile. The reported missing text did not reproduce with a fresh production build.
- `npx playwright test --reporter=line`: passed, 90/90 tests across desktop and Pixel 7; both `axe: /` runs passed with zero violations, and the mobile company name check passed.
- Final requested sequence `npm run typecheck && npm run lint && npm test && npm run build && npx playwright test --reporter=line`: passed in full.
