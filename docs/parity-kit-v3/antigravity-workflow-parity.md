# /parity  (save as .agents/workflows/parity.md)

1. Run `node scripts/parity/prepare-reference.mjs`.
2. Run `pnpm build` then start the app with `PARITY=1 pnpm start` in the background.
3. Run `pnpm parity`.
4. If anything fails, open `parity-report/index.html` data or the failure text, identify the element/property
   named in the failure, fix the component or `src/styles/site.css`, and go back to step 3.
5. Stop only when `pnpm parity` passes completely. Paste the summary. Never edit `tests/parity`,
   `docs/reference` or the fixture to make it pass.
