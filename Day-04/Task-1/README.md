# Day 4 · Task 1 — State Persistence with Web Storage

A small reading-list page that remembers your **filters**, **bookmarks** and a **draft note**.

## Run it
Open `index.html` in a browser (no build step, no server needed).

## Tests
Open `index.html#test` in the browser. A PASS/FAIL list appears at the bottom of the page.

## What is stored where
| Data | API | Key | Why |
|---|---|---|---|
| Filters (topic, search text, bookmarked-only) | `localStorage` | `d4t1:filters` | People expect these preferences back on their next visit. |
| Bookmarks (list of item ids) | `localStorage` | `d4t1:bookmarks` | User-curated data should outlive the tab. |
| Draft note | `sessionStorage` | `d4t1:note` | A half-written note should survive a refresh but shouldn't linger after the tab closes. |

## Design choices
- **Persistence lives in `storage.js`, not in the UI.** The module has no DOM dependency, so it's unit tested in Node. The UI (`app.js`) only calls it.
- **Storage is injected** (`createStore(backend)`). Tests pass an in-memory backend or one that throws, so failure paths are tested without a browser.
- **Namespaced keys (`d4t1:`)** avoid collisions with other apps on the same origin.
- **Storing ids, not objects.** Bookmarks are just ids, so editing an item's title never leaves stale copies in storage.
- **Storage never crashes the app.** Reads/writes are wrapped in try/catch (private mode, quota, disabled storage). A failed read returns the default; a failed note save shows a message.
- **Save on every change.** The data is tiny, so there's no debounce and nothing is lost if the tab closes.

## Input checks
Anything typed or read back from storage is treated as untrusted (people can edit localStorage in DevTools):
- Category must be one of the known values, otherwise it reverts to `all`.
- Search text and notes: must be a string, control characters removed, trimmed, capped (60 / 280 chars). `maxlength` is also set on the inputs.
- Bookmarks: must be an array of unique strings that match real item ids; anything else is dropped.
- `onlyBookmarks` is only true when it is exactly `true`.
- Items are rendered with `textContent`, never `innerHTML`, so stored text can't inject markup.

## Files
`index.html` (HTML, CSS, JS and tests together) · `README.md`
