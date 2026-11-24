# UI Parity & Live CMS Migration Register

This register tracks the migration of all 19 reference HTML pages from `docs/reference/` into the Next.js 16 + Payload CMS 3 application under the binding rules in `AGENTS.md` Section 0 (`site.css`, self-hosted `@font-face` fonts, mechanical TSX views, `/parity/[page]` fixture verification, and live Payload CMS + publishing-gate binding).

**Target Parity Threshold (`pnpm parity`):** `maxDiffPixelRatio <= 0.0005` (`0.05%`), zero DOM/head diffs, zero computed-style/geometry diffs across `390, 768, 1024, 1280, 1440, 1920` px, and matching behavior traces.

---

## 1. Shared Foundation & Global Chrome

| Component / Layer | File Path | Parity Fixture Mode | Live CMS & Gates | Status |
| :--- | :--- | :---: | :---: | :--- |
| **Stylesheet & Fonts** | `src/styles/site.css`, `public/fonts/*.woff2` | Byte-identical to `docs/reference/styles.css` + `@font-face` | Isolated to `(site)` layout (no Tailwind preflight) | COMPLETED |
| **Cookie Banner & GA4** | `public/cookie-banner.js`, `src/app/(site)/layout.tsx` | Byte-identical to `docs/reference/cookie-banner.js` | Reads `NEXT_PUBLIC_GA_MEASUREMENT_ID` (fallback `NEXT_PUBLIC_GA_ID`), consent-gated `sw_consent=analytics` | COMPLETED |
| **Shared Chrome** | `src/components/site/{LogoSprite,Scrim,SiteHeader,MobileDrawer,SiteFooter,MobileActionBar,SiteChromeClient}.tsx` | Exact reference DOM on `/parity/*` | Live routes read `SiteSettings`, published locations/posts/credentials, page-aware WhatsApp links, delegated GA4 events (`F12`) | COMPLETED |
| **Form Protections** | `src/components/site/LiveFormProtections.tsx` | Omitted in `parityMode` (0 DOM diff) | Live forms render Cloudflare Turnstile (`F6`) + D-03 `<noscript>` fallback | COMPLETED |
| **Error Boundary** | `src/app/(site)/error.tsx` | N/A | Uses `site.css` classes (no Tailwind/legacy UI imports) | COMPLETED |

---

## 2. Page Migration & Live CMS Binding (19 Reference Pages)

