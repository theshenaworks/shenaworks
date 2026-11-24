# Parity kit v2: move finished HTML pages into the Next.js app, provably identical

This supersedes `parity-kit` (v1, single inline-CSS page). Your pages now share `styles.css`, `forms.js` and
`cookie-banner.js`, so the safest route is **convert, do not rewrite**:

1. a converter turns each reference page into TSX mechanically (no interpretation, no "improvements");
2. you add props for the text and images that come from Payload;
3. tests compare every page with its reference by DOM, computed style of every element, pixels and behaviour.

## One-time setup (in the Next.js repo)

1. Copy this folder's contents to the repo root (`scripts/parity`, `tests/parity`, `playwright.parity.config.ts`).
2. Merge `package-scripts.json` into `package.json`, then
   `pnpm add -D @playwright/test pixelmatch pngjs @types/pngjs cross-env sharp parse5 tsx` and
   `pnpm exec playwright install chromium`.
3. Copy your finished prototype folder, untouched, to `docs/reference/site/`
   (`index.html`, `contact.html`, the other pages, `styles.css`, `forms.js`, `cookie-banner.js`, any image folders).
4. Paste `AGENTS-UI-PARITY.md` into the repo's root `AGENTS.md` (Antigravity reads `AGENTS.md`; a `GEMINI.md`
   has higher priority, so mirror the rules there if you have one). Optional: save
   `antigravity-workflow-parity.md` as `.agents/workflows/parity.md` for a `/parity` command.
5. `node scripts/parity/prepare-reference.mjs` creates `.parity/ref` (a copy of your folder with the Pexels photo
   URLs rewritten to `/parity/img/<id>.jpg`) and the matching files in `public/parity/img`, so the reference and
   your pages load byte-identical images. Add `--download` for the real photos. After you self-host fonts in
   `public/fonts`, add `--local-fonts` so both sides use the same font files (edit the file names in the script if yours differ).

## The pipeline

| Stage | Command / action | Result |
|---|---|---|
| 1. Convert | `node scripts/parity/verify-conversion.mjs index.html contact.html` | `.parity/generated/<page>/{sprite,scrim,header,drawer,footer,actions,main.<page>}.tsx` and a report of how the shared chrome differs between pages |
| 2. Prove the conversion | serve `.parity/converted` on :4174 and run `pnpm parity` with `TARGET_BASE=http://localhost:4174` and `PARITY_PAGES` pointing `target` at `/index.html`, `/contact.html` | Converted markup plus the original scripts equals the reference |
| 3. Move into the app | CSS to `src/styles/site.css`; `cookie-banner.js` to `public/`; chrome to `src/components/site` (shared, in the layout); `main.*` to page components | Same markup, same styles |
| 4. Port scripts | chrome script, page scripts and `forms.js` become client hooks with cleanup | Same behaviour |
| 5. Bind content | replace text/href/src/alt with props from Payload; add fixtures and the `/parity/[page]` route | Dynamic content, identical output for fixture content |
| 6. Verify | `pnpm build`, `PARITY=1 pnpm start`, `pnpm parity`, then `pnpm parity:live` | Green, or a named element and property |

Hand `PROMPT-ALL-PAGES.md` to the agent for stages 3 to 6. Stages 1 and 2 are scripts, not agent work.

## What your files tell us (checked by the converter)

- **Shared chrome is identical across home and contact** except two things: `aria-current="page"` on the active nav
  link, and the last item of the mobile action bar (Contact shows "Email" instead of "Request a quote").
  Build the chrome once with a `current` prop and an action-bar `variant`.
- **`cookie-banner.js` is self-contained.** Load it unchanged with `next/script` once in the root layout. It needs a
  `/cookies` page, footer links with `data-cookie-settings`, and `NEXT_PUBLIC_GA_ID`. It uses the CSS variables
  `--bar`, `--ink-900`, `--accent` from `styles.css`.
- **`forms.js` and each page's inline scripts must become hooks.** They run once at load; in Next, pages change
  without reloading, so a page's behaviour has to start when it mounts and stop when it unmounts.
- **The contact form posts natively (multipart) to `/api/enquiry`** with field names such as `hireStart`,
  `hireDuration`, `budgetBand`, `timeline`. Keep the markup and add an adapter route if your working backend differs.
- **Reference quirk:** the sprite has `<symbol id="email">` and the form has `<input id="email">`. Duplicate ids are
  invalid HTML. The tests scope to `#cf`, so it does not matter for parity. If you rename the symbol, change it in
  the reference and in the sprite together.

## What changed in v3

Checked against the current prototype: 19 pages, navy rebrand, wordmark logo, centred nav with a fourth menu (Insights),
looping gallery, projects filter panel, shared `styles.css`, `forms.js`, `carousel.js` and `cookie-banner.js`.

- **Page names that start with a digit now convert.** `404.html` used to produce `404Main`, which is not a valid
  identifier and made the TypeScript step fail. The component is now `Page404Main`.
- **`render-converted.tsx` no longer uses top-level `await`.** v2 only ran when `package.json` had `"type": "module"`;
  a default Next.js project does not, and it failed with "Top-level await is currently not supported with the cjs
  output format". It now runs either way.
