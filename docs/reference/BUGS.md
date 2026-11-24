# Reference Bugs Log

Known bugs in `docs/reference/` observed during parity migration. Per `AGENTS.md` Section 0, `docs/reference/` is kept read-only and the app matches the reference behavior until the reference itself is updated.

1. **Duplicate `id="email"` across sprite and enquiry forms (`contact.html`, `credentials-and-safety.html`, `road-construction-and-earthworks.html`, `equipment*.html`):**
   - The shared SVG sprite defines `<symbol id="email">`, while enquiry forms define `<input id="email" name="email" type="email">`.
   - Because `document.getElementById('email')` returns the first match (the `<symbol>` in the sprite), `blur` and `submit` validation in the reference script attach to `<symbol id="email">` instead of `<input id="email">`.
   - Fix when ready to update the reference: rename the sprite symbol (e.g., `id="ic-email"`) and its `<use href="#ic-email">` references across all 19 HTML files, then update `LogoSprite.tsx` and the form hook together.
