# Landing Page Hero Section Blueprint — Multi-Library 3D Stack

Implementation specification for **Thiliphaaran KGM**'s 3D Landing Page Hero Section combining **React Bits**, **React Bits Pro**, **Magic UI**, **Aceternity UI**, **DaisyUI**, **Origin UI**, and **`sonner`**.

---

## 1. Component & Library Stack

| Region | Library & Component | Role |
|---|---|---|
| **Background** | **React Bits Pro** [`CircuitFlash`](https://pro.reactbits.dev/docs/components/circuit-flash) | Dot-matrix circuit grid with tracking boxes, energy rays & coordinate readouts *(with `<CanvasCircuitFallback />` option)* |
| **Header Nav** | **React Bits** [`GooeyNav`](https://reactbits.dev/c/components/gooey-nav) + **DaisyUI** `navbar` | Morphing active pill inside a 3D frosted glass header + `cmdk` `⌘K` search button |
| **Left: Name** | **React Bits** [`TechText`](https://reactbits.dev/c/text-animations/tech-text) | Interactive `THILIPHAARAN KGM` blueprint outline wordmark |
| **Left: Roles** | **React Bits** [`RotatingText`](https://reactbits.dev/c/text-animations/rotating-text) + **DaisyUI** `badge` | 3D flipping roles (`Application Security Engineer`, `VAPT & OWASP Top 10`, `REST API Security`, `Packet Analyst`) |
| **Left: Actions** | **Magic UI** `ShimmerButton` + **DaisyUI** `btn` / `modal` + **Origin UI** copy control + **`sonner`** | 3D extruded `Download CV` (`ShimmerButton`), `Enquiry` (`DaisyUI modal`), and 3D `join` social links (`GitHub`, `LinkedIn`, `Email`) |
| **Right: 3D Stage** | **Magic UI** `OrbitingCircles` + **Aceternity** `3D Card` depth + **DaisyUI** `tooltip` | Solid unshaped 3D blob (`translateZ(20px)`) + transparent hero portrait PNG (`translateZ(50px)`) + orbiting/floating 3D responsibility icons (`translateZ(80px)`) |

---

## 2. Visual Layout & 3D Depth Architecture

```text
+----------------------------------------------------------------------------------+
|  [CircuitFlash Background Canvas — Z: -10]                                       |
|                                                                                  |
|  DAISYUI NAVBAR + REACT BITS GOOEY NAV + [⌘K Search (cmdk)]                      |
|----------------------------------------------------------------------------------|
|  DAISYUI HERO (12-Column Split, perspective: 1200px)                             |
|                                                                                  |
|  LEFT (6 cols)                           RIGHT (6 cols — preserve-3d stage)      |
|  [badge: OPEN TO VAPT & APPSEC]                                                  |
|                                            (Magic UI OrbitingCircles ring)       |
|  THILIPHAARAN KGM  <-- TechText             +---------------------------+        |
|                                            /  [Transparent Portrait]     \       |
|  [RotatingText]:                          |    overlapping solid 3D       |      |
|   "Application Security Engineer"         |    unshaped blob container    |      |
|                                            \_____________________________/       |
|  VAPT · OWASP Top 10 · REST API · SHA-256   + 5 Floating 3D Role Icon Chips      |
|                                              (Burp/OWASP, API, Wireshark,        |
|  [GitHub] [LinkedIn] [Email] (3D join)        SHA-256 Blockchain, CVSS v3.1)     |
|  [ ShimmerButton: Download CV ] [ 3D btn: Enquiry -> DaisyUI Modal ]             |
+----------------------------------------------------------------------------------+
```

---

## 3. Left & Right 3D Element Details

### Left Column Controls
- **Social Links (`Origin UI` + `DaisyUI join` + `tooltip`):** 3D beveled icon buttons (`@tabler/icons-react` / `lucide-react`) with tooltips and a 1-click email copy button firing a `sonner` toast (`toast.success("Copied smartthilip2004@gmail.com")`).
- **`Download CV` (`Magic UI ShimmerButton`):** Sweeping shimmer highlight + 3D bottom lip (`shadow-[0_5px_0_#0284c7] active:translate-y-1`).
- **`Enquiry` (`DaisyUI btn-outline` + `modal`):** Opens `<dialog className="modal">` with Inquiry Category selector (`Full-Time VAPT / AppSec Opportunity`, `Cybersecurity Internship`, `Project Collaboration`, `General Networking`).

### Right Column 3D Layered Stage
1. **Solid Unshaped Blob (`translateZ(20px)`):** Asymmetric organic shape (`border-radius: 62% 38% 46% 54% / 60% 44% 56% 40%`) with `linear-gradient(135deg, #38bdf8, #6366f1)` and `drop-shadow`.
2. **Transparent Hero Portrait (`translateZ(50px)`):** `public/images/thiliphaaran-hero.webp` overlapping above the solid blob's top edge.
3. **Floating + Orbiting 3D Responsibility Icons (`translateZ(80px)`):**
   - Outer orbit (`Magic UI OrbitingCircles`) + 5 floating 3D `DaisyUI badge` + `tooltip` chips:
     - `ShieldAlert` (**OWASP Top 10 / VAPT**)
     - `KeyRound` (**REST API Security & BOLA/JWT**)
     - `Activity` (**Wireshark Packet & ARP Analysis**)
     - `Link2` (**SHA-256 & Blockchain Integrity**)
     - `FileCheck2` (**CVSS v3.1 & Patch Retesting**)
