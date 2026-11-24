# AGENTS.md — Shena Works Website Handover & Developer Brief

Read this file first before writing any code. Everything required to build `shenaworksltd.com` from empty repo to production launch is specified below and in the normative documents.

---

## 0. UI PARITY RULES (every public page, header, nav, footer, cookie banner, forms)

These rules override anything in `DESIGN.md`, `SITE-PLAN.md`, `BUILD-GUIDE.md` or `CONTENT.md` about how pages **LOOK** or **BEHAVE**. Those documents still apply to content, routes, Payload, publishing gates and backend data.

**Source of truth:** the folder `docs/reference/` (19 finished HTML pages, `styles.css`, `forms.js`, `carousel.js`, `cookie-banner.js`). It is read-only. Never edit it, never "fix" it. If you believe the reference has a bug, write it in `docs/reference/BUGS.md` and keep matching the reference.

1. **Convert, never rewrite.** Start every page from the generated files in `.parity/generated/<page>/` (`pnpm parity:convert <page>.html`). They are a mechanical re-spelling of the reference markup in TSX. Keep their structure. You may only replace text, `href`, `src` and `alt` values with props, and add the minimum props for per-page differences (for example `current` for `aria-current`).
2. **Same CSS.** `docs/reference/styles.css` is copied byte for byte to `src/styles/site.css` (with self-hosted `@font-face` rules at the top) and imported once in the public `(site)` layout. No Tailwind utilities, no restyling, no class renames, no px-to-rem, no extra wrappers. The public site must not load Tailwind preflight or set `html { font-size: 62.5% }`.
3. **Shared chrome is one component set.** The logo sprite, scrim, header, drawer, footer and mobile action bar are identical across all 19 pages except `aria-current="page"` on the active nav link and the last item of the mobile action bar (Contact swaps "Request a quote" for "Email"). Build them once in `src/components/site/` and render them in the `(site)` layout.
4. **Same behaviour.** Port every script to a client hook, line for line: shared chrome (nav, header, drawer), page scripts (home statement/chips/carousel, contact form, gallery, filters, share, hire forms), `carousel.js`, and `forms.js` (textarea grow, empty selects, file picker). Wrap in `useEffect`, add cleanup, keep ids, timers, thresholds and class toggles. `cookie-banner.js` is self-contained: copy it unchanged to `public/cookie-banner.js` and load it once in the `(site)` layout with `next/script` (`afterInteractive`), after an inline `window.SW_GA_ID = ...`.
5. **Forms keep the reference contract.** Field names, ids, `novalidate`, `data-*`, messages and the native POST stay exactly as in the reference. Keep `/api/enquiry` working (thin adapter route forwarding to `/api/enquiries`). Do not change the form markup to fit the backend.
6. **Content is props, layout is code.** Components take typed props. Payload/Neon supplies the values. Structure and styling never come from the CMS. Optional content that is empty renders nothing, not a gap.
7. **Fonts.** Self-host WOFF2 with `@font-face` declared at the top of `src/styles/site.css` using the exact family names the reference uses (`Roboto`, `Roboto Condensed`). No `next/font` aliasing on `(site)`.
8. **Images.** Plain `<img>` first, exactly as in the reference. Replace with `next/image` or `<Link>` only after parity passes and only if parity still passes.
9. **Layout & `<head>` parity.** Reproduce `meta.json` per page (`lang="en-KE"`, `bodyClass`: `""`, `"hw"`, or `"hw hw-pad"`, `html.classList.add('js')` on `projects` and `project`, canonical path, exact `og:*`, JSON-LD outside `<main>`, and `noindex` with no description/OG/canonical/JSON-LD on `404` and `thank-you`).
10. **Done means green.** A page is finished only when `pnpm parity` passes for it against a production build (`pnpm build`, `PARITY=1 pnpm start`). Paste the summary line. Never edit `tests/parity/`, thresholds, `docs/reference/`, or fixtures to make a test pass. If a test looks wrong, stop and say so.
11. **Scope.** One page per task. Do not touch other pages while migrating a page.

---

## 1. Document map and reading order