| # | Parity Route | Live Route | View Component | Live Payload + Gate Wiring | Parity Suite Verified |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/parity/home` | `/` | `HomeView.tsx` | Payload Local API (no silent fallback, hides empty equipment/insights/unverified why) | **DOM/Head PASS** (`38/38` suite) + **28/28 full PASS** |
| 2 | `/parity/contact` | `/contact` | `ContactView.tsx` | Payload services/fleet/locations/settings + Turnstile + `<noscript>` | **DOM/Head PASS** (`38/38` suite) |
| 3 | `/parity/about` | `/about` | `AboutView.tsx` | Payload `SiteSettings` + conditional Credentials link (`SITE-PLAN.md` §8) | **DOM/Head PASS** (`38/38` suite) |
| 4 | `/parity/leadership` | `/about/leadership` | `LeadershipView.tsx` | Payload `team` + `SiteSettings` + `Person` JSON-LD | **DOM/Head PASS** (`38/38` suite) |
| 5 | `/parity/credentials` | `/about/credentials-and-safety` | `CredentialsView.tsx` | Payload `credentials` (**404 when 0 published** per §8) + Turnstile + `<noscript>` | **DOM/Head PASS** (`38/38` suite) |
| 6 | `/parity/services` | `/services` | `ServicesView.tsx` | Payload published services grouped by `group` (gated services excluded) | **DOM/Head PASS** (`38/38` suite) |
| 7 | `/parity/service` | `/services/[slug]` (+ `cabro-paving`) | `ServiceDetailView.tsx` | Payload `services` (404 on draft/gated) + Turnstile + `<noscript>` | **DOM/Head PASS** (`38/38` suite) |
| 8 | `/parity/projects` | `/projects` | `ProjectsView.tsx` | Payload `projects` + SSR GET filter support (`F8`, D-03) + JS filters | **DOM/Head PASS** (`38/38` suite) |
| 9 | `/parity/project` | `/projects/[slug]` | `ProjectDetailView.tsx` | Payload `projects` (404 on draft/unverified) | **DOM/Head PASS** (`38/38` suite) |
| 10 | `/parity/equipment` | `/equipment` | `EquipmentView.tsx` | Payload categories/machines (empty-fleet fallback per D-08) + Turnstile + `<noscript>` | **DOM/Head PASS** (`38/38` suite) |
| 11 | `/parity/excavators` | `/equipment/[category]` | `EquipmentCategoryView.tsx` | Payload category (**404 when 0 published machines** per D-08) + Turnstile + `<noscript>` | **DOM/Head PASS** (`38/38` suite) |
| 12 | `/parity/machine` | `/equipment/[category]/[slug]` | `MachineDetailView.tsx` | Payload machine (**404 when draft** per D-08) + Turnstile + `<noscript>` | **DOM/Head PASS** (`38/38` suite) |
| 13 | `/parity/location` | `/locations/[slug]` | `LocationView.tsx` | Payload `locations` (Meru headquarters; `/locations/nairobi` 308 → `/locations/meru`) + `GeneralContractor` JSON-LD | **DOM/Head PASS** (`38/38` suite) |
| 14 | `/parity/insights` | `/insights` | `InsightsView.tsx` | Payload `posts` (**404 when 0 published** per §8) | **DOM/Head PASS** (`38/38` suite) |
| 15 | `/parity/article` | `/insights/[slug]` | `ArticleView.tsx` | Payload `posts` + `Article` JSON-LD | **DOM/Head PASS** (`38/38` suite) |
| 16 | `/parity/privacy` | `/privacy` | `PrivacyView.tsx` | Payload `legal-pages` (`lastUpdated`) | **DOM/Head PASS** (`38/38` suite) |
| 17 | `/parity/cookies` | `/cookies` | `CookiesView.tsx` | Payload `legal-pages` (`lastUpdated`) | **DOM/Head PASS** (`38/38` suite) |
| 18 | `/parity/thank-you` | `/thank-you` | `ThankYouView.tsx` | Server-side `HttpOnly` `sw_last_enquiry` cookie + `ThankYouTracker` GA4 | **DOM/Head PASS** (`38/38` suite) |
| 19 | `/parity/not-found` | `not-found.tsx` | `NotFoundView.tsx` | `noindex`, no canonical/JSON-LD | **DOM/Head PASS** (`38/38` suite) |

---

## 3. Remaining Launch & Verification Checklist (`M6`)

- [x] `pnpm typecheck` passes with 0 errors
- [x] `pnpm build` passes cleanly (`41/41` routes generated against NeonDB)
- [x] `pnpm test` passes (`8/8` test files, `46/46` tests including NeonDB integration tests)
- [x] `tests/parity/dom.spec.ts` passes across all 19 reference pages (`38/38` passed)
- [x] `tests/parity/{styles,behavior,visual}.spec.ts` passes across all 19 reference pages at `390px` & `1440px` (`239/239` passed; combined **277/277 parity tests green**)
- [x] `home` + `insights` post-edit parity regression check passes (`34/34` passed)
- [x] Playwright E2E + axe-core WCAG 2.2 AA suite passes (**63/63 passed**, `12/12` WCAG 2.2 AA checks zero violations, all gated routes 404 including placeholder equipment per D-08)
- [x] Env var alignment (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `EMAIL_FROM`, `NEXT_PUBLIC_MEDIA_URL`)
- [x] Live routes wired to Payload Local API with `SITE-PLAN.md` §8 & `DECISIONS.md` D-08/D-09 gates
- [x] Turnstile (`F6`) + `<noscript>` (D-03) on all live enquiry forms (omitted in `parityMode`)
- [x] Delegated GA4 conversion tracking (`F12`, `SITE-PLAN.md` §10) in `SiteChromeClient.tsx`
- [x] CI workflow updated to run `pnpm parity:prepare:fonts` + `pnpm parity` + Lighthouse CI (`lighthouserc.json`: Mobile `>= 90`, `< 1.5 MB`)
- [x] Placeholder equipment rows unpublished to `draft` in Shena Works NeonDB (D-08)
- [ ] Optional final sign-off across all 6 widths (`390, 768, 1024, 1280, 1440, 1920`)
- [ ] Enable Admin 2FA/TOTP (`BUILD-GUIDE.md` §5.1) and test `scripts/restore-test.sh` against a Neon branch
- [ ] Collect client inputs `I-01`–`I-15` (real photography, NCA/BRS certificates, fleet specs, written permissions)
