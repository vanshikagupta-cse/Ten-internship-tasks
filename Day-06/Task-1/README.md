# Day 6 – Task 1: Asynchronous Fetch Operations (Library Management System)

Search a book catalogue using the public [Open Library API](https://openlibrary.org/dev/docs/api/search) and render results as cards.

## Run
Open `index.html` in a browser. No install or build step.

## Tests
Open the "Edge-case tests" section on the page (or the browser console). They run on every load.
- Empty and whitespace-only input
- Very large input (over 100 characters)
- Wrong-type input (`null`, `undefined`, number, object, array, boolean)
- HTTP error, bad JSON shape, and network failure (using a fake `fetch`)

## Design notes
- **One file:** HTML, CSS and JS in `index.html` to keep the project small.
- **Validate first:** `validateQuery` runs before any request, so bad input never reaches the network.
- **Error handling:** `fetchBooks` uses `async/await` with `try/catch/finally`, checks `res.ok`, checks the response shape, and uses an 8 s timeout via `AbortController`. Each failure maps to a short message the user can act on.
- **Safe rendering:** cards use `textContent`, never `innerHTML`, so API data cannot inject HTML.
- **Testable:** `fetchImpl` is a parameter, so tests can fake responses without real requests.
- **Swapping the API:** change `API` and the fields read in `renderBooks` to use Rick and Morty or a weather API instead.
