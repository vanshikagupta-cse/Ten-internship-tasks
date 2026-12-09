**Live demo:** 
https://vanshikagupta-cse.github.io/day-1-landing-page/

# Spoke & Co. landing page

Day 1, Task 1: a responsive landing page for a fictional community bike repair co-op, built with semantic HTML, Flexbox, Grid and fluid typography.

## How to run it

No build step or dependencies are needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
2. Open `index.html` in your browser (double-click it), or serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit http://localhost:8000.

## What it demonstrates

- **Semantic HTML:** `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`, and an `ol` for the steps.
- **Flexbox:** header, navigation, button groups and footer.
- **Grid:** two-column hero and an auto-fitting services grid (`repeat(auto-fit, minmax(...))`).
- **Typography:** two typefaces and a fluid type scale using `clamp()`, with line lengths capped at 60ch.
- **Responsive:** the hero stacks on narrow screens; the services grid reflows without breakpoints.
- **Accessibility:** skip link, visible focus styles, reduced-motion support.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content |
| `styles.css` | Design tokens, layout and responsive rules |

## Publishing to GitHub

```bash
git init
git add .
git commit -m "Add Day 1 landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

