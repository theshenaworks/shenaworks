## UI PARITY RULES (every public page, header, nav, footer, cookie banner, forms)

These rules override anything in DESIGN.md, SITE-PLAN.md, BUILD-GUIDE.md or CONTENT.md about how pages LOOK
or BEHAVE. Those documents still apply to content, routes, Payload and data.

**Source of truth:** the folder `docs/reference/site/` (finished HTML pages, `styles.css`, `forms.js`,
`cookie-banner.js`). It is read-only. Never edit it, never "fix" it. If you believe the reference has a bug,
write it in `docs/reference/BUGS.md` and keep matching the reference.

1. **Convert, never rewrite.** Start every page from the generated files in `.parity/generated/<page>/`
   (`node scripts/parity/verify-conversion.mjs <page>.html`). They are a mechanical re-spelling of the reference
   markup in TSX. Keep their structure. You may only replace text, `href`, `src` and `alt` values with props, and
   add the minimum props for per-page differences (for example `current` for `aria-current`).
2. **Same CSS.** `docs/reference/site/styles.css` is copied byte for byte to `src/styles/site.css` and imported
   once in the public `(site)` layout. No Tailwind utilities, no restyling, no class renames, no px-to-rem,
   no extra wrappers. The public site must not load Tailwind preflight or set `html { font-size: 62.5% }`.
3. **Shared chrome is one component set.** The logo sprite, scrim, header, drawer, footer and mobile action bar
   are identical across pages except `aria-current="page"` on the active link and the last item of the mobile
   action bar (Contact swaps "Request a quote" for "Email"). Build them once in the `(site)` layout.
4. **Same behaviour.** Port every script to a client hook, line for line: shared chrome (nav, header, drawer),
   page scripts (home statement/chips, contact form), and `forms.js` (textarea grow, empty selects, file picker).
   Wrap in `useEffect`, add cleanup, keep ids, timers, thresholds and class toggles. `cookie-banner.js` is
   self-contained: copy it unchanged to `public/cookie-banner.js` and load it once in the root layout with
   `next/script` (`afterInteractive`), after an inline `window.SW_GA_ID = process.env.NEXT_PUBLIC_GA_ID`.
5. **Forms keep the reference contract.** Field names, ids, `novalidate`, `data-*`, messages and the native
   multipart POST stay exactly as in the reference. If the working backend expects different names or a different
   path (the reference posts to `/api/enquiry`), add a thin adapter route that maps the reference fields to the
   backend. Do not change the form markup to fit the backend.
6. **Content is props, layout is code.** Components take typed props. Payload/Neon supplies the values.
   Structure and styling never come from the CMS. Optional content that is empty renders nothing, not a gap.
7. **Fonts.** Self-host WOFF2 with `@font-face` declared at the top of `site.css` using the exact family names the
   reference uses (`Roboto`, `Roboto Condensed`). No `next/font` aliasing.
8. **Images.** Plain `<img>` first, exactly as in the reference. Replace with `next/image` or `<Link>` only
   after parity passes and only if parity still passes.
9. **Done means green.** A page is finished only when `pnpm parity` passes for it against a production build
   (`pnpm build && pnpm start`, `PARITY=1`). Paste the summary line. Never edit the tests, thresholds, reference or
   fixtures to make a test pass. If a test looks wrong, stop and say so.
10. **Scope.** One page per task. Do not touch other pages while migrating a page.
