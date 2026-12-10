# [Day 3] Mobile Breakpoint Layouts

## Run
```bash
npm install
npm run dev     # open the network URL on your phone
npm run build
npm test
```

## Files
| File | Purpose |
|---|---|
| `index.html` | Page: route cards + subscribe form |
| `style.css` | Mobile-first CSS and breakpoints |
| `script.js` | Tap handling for touch devices + email check |
| `script.test.js` | Automated tests |

## Mobile-first breakpoints
Base CSS is the phone layout (1 column). Larger screens only add rules with `min-width`:
- `600px` and up: 2 columns
- `960px` and up: 3 columns, centered container

## Touch gesture and hover adaptations
- Hover styles are inside `@media (hover: hover) and (pointer: fine)`, so phones never get stuck hover states.
- On touch devices, cards open and close on tap. Enter and Space also work for keyboard users.
- Buttons and inputs are at least 44px tall for easy tapping.

## Input checks
`validateEmail` rejects empty, non-string, too long and badly formatted emails with a clear message.
