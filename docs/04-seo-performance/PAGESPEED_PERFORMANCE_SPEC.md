# Fast Page Loading & Google PageSpeed Insights (`95–100`) Spec

Performance engineering checklist to achieve **95–100** on Google PageSpeed Insights / Lighthouse (Mobile & Desktop) even with 3D React Bits effects and interactive Web Crypto features.

---

## 1. Core Web Vitals Targets

| Metric | Target | How We Achieve It |
|---|---|---|
| **LCP** (Largest Contentful Paint) | `< 1.8s` | Preload hero portrait (`fetchpriority="high"`), inline critical font rules, defer below-the-fold 3D libraries |
| **INP** (Interaction to Next Paint) | `< 100ms` | Keep React state localized per section, offload heavy canvas loops with `IntersectionObserver` pausing |
| **CLS** (Cumulative Layout Shift) | `< 0.02` | Explicit `width`/`height` or `aspect-ratio` on portrait & mockups; `font-display: swap` |
| **Total JS Bundle (gzipped)** | `< 160 KB` initial | Lazy-load below-the-fold sections & heavy animation wrappers via `React.lazy()` + `Suspense` |

---

## 2. Bundle & Code-Splitting Strategy (Vite + React)

1. **Lazy-Load Below-the-Fold Sections:**
   - Render `Navbar` + `HeroSection` eagerly so First Contentful Paint is instant.
   - Code-split `AboutSection` (3D `ProfileCard` / `Stack`), `ProjectsSection`, `Sha256Lab`, `ExperienceSection`, `SkillsSection`, and `Modals` (`AtsResumeModal`, `CommandPalette`) using `React.lazy()`:
     ```jsx
     const AboutSection = lazy(() => import("./components/about/AboutSection"));
     const Sha256Lab = lazy(() => import("./components/projects/Sha256BlockchainLab"));
     ```
2. **Pause Offscreen Canvas/Animation Loops:**
   - Pause `CircuitFlash` (`requestAnimationFrame`) via `IntersectionObserver` whenever the Hero section scrolls out of view, freeing main-thread CPU for scrolling and the SHA-256 lab.
3. **Tree-Shake Icons & Motion:**
   - Import icons individually from `lucide-react` (`import { ShieldAlert } from "lucide-react"`).
   - Use Framer Motion's `<LazyMotion features={domAnimation}>` + `m` components if bundle size exceeds budget.

---

## 3. Image, Font & Asset Optimization

1. **Hero Transparent Portrait (`thiliphaaran-hero`):**
   - Export in **WebP** or **AVIF** with alpha transparency (`< 80 KB`) alongside a fallback PNG.
   - Specify explicit `width` and `height` attributes + `loading="eager"` + `fetchpriority="high"` on the Hero portrait; use `loading="lazy" decoding="async"` on all below-the-fold screenshots.
2. **Fonts (`Plus Jakarta Sans` + `IBM Plex Mono`):**
   - Load only required weights (`400;500;600;700` for sans, `400;500` for mono) with `&display=swap`, or self-host WOFF2 subsets in `public/fonts/` to eliminate external Google Fonts DNS latency.
3. **CSS Purging:**
   - Tailwind CSS v4 + DaisyUI automatically tree-shakes unused utility classes and unused DaisyUI themes—enable only your active theme (`appsec3d`) in `src/index.css`.

---

## 4. Network, Compression & Caching Headers

When deploying to **Cloudflare Pages** or **Netlify**, add a `public/_headers` file:

```text
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
```

- Enable **Brotli / Gzip** compression (automatic on GitHub Pages, Cloudflare Pages, Vercel, and Netlify).
- Preconnect to font origins (`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`) only if not self-hosting WOFF2 files.

---

## 5. PageSpeed Pre-Release Verification Workflow

1. Run production build: `npm run build` and check `dist/assets/` chunk sizes.
2. Serve production build locally (`npm run preview`) — never benchmark `npm run dev`!
3. Run Chrome Lighthouse in **Incognito** (Mobile preset + Desktop preset) and verify:
   - **Performance >= 95**
   - **Accessibility >= 95**
   - **Best Practices >= 95**
   - **SEO >= 95**
4. Re-test live deployed URL on [PageSpeed Insights](https://pagespeed.web.dev/) to verify real-world HTTP/2/3 caching and TTFB.
