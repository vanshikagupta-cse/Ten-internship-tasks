# Day 6 – Task 2: Aesthetic CSS Micro-effects (Library Management System)

A small catalogue page with subtle loading transitions, animated toast panels, and modular micro-interactions.

## Run
Open `index.html` in a browser. No install or build step.

## Effects
- **Loading transition:** rows show a shimmer skeleton, then fade into content (`withLoading`).
- **Toast panels:** slide in from the right and slide out after 3 s (`showToast`).
- **Micro-interactions:** buttons lift on hover and press down on click. The Borrow button toggles state with `aria-pressed` (`toggleBorrow`).

## Tests
Open the "Edge-case tests" section on the page (or the browser console). They run on every load.
- Empty and whitespace-only toast message
- Very large message (5000 characters, truncated to 120)
- Wrong-type message (`null`, `undefined`, number, object, array)
- Unknown toast type, and HTML in a message (shown as plain text)

## Design notes
- **One file:** HTML, CSS and JS in `index.html` to keep the project small.
- **Modular:** each effect is its own function (`showToast`, `withLoading`, `toggleBorrow`) and its own CSS block.
- **Error handling:** `showToast` returns `null` for bad input instead of throwing. The load function catches failures and shows an error toast.
- **Safe text:** `textContent` only, never `innerHTML`.
- **Accessible:** toasts sit in an `aria-live` region, buttons have visible focus styles, and `prefers-reduced-motion` turns animations off.
- **Subtle motion:** transitions are 120–350 ms, using only `transform` and `opacity`.
