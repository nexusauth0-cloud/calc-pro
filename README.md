# CalcPro - Calculator & Unit Converter PWA

[![CI](https://github.com/nexusauth0-cloud/calc-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/nexusauth0-cloud/calc-pro/actions/workflows/ci.yml)

A modern, mobile-first Progressive Web App combining a scientific calculator, unit converter, and math tools with full offline support.

## Features

### Calculator Modes
- **Standard** — Basic arithmetic with memory functions (M+, M-, MR, MC), long-press backspace
- **Scientific** — Trigonometry (sin/cos/tan), logarithms, factorial, exponents, constants (π, e), DEG/RAD toggle
- **Programmer** — HEX/DEC/OCT/BIN with bitwise operations (AND, OR, XOR, NOT, left/right shifts)
- **Graphing** — Plot functions with drag/pan/zoom, color picker, multiple curves, export as PNG

### Unit Converter (14 Categories)
Length, Mass, Area, Volume, Time, Speed, Temperature, Data Storage, Energy, Pressure, Power, Force, Angle, Currency

**Currency** includes **USD, EUR, GBP, JPY, CNY, INR, NGN, CAD, AUD, CHF, KRW, BRL, MXN, AED, SAR, ZAR, SGD, PHP, THB, IDR, MYR, TRY** with live rates and offline fallback.

**Custom units** — Define your own conversion formulas using `x` (e.g. `x * 0.3048` for feet→meters)

### Tools
- **BMI Calculator** — Metric/Imperial with category visualization
- **Percent Calculator** — % of, what %, add %, subtract %, percent change
- **Scientific Constants** — 20+ constants with search
- **Equation Solver** — Linear, Quadratic, Cubic with visual graph and root markers

### User Experience
- 6 color themes (Dark, Light, Purple, Forest, Ocean, Sunset)
- Sound effects (toggle in Settings)
- Number formatting (thousands separators toggle)
- Share/copy calculation results
- 6 languages (EN, ES, FR, DE, JA, ZH)
- Keyboard shortcuts (press `?`)
- Favorite conversions with star button
- Full history with search, export, delete

### PWA & Offline
- Installable on Android/iOS/desktop
- Full offline functionality via service workers
- Cached currency rates with offline fallback
- Persistent history, favorites, settings via localStorage

## Product Preview

### Standard Calculator

![Standard calculator with memory functions, parentheses, and operator buttons](docs/screenshots/calculator-standard.png)

### Unit Converter

![Unit converter showing Length category with feet to meters conversion](docs/screenshots/unit-converter.png)

### Currency Converter

![Currency converter showing live USD to NGN exchange rate with date stamp](docs/screenshots/currency-converter.png)

### Theme Variation (Forest)

![Calculator in Forest dark theme — green accent on dark background](docs/screenshots/theme-forest.png)

### Mobile Experience

![Home page on mobile viewport showing quick-access tool cards](docs/screenshots/mobile-home.png)

## Quick Start

**Prerequisites:** Node.js 18+ and npm.

```bash
npm install
npm run dev            # http://localhost:3000
npm test               # 46 unit tests
npm run build          # Production build → dist/
```

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` / `test:watch` | Vitest unit tests |
| `npm run server` | Optional sync backend on `:3001` (requires `cd backend && npm install` first — see Backend) |
| `npm run lint` | ESLint over `src/` |

## Architecture

Calc Pro is deliberately client-first. The layers, separated:

```text
┌─ Core (always local, always offline) ─────────────────────┐
│ Calculators · converters · constants · history · settings │
│ Pure React + mathjs — no network required                 │
└───────────────────────────────────────────────────────────┘
┌─ PWA layer ───────────────────────────────────────────────┐
│ Service worker (vite-plugin-pwa) · installable manifest   │
│ offline.html fallback · cached app shell                  │
└───────────────────────────────────────────────────────────┘
┌─ External data (optional, degrade gracefully) ───────────┐
│ Live currency rates from exchangerate-api.com             │
│ → cached after first fetch; hardcoded fallback rates      │
│   guarantee offline conversions                           │
└───────────────────────────────────────────────────────────┘
┌─ Sync backend (optional) ────────────────────────────────┐
│ Express + SQLite (better-sqlite3) storing history and     │
│ settings; falls back to in-memory storage if SQLite       │
│ is unavailable. Not required for any calculator feature.  │
└───────────────────────────────────────────────────────────┘
```

In short: the calculator works fully offline; the currency converter works offline with cached/fallback rates; the sync backend only matters if you want server-persisted history.

## Troubleshooting / Common Issues

### 1. Blank screen on first load
**Cause:** i18n JSON imports failing in certain environments.
**Fix:** Run `npm run build && npm run preview` instead of `npm run dev`. If problem persists, clear browser cache and reload.

### 2. Currency converter shows wrong values
**Cause:** The exchange rate API returns UPPERCASE currency codes (`EUR`, `NGN`) but the app looks them up as lowercase (`eur`, `ngn`).
**Fix:** ✅ This is already handled in the current version — all API keys are lowercased before storage. Make sure you have the latest build (`git pull && npm run build`).

### 3. Currency rates not updating
**Cause:** Network request to `exchangerate-api.com` may be blocked or slow.
**Fix:** The app caches rates and falls back to last-known values. Wait for network access or check your firewall. Fallback rates are hardcoded and always work offline.

### 4. `uv_interface_addresses` error when starting dev server
**Cause:** The Vite `host: true` option tries to enumerate all network interfaces, which fails in restricted environments (containers, some VPS).
**Fix:** This is already fixed in the current version — `host` is set to `'localhost'`. If you see this, update `vite.config.js` → `server.host` from `true` to `'localhost'` or `'127.0.0.1'`.

### 5. `esbuild` ARM64 / SIGBUS errors
**Cause:** Native esbuild binary not compatible with your CPU architecture (e.g., ARM64, aarch64).
**Fix:** Run `npx vite optimize --force` once. If it persists, delete `node_modules/.vite` and restart. For persistent issues, use `npm run build && npm run preview` instead.

### 6. Service worker not caching / PWA not installing
**Cause:** Browser requires HTTPS for service workers (except localhost).
**Fix:** Deploy to a HTTPS host (Vercel, Netlify, GitHub Pages). The app works fully offline once loaded.

### 7. Graphs not plotting
**Cause:** The expression parser expects JavaScript-compatible math syntax.
**Fix:** Use `sin(x)`, `cos(x)`, `tan(x)`, `x^2`, `sqrt(x)`, `log(x)`, `ln(x)`, `abs(x)`, `pi`, `e`. Multiplication requires `*` (e.g. `2*x`, not `2x`).

### 8. App not responding on mobile
**Cause:** Touch events may conflict with scrolling.
**Fix:** The graph canvas supports touch drag/pan. For other areas, ensure you're tapping buttons — swipe gestures don't trigger calculator buttons.

### 9. Locale-based currency doesn't auto-select
**Cause:** The `Intl.NumberFormat` API may not support your locale's currency.
**Fix:** Manually select your currency from the dropdown. The app defaults to USD if detection fails.

## Keyboard Shortcuts

Only these keyboard shortcuts are actually wired up:

| Key | Action |
|-----|--------|
| `?` | Open the shortcuts modal |
| `Escape` | Close the shortcuts modal |
| `Enter` | Evaluate the expression in the Graphing calculator input |

> Note: The calculator button grids do **not** listen for keyboard input (number keys, operators, `Enter`, `Backspace`, and parentheses only work by clicking/tapping the on-screen buttons).

## Backend (Optional)

For server-side persistence:

```bash
cd backend
npm install && npm start   # http://localhost:3001
```

## Deployment

```bash
npm run build   # Output in dist/
```

### Vercel
```bash
npx vercel --prod
```

### Netlify
Deploy `dist/` folder or use `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"
```

## Tech Stack

React 18, Vite, Tailwind CSS, React Router, react-i18next, react-icons (Feather), mathjs, Canvas 2D API (graphing), Workbox via vite-plugin-pwa (PWA), Vitest (testing).

## License

Released under the [MIT License](LICENSE).
