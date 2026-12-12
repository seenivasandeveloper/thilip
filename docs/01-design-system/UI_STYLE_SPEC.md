# UI Style Specification — Typography, 3D Surfaces & Layout Rhythm

Design system rules governing typography, spacing, border radii, glassmorphism, and 3D depth across all sections of **Thiliphaaran KGM**'s portfolio.

---

## 1. Typography System

| Role | Font Family | Size / Line-Height | Weight & Tracking |
|---|---|---|---|
| **Display / Hero Name (`TechText`)** | `Plus Jakarta Sans` | `clamp(2.25rem, 5vw, 3.75rem)` / `1.05` | `700`, `-0.03em` |
| **Section Headings (`BlurText`)** | `Plus Jakarta Sans` | `clamp(1.75rem, 3vw, 2.35rem)` / `1.15` | `700`, `-0.025em` |
| **Card / Component Titles** | `Plus Jakarta Sans` | `1.125rem – 1.25rem` / `1.3` | `600`–`700`, `-0.015em` |
| **Body Copy** | `Plus Jakarta Sans` | `0.95rem – 1.05rem` / `1.65` | `400`, max width `65ch` |
| **Technical / Hashes / CLI** | `IBM Plex Mono` | `0.75rem – 0.875rem` / `1.5` | `400`–`500` |

---

## 2. Spacing & Container Rhythm

- **Max Content Width:** `1152px` (`max-w-6xl`) with `20px` (`px-5`) horizontal gutter on mobile and `32px` on desktop.
- **Section Vertical Rhythm:** `py-20` (`80px`) on mobile, `sm:py-24` (`96px`) on desktop.
- **Grid Gutters:** `gap-5` (`20px`) between Bento cards; `gap-10` (`40px`) between split columns.

---

## 3. Border Radii Hierarchy

Avoid uniform radii everywhere; scale radius by container importance:
- **Primary Bento / 3D Cards (`TiltedCard`, `SpotlightCard`):** `rounded-2xl` (`16px`) or `rounded-3xl` (`24px`).
- **Embedded Mockup Frames (`mockup-window`, `mockup-browser`, `mockup-code`):** `rounded-xl` (`12px`).
- **Action Buttons & Form Inputs (`btn`, `input`, `select`):** `rounded-lg` (`8px`).
- **Status Pills, Tags & Dock Chips (`badge`):** `rounded-full` (`999px`) or `rounded-md` (`6px`).

---

## 4. 3D Surface & Glassmorphism Rules

1. **Perspective Stage:** Wrap 3D sections in `perspective: 1200px` and `transform-style: preserve-3d`.
2. **Frosted Glass Chrome (Navbar & Tool Dock):**
   - `bg-base-100/75 backdrop-blur-xl border border-white/10 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)]`
3. **3D Tactile Extruded Buttons (`btn-primary`, `btn-outline`):**
   - Resting bottom lip: `shadow-[0_5px_0_#0284c7]` (primary) or `shadow-[0_4px_0_rgba(56,189,248,0.35)]` (outline).
   - Active press: `active:translate-y-1 active:shadow-none transition-all duration-100`.
4. **3D Unshaped Solid Hero Blob:**
   - Asymmetric organic shape (`border-radius: 62% 38% 46% 54% / 60% 44% 56% 40%`) with subtle inner highlight (`inset 0 1px 0 rgba(255,255,255,0.25)`) and ground shadow (`drop-shadow-[0_28px_40px_rgba(0,0,0,0.5)]`).
5. **Contrast Safeguard:** Keep text surfaces solid or high-opacity (`>= 75%`) over animated `CircuitFlash` backgrounds so readability is never compromised.
