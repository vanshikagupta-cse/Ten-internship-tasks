# Day 5 · Task 2 — Interactivity with Vanilla JS: Library Management System

An interactive library dashboard in plain JavaScript (zero libraries). Search, filter and sort the catalogue in real time, borrow and return books, add new books, and see any problems in a built-in log.

## Run it
Open `index.html` in a browser.

## Tests
Open `index.html#test`. A PASS/FAIL list appears at the bottom of the page (22 tests: data logic, validation, storage failures, logging, and two UI behaviours).

## What it does
- **Real-time filtering:** typing in the search box, or changing genre / status / sort, re-renders the table immediately (`input` / `change` events, no submit button).
- **Live summary:** the four counters (total, available, on loan, overdue) recalculate after every change.
- **Borrow / Return:** a loan lasts 14 days. Status is derived from the due date (no due date = available; past due = overdue), so there's no separate status field that can get out of sync.
- **Add a book:** validated form, saved with the rest of the data.
- **Persistence:** books are saved in `localStorage` and restored on reload.

## Design choices
- **Pure functions for logic** (`statusOf`, `filterBooks`, `statsOf`, `validateBook`, `sanitizeBooks`, `loadBooks`) kept apart from DOM code, so they are easy to test. Storage is passed in as a parameter, so tests can simulate broken storage.
- **One source of truth:** `books` array + `f` (filters). `render()` rebuilds the table and counters from those two, every time.
- **Safe DOM building:** rows are created with `createElement` and `textContent`, never `innerHTML`, so book titles can't inject markup.
- **Accessible:** real `<table>` with `<th scope>`, labelled controls, button labels like "Borrow Dune", live regions for the result count and messages, status shown as text as well as colour, visible focus.

## Error handling and logging (new today)
- **`Log`** records time, level, message and context; keeps the last 50; mirrors to the console; and updates the **Problem log** panel on the page, so a problem is visible without opening DevTools.
- **`Log.safe(fn, fallback, label)`** wraps risky work (loading, saving, rendering, borrowing, adding). On failure it logs and returns a fallback instead of crashing.
- **Loading:** corrupt JSON, wrong data shape or blocked storage → starter catalogue loads and the reason is logged. Individual bad records are skipped and logged one by one, so one bad record can't hide the rest.
- **Saving:** if storage is full or blocked, the app keeps working in memory and tells the user the change couldn't be saved.
- **Rendering:** if drawing the table throws, a red message appears ("Something went wrong while updating the list…") and the error is logged. The next successful render clears the message.
- **Global handlers** for `error` and `unhandledrejection` log anything else that slips through.

## Input checks
Title and author: text only, control characters removed, trimmed, required, max 100 chars. Genre: must be in the allowed list. Year: whole number from 1400 to the current year. Due date: `null` or `YYYY-MM-DD`. Search text: cleaned and capped at 60 chars. Saved data is re-validated on load, because `localStorage` can be edited or corrupted. Invalid fields get `aria-invalid`, an inline message, and focus moves to the first one. Log entries contain field names, not typed values.

## Files
`index.html` (HTML, CSS, JS and tests) · `README.md`
