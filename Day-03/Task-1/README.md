# [Day 3] Vite Configuration Environments

## Run
```bash
npm install
npm run dev      # development mode  -> .env.development
npm run build    # production mode   -> .env.production
npm run preview  # serve the build
npm test         # automated tests
```

## Files
| File | Purpose |
|---|---|
| `vite.config.js` | All Vite settings (see below) |
| `.env.development`, `.env.production` | Values for each environment |
| `config.js` | Reads and validates the env values (input checks) |
| `main.js`, `index.html` | Small page that shows the active config |
| `config.test.js` | Automated tests |

## What `vite.config.js` does
- **Compile configuration:** `loadEnv(mode)` reads the env file that matches the mode.
- **Absolute imports:** `@` points to the project root, so `import { x } from '@/config.js'`.
- **Build optimization:** minify in production only, sourcemaps in development only.
- **Assets processing:** files under 4 KB are inlined; the rest get hashed names in `assets/`.

## Input checks
`validateEnv` rejects a missing or invalid `VITE_API_URL` and an unknown `VITE_LOG_LEVEL`.
