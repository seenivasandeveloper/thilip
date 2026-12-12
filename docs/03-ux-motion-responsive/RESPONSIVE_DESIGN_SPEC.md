# Responsive Design Specification — Mobile, Tablet & Desktop Breakpoints

Breakpoint architecture, touch ergonomics, and overflow prevention rules ensuring **Thiliphaaran KGM**'s 3D **React Bits + DaisyUI** portfolio works cleanly from `320px` phones up to `1440px+` ultrawide screens.

---

## 1. Breakpoint Matrix

| Tier | Width | Layout Rules |
|---|---|---|
| **Small Mobile** | `320px – 639px` | Single-column (`grid-cols-1`); `16px` horizontal padding; compact `48px` navbar with DaisyUI drawer/dropdown menu; wrap-friendly `Dock` & `badge` pills |
| **Tablet / Large Mobile** | `640px – 1023px` | 2-column Bento grids (`md:grid-cols-2`); stacked Hero (3D visual centered above or below copy); compact vertical `timeline` |
| **Laptop / Desktop** | `1024px – 1279px` | Full 12-column split layouts (`lg:grid-cols-12`); `GooeyNav` visible in header; 3D pointer-tilt active |
| **Large Desktop** | `1280px+` | Container capped at `1152px` (`max-w-6xl`) for optimal `65ch` prose line length and balanced whitespace |

---

## 2. Section-by-Section Responsive Adaptations

### Header Navbar (`GooeyNav` + DaisyUI `navbar`)
- **`>= 1024px`:** Full horizontal `GooeyNav` + `Ctrl K` search trigger + `ATS Resume` CTA.
- **`< 1024px`:** Hide desktop `GooeyNav` links; display brand, compact search button, and a `44x44px` hamburger toggle opening a full-width slide-down menu.

### Hero Section (`#hero`)
- **Desktop (`>= 1024px`):** Left 6 cols (`TechText`, `RotatingText`, social dock, `Download CV`, `Enquiry`) + Right 6 cols (solid unshaped 3D blob + transparent PNG + 5 floating 3D icons).
- **Mobile (`< 1024px`):**
  - Stack Right 3D Visual (`max-w-xs mx-auto`) cleanly with constrained floating icon offsets (`inset-2` instead of negative outer offsets) so icons **never cause horizontal overflow**.
  - `TechText` scales fluidly via `clamp(2rem, 8vw, 3.75rem)`.
  - `Download CV` and `Enquiry` buttons expand to `w-full sm:w-auto`.

### About Section (`#about`)
- **Desktop:** Left 5 cols (`ProfileCard` 3D) + Right 7 cols (`tabs` + `mockup-code` / `Stack` / `timeline`).
- **Mobile:** Center `ProfileCard` (`max-w-sm mx-auto`); allow `Stack` deck height (`min-h-[260px]`) to fit comfortably without clipping; make DaisyUI `tabs` horizontally scrollable or compact.

### Projects Bento & SHA-256 Lab (`#projects`, `#simulator`)
- **Projects Bento:** Hero Project card (`12 cols`) stacks Copy above the `mockup-window` Visual Frame on `< 1024px`; 3 secondary cards reflow `1 col -> 2 col -> 3 col`.
- **SHA-256 Lab:** Stack Step 1/3 input/verification panel above Step 2 Ledger on `< 1024px`; enforce `break-all` on 64-character SHA-256 hex digests (`fileHash`, `prevHash`, `blockHash`).

### Skills `Dock` & Experience `timeline`
- **Skills `Dock`:** Switch from horizontal single-row magnification to `flex-wrap justify-center gap-2` on `< 640px` so all 8 tools remain reachable without horizontal scrolling.
- **Experience `timeline`:** Apply DaisyUI `timeline-compact` on `< 768px` so date/org sits cleanly above each card instead of squeezing content into narrow columns.

---

## 3. Touch & Pointer Rules

- **Disable Cursor Tilt on Touch Devices:** Gate `TiltedCard`, `ProfileCard` tilt, and Hero 3D mouse parallax behind `@media (hover: hover) and (pointer: fine)` so touch scrolling never jitters.
- **Tap Target Floor:** Every button, tab, link, and dock icon maintains at least `44x44px` clickable area on mobile.
- **Zero Horizontal Overflow Audit:** Verify `document.documentElement.scrollWidth <= window.innerWidth` at `375px` and `320px`.
