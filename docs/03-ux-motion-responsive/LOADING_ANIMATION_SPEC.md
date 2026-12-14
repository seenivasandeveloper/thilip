# Loading Animation Specification — `SecurityLoader`

Cybersecurity & Application Security preloader tailored to **Thiliphaaran KGM**'s portfolio (`c:\Users\Seenivasan\Documents\Portfolio\DSCE`).

---

## 1. Detected Codebase & Design Token Audit

| Property | Detected Value | Source |
| :--- | :--- | :--- |
| **Framework & Language** | React `^19.0.0` + Vite `^6.2.0` (JSX / ESM) | `package.json` |
| **Styling Engine** | Tailwind CSS `^4.0.9` + DaisyUI `^5.0.0` | `package.json`, `src/index.css` |
| **Animation Library** | `framer-motion` `^12.4.7` *(installed)* | `package.json`, `src/App.jsx` |
| **Color Mode** | Light (`color-scheme: "light"`, DaisyUI theme `tricolor3`) | `src/index.css` |
| **Canvas & Surface Tokens** | `--c1-canvas: #ffffff`, `--c1-surface: #f6f8fc`, `--c-border: rgba(11, 87, 208, 0.14)` | `src/index.css` |
| **Primary & Accent Tokens** | `--c2-cobalt: #0b57d0`, `--c2-cobalt-soft: #d3e3fd`, `--c3-coral: #ff6d3f`, `--c3-coral-soft: #fff0eb` | `src/index.css` |
| **App Entry Point** | `src/App.jsx` (wrapped in `<MotionConfig reducedMotion="user">`) | `src/App.jsx` |

---

## 2. Cybersecurity Visual & Motion Design

1. **VAPT Radar Sweep + AppSec Shield:** Rotating dashed radar ring (`--c2-cobalt`) with a coral target arc (`--c3-coral`) surrounding an AppSec shield whose verification checkmark draws in (`pathLength: 0 -> 1`).
2. **Kinetic Wordmark & Handshake Telemetry:** Staggered `THILIPHAARAN [SEC]` wordmark paired with live monospace security boot steps (`[TLS 1.3 HANDSHAKE]` -> `[VERIFYING SHA-256 INTEGRITY]` -> `[OWASP APPSEC READY]`).
3. **SHA-256 Progress Bar:** GPU-accelerated `scaleX` progress bar (`--c2-cobalt` -> `--c3-coral`) with packet tick indicators.
4. **Accessibility & Duration Control:** Uses `useReducedMotion()` and exposes `MIN_LOADER_DURATION_MS = 1400` in `src/App.jsx`.
