# Day 5 · Task 1 — Semantic Layouts & Styling: Library Management System

A responsive landing page for a fictional public library ("Harbor Street Library"), built with semantic HTML, Flexbox, Grid and a fluid type scale. No libraries, no build step.

## Run it
Open `index.html` in a browser.

## Tests
Open `index.html#test`. A PASS/FAIL list appears at the bottom of the page. They cover form validation, the logger, and the global error handler.

## Design choices
**Semantic structure.** `header` > `nav` (labelled), one `main`, each part a `section` with `aria-labelledby` pointing at its heading, books as `article` inside a list, opening hours as a `dl`, address in `address`, `aside` for "Today", `footer`. One `h1`; headings never skip a level. A skip link is the first focusable element.

**Flexbox vs Grid — each used where it fits.**
- *Flexbox* is for one-dimensional flow: the header (brand + nav wrap onto a second line on narrow screens), the hero (text and "Today" box sit side by side and stack when there's no room), the opening-hours rows, and the button row.
- *Grid* is for two-dimensional layout: the new-arrivals cards use `repeat(auto-fit, minmax(13rem, 1fr))` so the column count adapts without any media query; the services block uses named `grid-template-areas` so the "Borrow" card can span two rows on wide screens and reflow to 2 and then 1 column at breakpoints.

**Typography.** A serif stack (Iowan Old Style / Palatino / Georgia) for headings gives a bookish feel without loading any font files; a system sans for body text. Sizes use a `clamp()` scale (`--step-0` to `--step-3`) so text grows smoothly with the viewport. Body line-height 1.65, paragraphs capped at 65ch for comfortable line length.

**Colour and accessibility.** Text/background pairs are all above 4.5:1 (dark green on pale paper, white on green). Visible focus outline, 44px touch targets, `prefers-reduced-motion` respected, form errors are text and linked with `aria-describedby`.

**Responsive.** Mobile-first fluid widths (`width: min(100% - 2rem, 70rem)`), two breakpoints only (52rem, 34rem), where the services grid changes shape.

## Error handling and logging (new today)
- `Log` records every problem with time, level, message and context. It keeps the latest 50 in memory and mirrors them to the browser console (`console.error/warn/info`), so you can inspect `Log.entries()` in DevTools.
- `Log.safe(fn, fallback, label)` runs code; if it throws, the error is logged and a fallback is returned, so the page keeps working. The sign-up handler runs inside it, and if it fails the visitor sees "Something went wrong. Please try again…" instead of a dead button.
- `window` `error` and `unhandledrejection` listeners catch anything not handled locally and log it.
- The logger itself never throws (console calls are wrapped).
- Log entries contain field names, not what people typed, so no personal data (names, emails) ends up in logs.

## Input checks
Name: string, control characters removed, trimmed, 2–60 chars. Email: required, must look like `name@example.com`, max 120 chars. Card type: must be one of `standard`, `student`, `family`. Missing or non-string values are treated as empty rather than throwing. Invalid fields get `aria-invalid`, an inline message, and focus goes to the first one.

## Files
`index.html` (HTML, CSS, JS and tests) · `README.md`