- **All 19 pages are in `tests/parity/pages.ts`** (home and contact keep their own behaviour tests; the rest use the
  generic trace). The 404 page is `ref: '/404.html'`, `target: '/parity/not-found'`.
- **The mega panel screenshot test covers all four menus** (Services, Equipment, About, Insights).
- **The converter writes `meta.json` next to each generated page** with the things the JSX does not carry and your
  layout must reproduce: `lang`, `bodyClass`, classes a head script adds to `<html>`, other inline head scripts,
  whether there is a canonical link, how many JSON-LD blocks, and `robots`. Use it to build the per-page layout props.

### Things your Next.js layout must reproduce (these are not in the JSX)

| Page(s) | What |
|---|---|
| 9 pages | `<body class="hw">` (white header from the top): 404, contact, cookies, credentials-and-safety, insights, insights-article, leadership, privacy, thank-you |
| 2 pages | `<body class="hw hw-pad">`: the project page and the machine page |
| 8 pages | no body class (transparent header over a hero): about, equipment, equipment-excavators, index, location-meru, projects, road-construction-and-earthworks, services |
| projects, project | a head script adds class `js` to `<html>` (the filter panel hides and the gallery captions swap on it) |
| 404, thank-you | `noindex`, deliberately no canonical link and no JSON-LD; the DOM test compares these, so leave them out in the app too |

`bodyClass` is part of the DOM signature, so a missing class shows up as a failing `dom` test, not as a quiet visual drift.

## Findings from the first seven pages (v2 notes, still accurate except where v3 says otherwise)

- **Chrome differs per page in only two ways:** `aria-current="page"` on the active nav link, and the last item of the
  mobile action bar (Contact shows "Email"). In v2 the sprites also differed; they are now identical on all 19 pages
  (14 symbols, including `whatsapp`, so build one `LogoSprite` component).
- **`carousel.js`** (project page related-projects row) lives in the reference folder next to `forms.js` and
  `cookie-banner.js`. Port all three to hooks; the home page keeps its own inline carousel script.
- **Inline `onsubmit="return false"` (insights form):** the converter turns it into
  `onSubmit={(e) => e.preventDefault()}` and adds `'use client'` to that file. Any other inline handler is dropped with
  a warning so you port it by hand. The tests ignore `on*` attributes because behaviour is tested separately.
- **Pages that build links from their own address** (share buttons) differ by host and route between the reference
  and the app. The DOM test normalises those URLs.
- **Page-specific scripts to port as hooks:** project gallery (`.gx-frame`), insights search and category filter,
  article copy-link/share, excavator hire form (summary panel), `__swPress` pointer listener, plus `forms.js`.
- **The tests caught a real converter bug on the excavator page:** a `<select>` whose selected `<option>` has no
  `value` attribute submits its text, and the first version wrongly selected the empty first option. Fixed.
  This is the kind of difference the DOM and computed-style tests exist to find.

## What the checks prove (per page)

| Suite | Fails when |
|---|---|
| `dom` | A class, id, attribute, text or SVG path differs, or a wrapper element appears or disappears. Also compares title, description, Open Graph, canonical path and JSON-LD types |
| `styles` (per width) | Any computed style (about 70 properties) or box position/size of any element in header, drawer, main, footer or action bar differs. Prints `reference => yours` |
| `visual` | More than 0.05% of pixels differ in full-page shots, solid header, mega panels, mobile drawer, action bar, reduced motion, pinned statement, cookie banner, and (contact) each enquiry type plus the error summary |
| `behavior` | Nav hover/keyboard/Escape/scrim/scroll states, header hide/solid, drawer and scroll lock, statement wipe, filter chips, cookie banner choices and cookie value, contact type switching, validation messages, file picker (3 files, 10 MB, formats) and the `?type=hire` deep link differ |

Speed it up while iterating: `PARITY_WIDTHS=390,1440`. Run the full set (390, 768, 1024, 1280, 1440, 1920) before sign-off.
Always test a production build, not `pnpm dev`.

## Self-test (v3, done on the current prototype)

All 19 pages were converted (with `404.html` under its real name), rendered back to HTML with their original scripts
re-attached, and compared with the originals at 390 and 1440 px using this kit's own `domSignature`, `styleSignature`
and `open` helpers: DOM structure, computed styles and geometry, and full-page pixels were identical on every page
(0.0000% pixels differing). Every selector the specs use exists on the pages it is used on. The Playwright spec files
themselves need `@playwright/test`, `pixelmatch` and `pngjs`; run `pnpm parity` in your project to execute them.
This proves the converter and the page list, not your Next.js app: your app still has to pass the tests.

## Honest limits

- Parity is exact for fixture content equal to the prototype. Real Payload text of other lengths will lay out
  differently; that is content, not a bug.
- Chromium only is pixel-tested. Identical DOM and CSS render the same elsewhere.
- Photos and wording in the prototype are placeholders (Pexels, claims in the copy). Replace them in Payload.
- Windows PowerShell: set the flag with `$env:PARITY="1"` before `pnpm start`.
