# Portfolio Architecture & Design Documentation Index

Organized specification suite for **Thiliphaaran KGM**'s 3D Cybersecurity & Application Security Engineer portfolio.

## 1. Design System & Component Inventory
- [COLOR_PALETTE_SPEC.md](./01-design-system/COLOR_PALETTE_SPEC.md) — Surface tokens, WCAG contrast ratios, semantic security status colors, and DaisyUI + shadcn CSS bridge.
- [UI_STYLE_SPEC.md](./01-design-system/UI_STYLE_SPEC.md) — Typography scale (`Plus Jakarta Sans` + `IBM Plex Mono`), spacing rhythm, border radii, glassmorphism, and 3D depth rules.
- [UI_COMPONENTS_SPEC.md](./01-design-system/UI_COMPONENTS_SPEC.md) — Master inventory across React Bits, Aceternity UI, Magic UI, DaisyUI, shadcn/Radix, Cult UI, Origin UI, `cobe`, `cmdk`, and `sonner`.

## 2. Page Section Blueprints
- [HERO_LANDING_PAGE_SPEC.md](./02-sections/HERO_LANDING_PAGE_SPEC.md) — `CircuitFlash` background, `GooeyNav` header, `TechText` name, `RotatingText` roles, `ShimmerButton` CTAs, `OrbitingCircles` + 3D unshaped blob & transparent hero portrait.
- [ABOUT_SECTION_SPEC.md](./02-sections/ABOUT_SECTION_SPEC.md) — `ProfileCard` / `Lanyard` 3D flip card + tabbed interactive CLI, draggable `Stack`, `EvervaultCard`, and academic timeline.
- [PROJECTS_SECTION_SPEC.md](./02-sections/PROJECTS_SECTION_SPEC.md) — Visual-first 3D Asymmetric Bento grid (`Aceternity 3D Card`, `BorderBeam`, `DirectionAwareHover`, `DaisyUI mockup-*`) + Web Crypto SHA-256 Lab.
- [SKILLS_SECTION_SPEC.md](./02-sections/SKILLS_SECTION_SPEC.md) — `Origin UI` segmented filter, `MagicBento`, `OrbitingCircles`, 3D `Dock`, `LogoLoop`, and Core Strengths.
- [EXPERIENCE_CERTIFICATIONS_SPEC.md](./02-sections/EXPERIENCE_CERTIFICATIONS_SPEC.md) — `TracingBeam` timeline (CodeSpade & Novitech), `TextureCard`, 3D certification deck (IBM & Oracle), and `NumberTicker` education strip.
- [CONTACT_FOOTER_SPEC.md](./02-sections/CONTACT_FOOTER_SPEC.md) — `cobe` 3D WebGL Globe (Coimbatore), `Origin UI` inquiry form, `sonner` toasts, ATS Resume modal, and `Dock` footer.

## 3. UX, Motion & Responsiveness
- [ANIMATIONS_SPEC.md](./03-ux-motion-responsive/ANIMATIONS_SPEC.md) — Scroll reveals, 3D tilt physics, GPU-composited rules, and `prefers-reduced-motion` fallbacks.
- [MICRO_INTERACTIONS_SPEC.md](./03-ux-motion-responsive/MICRO_INTERACTIONS_SPEC.md) — Button press depth, clipboard feedback, card flips, live SHA-256 updates, and `⌘K` navigation.
- [RESPONSIVE_DESIGN_SPEC.md](./03-ux-motion-responsive/RESPONSIVE_DESIGN_SPEC.md) — `320px` to `1280px+` breakpoints, touch tilt disablement, and mobile wrapping rules.

## 4. SEO & Speed Optimization
- [ON_PAGE_SEO_SPEC.md](./04-seo-performance/ON_PAGE_SEO_SPEC.md) — Meta tags, Open Graph/Twitter cards, heading hierarchy, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.
- [PAGESPEED_PERFORMANCE_SPEC.md](./04-seo-performance/PAGESPEED_PERFORMANCE_SPEC.md) — Core Web Vitals (`LCP`, `INP`, `CLS`), `React.lazy()` code-splitting, asset sizing, and cache headers.

> **Ready to build & verify?** Follow the root playbook in [IMPLEMENTATION_BUILD_AND_TEST.md](../IMPLEMENTATION_BUILD_AND_TEST.md).
