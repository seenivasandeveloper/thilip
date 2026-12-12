# Animations Specification — React Bits + Framer Motion + Reduced Motion

Motion choreography spec governing entrance reveals, 3D tilt physics, text animations, and background effects across **Thiliphaaran KGM**'s portfolio.

---

## 1. Motion Principles

1. **Purposeful, Not Noisy:** Use continuous motion only in the Hero (`CircuitFlash`, `RotatingText`, subtle 3D floating badges) and `LogoLoop`; keep reading sections calm once scrolled into view (`viewport={{ once: true }}`).
2. **GPU-Composited Properties Only:** Animate exclusively `transform` (`translate3d`, `rotateX`, `rotateY`, `scale`) and `opacity` (never `width`, `height`, `top`, `left`, or `margin`) to hold a steady 60fps.
3. **Mandatory Reduced-Motion Support:** Respect `prefers-reduced-motion: reduce` via both CSS media queries and Framer Motion's `useReducedMotion()` hook.

---

## 2. Animation Inventory by Section

| Section | Component / Effect | Trigger | Timing / Physics |
|---|---|---|---|
| **Hero Background** | `CircuitFlash` (React Bits Pro / Canvas fallback) | Continuous + cursor proximity | 60fps `requestAnimationFrame`; static dot-grid when reduced motion is enabled |
| **Navbar** | `GooeyNav` | Click / active route change | Fluid spring pill transition (`stiffness: 380, damping: 30`) |
| **Hero Name** | `TechText` | Hover / pointer proximity | Blueprint vector outline trace + measurement tick animation |
| **Hero Role Subtitle** | `RotatingText` | Interval (`2600ms`) | 3D Y-flip / vertical slide (`duration: 0.4s`, `ease: [0.22, 1, 0.36, 1]`) |
| **Hero 3D Right Stage** | Portrait + Blob + 5 Floating Role Icons | Pointer parallax + idle float | `rotateX/Y` (`±6deg`), staggered `translateY(±8px)` over `4s–5.5s ease-in-out infinite` |
| **Section Headings** | `BlurText` | Scroll into view (`once: true`) | Word-by-word `blur(8px) -> blur(0px)` + `opacity: 0 -> 1` (`stagger: 0.05s`) |
| **About Profile Card** | `ProfileCard` + 180° Y-Flip | Pointer move + Click | Tilt (`±10deg`), 180° flip (`duration: 0.55s`, `preserve-3d`) |
| **About VAPT Deck** | `Stack` | Drag / fling / click | Spring physics (`stiffness: 260, damping: 24`) |
| **Projects & Certs** | `TiltedCard` & `SpotlightCard` | Pointer hover | Cursor spotlight radial mask + `±6deg` 3D tilt |
| **Skills Dock** | `Dock` + `LogoLoop` | Pointer proximity / Continuous | Gaussian distance magnification (`scale: 1 -> 1.35`) + `28s` linear loop (pauses on hover) |
| **Stats (`8.0`, `2`, `3+`)** | `CountUp` | Scroll into view (`once: true`) | Smooth ease-out interpolation over `1.2s` |

---

## 3. Reduced Motion Fallback Matrix

When `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is `true`:
- `CircuitFlash`: Render static dot-matrix pattern without rays or frame loop.
- `RotatingText`: Cross-fade (`opacity`) or display static primary role (`Application Security & VAPT Engineer`).
- Floating 3D icons & `LogoLoop`: Stop infinite keyframes; keep icons stationary in balanced positions.
- `TiltedCard` / `ProfileCard`: Disable 3D tilt rotation; keep instant 180° state swap on flip click.
- `BlurText` & `CountUp`: Render final sharp text and final numbers immediately (`duration: 0`).
