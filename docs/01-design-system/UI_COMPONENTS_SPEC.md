# Master Multi-Library UI Components Inventory

Expanded component architecture for **Thiliphaaran KGM**'s 3D Cybersecurity & Application Security portfolio, combining **10+ specialized React UI, 3D WebGL, and motion libraries** so every section has best-in-class interactivity and visual depth.

---

## 1. Core Library Stack & Package Installation

| Ecosystem / Package | Category | Key Role in Portfolio |
|---|---|---|
| **React Bits** (`reactbits.dev`) + **Pro** | Animated React & 3D Blocks | `GooeyNav`, `TechText`, `RotatingText`, `CircuitFlash`, `ProfileCard`, `Lanyard`, `Stack`, `Dock`, `MagicBento`, `LogoLoop`, `BlurText` |
| **Aceternity UI** (`ui.aceternity.com`) | 3D Perspective & Cyber FX | `EvervaultCard` (encrypted matrix hover), `TracingBeam` (scroll beam), `3D Card Effect`, `3D Pin` |
| **Magic UI** (`magicui.design`) | Micro-Interactions & Beams | `OrbitingCircles`, `BorderBeam`, `ShimmerButton`, `NumberTicker`, `InteractiveGridPattern` |
| **DaisyUI** (`daisyui.com`) | Rapid Structural Primitives | `navbar`, `hero`, `mockup-window`, `mockup-browser`, `mockup-code`, `timeline`, `stat`, `file-input`, `alert`, `modal` |
| **shadcn/ui + Radix UI** (`ui.shadcn.com`) | Accessible Headless Primitives | `Dialog`, `Tabs`, `Tooltip`, `Select`, `Badge`, keyboard focus traps & ARIA compliance |
| **Origin UI** (`originui.com`) | Form & Control Micro-Patterns | Copy-to-clipboard inputs, segmented controls, refined validation states |
| **Cult UI** (`cult-ui.com`) | Tactile Cards & Media | `DirectionAwareHover`, `TextureCard` |
| **Cobe** (`cobe`) + **Three.js / R3F** | WebGL 3D Graphics | `cobe` (~6 KB 3D WebGL Globe pinned to Coimbatore, India) + Three.js / React Three Fiber for `Lanyard` physics |
| **`cmdk`** | Command Palette | Raycast/Linear-style `⌘K` / `Ctrl+K` fuzzy search menu |
| **`sonner`** | Stacked Notifications | Smooth swipeable toasts for email copy, SHA-256 block commit, and tamper alerts |
| **`lucide-react` + `@tabler/icons-react`** | Vector Iconography | Security, networking, terminal, and toolbelt icons |
| **`framer-motion` + `gsap`** | Motion Engines | Spring physics, scroll timelines, and smooth 3D transforms |

### Install Command
```bash
npm install daisyui@latest framer-motion gsap lucide-react @tabler/icons-react cmdk sonner cobe clsx tailwind-merge @radix-ui/react-dialog @radix-ui/react-tabs @radix-ui/react-tooltip
```
*(Add `three @react-three/fiber @react-three/drei` if enabling React Bits `Lanyard` 3D physics badge.)*

---

## 2. Section-by-Section Component Mapping

| Section | Libraries Used | Specific Components |
|---|---|---|
| **Global Shell** | `cmdk`, `sonner`, `shadcn/Radix` | `CommandPalette` (`⌘K`), `Toaster` (`sonner`), accessible `Dialog` & `TooltipProvider` |
| **Header Navbar** | `React Bits`, `DaisyUI`, `Origin UI` | `GooeyNav` inside frosted 3D `DaisyUI navbar` + `⌘K` search pill |
| **Hero Section** | `React Bits Pro`, `React Bits`, `Magic UI`, `DaisyUI`, `Origin UI` | `CircuitFlash` bg, `TechText` name, `RotatingText` roles, `ShimmerButton` CTAs, `OrbitingCircles` + transparent hero cutout over 3D unshaped solid blob |
| **About Section** | `React Bits`, `Aceternity UI`, `Magic UI`, `DaisyUI`, `shadcn/Radix` | Left: `ProfileCard` (3D flip) or `Lanyard` · Right: `Radix Tabs` + `DaisyUI mockup-code` terminal + `React Bits Stack` + `Aceternity EvervaultCard` + `Magic UI BorderBeam` |
| **Projects Showcase** | `Aceternity UI`, `Magic UI`, `Cult UI`, `DaisyUI`, `React Bits` | `BlurText` heading, `Aceternity 3D Card` (`CardContainer`/`CardItem`) Hero tile with `BorderBeam` & `DaisyUI mockup-window`, `Cult UI DirectionAwareHover` + `DaisyUI mockup-browser` / `mockup-code` secondary tiles, `3D Pin` preview |
| **SHA-256 + Blockchain Lab** | `Magic UI`, `DaisyUI`, `sonner`, `Web Crypto API` | `BorderBeam` container, `DaisyUI file-input` + `textarea` + `alert-success`/`alert-error`, `ShimmerButton` commit action, `sonner` alerts |
| **Experience & Certs** | `Aceternity UI`, `Magic UI`, `Cult UI`, `DaisyUI`, `React Bits` | `Aceternity TracingBeam` along `DaisyUI timeline`, `Cult UI TextureCard` experience panels, `Aceternity EvervaultCard` / `TiltedCard` IBM & Oracle cert deck, `Magic UI NumberTicker` (`8.0` CGPA) |
| **Technical Arsenal (Skills)** | `React Bits`, `Magic UI`, `Origin UI`, `Tabler/Lucide` | `MagicBento`, `Dock`, `LogoLoop`, `OrbitingCircles` protocol ring, `Origin UI` segmented category filter |
| **Contact & Footer** | `cobe`, `Magic UI`, `Origin UI`, `DaisyUI`, `React Bits` | Interactive `cobe` 3D WebGL Globe (Coimbatore pin), `Origin UI` inquiry form + copy button, `ShimmerButton`, `DaisyUI footer` + `Dock` |