| Order | File | Purpose |
|---|---|---|
| **0** | [`docs/reference/`](./docs/reference/) & [`docs/parity-kit-v3/`](./docs/parity-kit-v3/) | **Normative UI source of truth & parity harness.** All 19 HTML pages, `styles.css`, `forms.js`, `carousel.js`, `cookie-banner.js`, mechanical TSX converter, and Playwright DOM/style/pixel/behavior parity suite. |
| **1** | [`docs/DESIGN.md`](./docs/DESIGN.md) | Background design rationale (superseded by Section 0 and `docs/reference/styles.css` for visual look, palette, CSS and DOM). |
| **2** | [`docs/SITE-PLAN.md`](./docs/SITE-PLAN.md) | **Normative site plan.** Full sitemap, URL table, conditional rendering rules (section 8), SEO metadata and GA4 analytics map. |
| **3** | [`docs/CONTENT.md`](./docs/CONTENT.md) | **CMS seed deck & facts register.** Reconciled company/founder facts, client input tracker (`I-01`–`I-15`), Services, Projects, Equipment, Team, Credentials, Testimonials, Locations, Insights, and Kenya DPA privacy/cookie notices. |
| **4** | [`docs/BUILD-GUIDE.md`](./docs/BUILD-GUIDE.md) | **Engineering & architecture guide.** Next.js 16 + Payload CMS 3 + NeonDB (PostgreSQL) + Cloudflare R2 + Vercel setup, required MCP servers, publishing-gate hook (`enforcePublishingGate`), Zod enquiry schema & Kenyan phone normaliser, Turnstile & Resend pipeline, JSON-LD builders, and backup checks. |
| **5** | [`docs/MIGRATION-REGISTER.md`](./docs/MIGRATION-REGISTER.md) | **Component migration & parity register.** Tracks migration status across pages. |

---

## 2. Required MCP servers and agent skills

Before starting infrastructure or deployment tasks, verify that the following four MCP servers (and their associated agent skills) are connected in your environment. Prefer calling these MCP tools over manual dashboard steps or ad-hoc shell scripts:

| Service | Official MCP Server / Resource | What the agent uses it for |
|---|---|---|
| **Cloudflare (API & R2)** | [Cloudflare API MCP Server](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/#cloudflare-api-mcp-server) | Provision and configure R2 buckets (`shena-media-public`, `shena-enquiries-private`, backup bucket), bind custom domain `media.shenaworksltd.com`, configure CORS/cache rules, manage DNS records and Cloudflare Turnstile widgets. |
| **Neon DB** | [Neon MCP Server](https://neon.com/docs/ai/neon-mcp-server) | Create/manage the Neon Postgres project, create `production` and `staging` database branches, retrieve pooled (`-pooler`) and direct connection strings, inspect schema/migrations, and test branch/point-in-time restores. |
| **Vercel** | [Vercel MCP Server](https://vercel.com/docs/agent-resources/vercel-mcp) | Create and link the Vercel project, set `production` / `preview` environment variables, inspect build and runtime logs, verify preview deployment URLs per PR, and manage domain cut-over (`shenaworksltd.com`). |
| **GitHub** | [GitHub MCP Server](https://github.com/github/github-mcp-server) | Manage repository branches (`main`, `staging`, milestone feature branches), open/review PRs, inspect GitHub Actions CI runs and scheduled database backup workflows. |

---

## 3. Non-negotiable content, publishing & verification rules

1. **Follow Section 0 strictly for all public UI:** Visual tokens (Navy `#022460` / Gold `#CB984E` on dark surfaces, `styles.css`), DOM structure, self-hosted `@font-face` fonts, and behaviors must match `docs/reference/` and pass `pnpm parity` (`maxDiffPixelRatio <= 0.0005` / `0.05%`, zero DOM/style/behavior diffs).
2. **Enforce the publishing gate in code and content:**
   - Never publish a string containing `[CONFIRM`.
   - Never use banned superlatives (`premier`, `leading`, `best`, `world-class`, `unrivalled`, `cutting-edge`, `seamless`).
   - Keep `architecture-and-consultancy` and `bills-of-quantities-and-estimating` in `draft` until registered professionals (`I-03`) are recorded.
   - Never render a public-official endorsement (`isPublicOfficial: true`) on Home, on Leadership, first in a list, or in `Review` JSON-LD.
   - Never use stock or AI-generated photography in production (prototype Pexels images are for `/parity/[page]` fixture verification only).
   - Blocks that `SITE-PLAN.md` section 8 says to hide (ProofBar, Testimonial, Insights, unpublished locations) stay hidden on live routes until their Payload data passes the gate.
3. **Keep `(site)` and `(payload)` isolated:** Never import `src/styles/site.css` into `src/app/(payload)/`, and never import Tailwind preflight or `src/styles/globals.css` into `src/app/(site)/`.

---

## 4. Parity Migration Workflow

1. **Prepare reference:** `pnpm parity:prepare:fonts` (copies `docs/reference/` to `.parity/ref/`, rewrites Pexels URLs to `/parity/img/<id>.jpg`, injects self-hosted `@font-face` rules).
2. **Convert:** `pnpm parity:convert <page>.html` (generates `.parity/generated/<page>/*` and `meta.json`).
3. **Move into app:** Use `.parity/generated/<page>/main.<page>.tsx`, add typed props, port scripts to hooks with cleanup, add fixture in `src/content/fixtures/<name>.ts` and register in `src/app/(site)/parity/[page]/page.tsx`.
4. **Verify:** `pnpm build`, run `PARITY=1 pnpm start`, and execute `pnpm parity` (with `PARITY_PAGES` or full suite) until 100% green.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
