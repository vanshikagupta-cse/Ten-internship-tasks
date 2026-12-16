# Day 4 · Task 2 — Web Accessibility Audit

An accessible course page with **keyboard-navigable tabs**, **ARIA labels**, **WCAG-compliant contrast** and a labelled form. Target: WCAG 2.1 AA.

## Run it
Open `index.html` in a browser.

## Tests
Open `index.html#test` in the browser. A PASS/FAIL list appears at the bottom of the page.
Tests (in `index.html`) cover the tab key handling, the contrast maths (every colour pair used in `style.css`, in both themes), and the form validation.

## Audit: what I checked and what I did
| Area | Problem to avoid | What the page does |
|---|---|---|
| Keyboard | Mouse-only controls, traps | Everything is a real `<button>`, `<a>`, `<input>`. Skip link jumps past the nav. Tabs use the WAI-ARIA pattern: Left/Right (wrapping), Home, End; only the active tab is in the Tab order (roving `tabindex`). |
| Names & roles | Icon button with no name | The theme toggle is an icon, so it has `aria-label="High contrast mode"` and `aria-pressed`. The SVG is `aria-hidden`. Tabs use `role=tablist/tab/tabpanel` with `aria-selected`, `aria-controls`, `aria-labelledby`. |
| Forms | Placeholder-only fields, vague errors | Every input has a visible `<label>`. Errors are text (not colour alone), linked with `aria-describedby`, flagged with `aria-invalid`, and focus moves to the first bad field. Success/failure is announced through `role="status"`. |
| Contrast | Grey-on-white text | Default theme: body 17:1, secondary text 8:1, accent button 8:1, borders 4.5:1. High-contrast toggle: white on black, yellow on black. Verified by tests, not by eye. |
| Focus | Invisible focus | `:focus-visible` shows a 3px outline in a colour with 3:1+ against the background. |
| Structure | Skipped headings, no language | `lang="en"`, one `h1`, headings in order, landmarks (`header`, `nav` with a label, `main`). |
| Touch / motion | Tiny targets, forced animation | Targets are at least 44×44px. `prefers-reduced-motion` disables transitions. |

## Design choices
- **Native elements first.** ARIA only where HTML has no equivalent (tabs, live status).
- **Logic separated from the DOM** (`a11y.js`), so keyboard behaviour and contrast can be tested without a browser.
- **Colours as CSS variables.** The high-contrast theme is one class that swaps the variables.
- **Manual (not automatic) tab activation.** Moving focus with arrows selects the tab; panels are short so this is fine.

## Input checks
- Name is required, email must look like `name@example.com`, message needs 10+ characters; whitespace-only counts as empty.
- `nextTabIndex` returns `null` for non-integer or out-of-range input so a bad call can't move focus.
- `contrastRatio` throws on anything that isn't `#rrggbb`.

## Lighthouse check
1. Open `index.html` in Chrome → DevTools → **Lighthouse** → tick **Accessibility** → *Analyze page load*.
2. Fix anything it flags, re-run, and record the scores below.

| Run | Accessibility score | Notes |
|---|---|---|
| Before fixes | _fill in_ | |
| After fixes | _fill in_ | |

I couldn't run Lighthouse in my environment, so those scores are left for you to fill in after you run it. Lighthouse also only catches roughly a third of issues, so also do a pass with the keyboard only (Tab, Shift+Tab, arrows) and a screen reader (NVDA, VoiceOver, or TalkBack).
