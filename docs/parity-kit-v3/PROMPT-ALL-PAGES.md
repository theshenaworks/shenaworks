# Prompt for the agent: migrate the finished HTML pages into the Next.js app

Paste everything below the line into the agent (Planning mode). Run it once for the shared chrome plus the first
page, then reuse the "Per page" section for every other page.

---

The UI of this website is already finished as static HTML in `docs/reference/site/` (pages, `styles.css`,
`forms.js`, `cookie-banner.js`). The Next.js + Payload + Neon app already works. Your job is to move the UI into
the app so that it is **identical to the HTML**: same DOM, same CSS, same behaviour. Only text and images become
dynamic. `AGENTS.md` contains binding "UI PARITY RULES". Read them first.

## Phase A: shared chrome and the first page (home)
1. `node scripts/parity/prepare-reference.mjs`, then `node scripts/parity/verify-conversion.mjs index.html contact.html`.
   Read the printed chrome report: it lists exactly what differs between pages (the active-link `aria-current`, and the
   last mobile action-bar item).
2. `src/styles/site.css` = `docs/reference/site/styles.css` byte for byte, plus the self-hosted `@font-face` rules at
   the top. Import it only in the `(site)` layout. Remove older public global CSS, Tailwind preflight and the 62.5% root font size.
3. From `.parity/generated/index/`, create `src/components/site/` with `LogoSprite`, `Scrim`, `SiteHeader({ current })`,
   `MobileDrawer`, `SiteFooter`, `MobileActionBar({ variant })`. Keep the generated markup. Put them in the layout.
4. Port the shared chrome script to `useSiteChrome` (client). Load `cookie-banner.js` unchanged from `public/`
   with `next/script` in the root layout. Footer links with `data-cookie-settings` must keep that attribute.
5. Convert `main.index.tsx` to `HomePage` with typed props. Port the home scripts (pinned statement, filter chips)
   to a `HomeBehaviors` client component. Map props to the data the app already loads from Payload.
6. Fixture and parity route: `src/content/fixtures/home.ts` transcribes the reference content exactly (images
   `/parity/img/<id>.jpg`). `src/app/(site)/parity/[page]/page.tsx` renders the page with its fixture only when
   `process.env.PARITY === '1'` (otherwise `notFound()`; `export const dynamic = 'force-dynamic'`).
7. Loop: `pnpm build`, `PARITY=1 pnpm start`, `pnpm parity`. Fix causes in components, CSS or hooks, never in tests.
   Re-run the whole suite after each fix. Stop only when it is green for `home`.

## Per page (contact next, then every other page)
1. Convert: `node scripts/parity/verify-conversion.mjs <page>.html`. Take `main.<page>.tsx` and make it the page component.
2. Add the page to `tests/parity/pages.ts` (`name`, `ref`, `target: '/parity/<name>'`, `kind`) and a fixture.
3. Port that page's scripts and `forms.js` behaviour (`useFormEnhancements`: textarea grow, empty selects, file picker
   with 3 files, 10 MB each, PDF/JPG/PNG/WEBP) as hooks with cleanup.
4. Forms: keep the markup, field names, ids and messages. Point the form at the working backend through an adapter
   route if names or paths differ (the reference posts multipart to `/api/enquiry`). The adapter must return the
   same redirect/response behaviour the page expects.
5. Run `pnpm parity` for the page until green.

## Finish
Wire real content: `pnpm parity:live` compares the real routes (seeded with the fixture values) with the reference.
Then, and only then, swap internal `<a>` for `Link` and consider `next/image`, re-running parity after each change.
Report the final summaries, the list of files created/changed/deleted, and any behaviour you could not match.

## Hard constraints
No Tailwind classes. No class or id renames. No px-to-rem. No wrappers. No new dependencies besides the dev tools in
`package-scripts.json`. Do not edit `docs/reference`, `tests/parity`, thresholds or fixtures to get green.
