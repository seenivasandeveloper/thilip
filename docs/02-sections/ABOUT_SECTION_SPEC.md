# About Section Blueprint — Multi-Library 3D Interactive Stage

Redesigned specification for **Thiliphaaran KGM**'s **About Section**, replacing static cards with **React Bits**, **Aceternity UI**, **Magic UI**, **shadcn/Radix UI**, and **DaisyUI** interactive 3D components.

---

## 1. Component & Library Stack

| Region | Library & Component | Interactive Role |
|---|---|---|
| **Background Texture** | **Magic UI** `InteractiveGridPattern` | Subtle pointer-reactive grid behind the About stage |
| **Left 3D Visual Card** | **React Bits** [`ProfileCard`](https://reactbits.dev/c/components/profile-card) *(or [`Lanyard`](https://reactbits.dev/c/components/lanyard) 3D Three.js badge)* | Holographic 3D tilt ID card with click-to-flip back face showing credentials |
| **Right Tab Switcher** | **shadcn/ui + Radix** `Tabs` + **DaisyUI** `tabs-boxed` | Accessible keyboard switcher across **Bio & Terminal**, **3D VAPT Stack**, **Encrypted Security Card**, and **Journey** |
| **Tab 1: Terminal** | **Magic UI** `Terminal` / **DaisyUI** `mockup-code` | Clickable interactive CLI (`$ whoami`, `$ focus --domains`, `$ experience`) |
| **Tab 2: 3D Deck** | **React Bits** [`Stack`](https://reactbits.dev/c/components/stack) | Draggable/flingable 3D VAPT workflow cards (*Recon → Exploitation → CVSS PoC → Patch Verification*) |
| **Tab 3: Cyber Card** | **Aceternity UI** `EvervaultCard` + **Magic UI** `BorderBeam` | Hover-revealed encrypted hex/cipher matrix spotlight highlighting AppSec & Cryptography mindset |
| **Tab 4: Journey** | **DaisyUI** `timeline` + **Magic UI** `NumberTicker` | Academic timeline (`8.0` CGPA, DSCE 2022–2026) & Core Strengths pills |

---

## 2. Visual Layout & 3D Depth Architecture

```text
+----------------------------------------------------------------------------------+
|  ABOUT SECTION (#about — Magic UI InteractiveGridPattern background)             |
|                                                                                  |
|  LEFT (5 cols — 3D Visual Card)          RIGHT (7 cols — BorderBeam Container)   |
|  +---------------------------------+     [Bio & CLI] [3D Stack] [Evervault] [Edu] |
|  | React Bits ProfileCard (3D)     |     +-------------------------------------+ |
|  |  * Avatar / Transparent Cutout  |     | Tab 1: Interactive Terminal CLI     | |
|  |  * Thiliphaaran KGM             |     | $ whoami                            | |
|  |  * AppSec & VAPT Engineer       |     | > B.E. CSE Cyber Security (8.0)     | |
|  |  [Flip Security ID ↻]           |     +-------------------------------------+ |
|  |  (Back: IBM/Oracle Certs + QR)  |     | Tab 2: Draggable React Bits Stack   | |
|  +---------------------------------+     | Tab 3: Aceternity EvervaultCard     | |
|                                          | Tab 4: DaisyUI Timeline + Strengths | |
|                                          +-------------------------------------+ |
+----------------------------------------------------------------------------------+
```

---

## 3. Interaction Details

- **180° Profile Flip:** Clicking `"Flip Security ID"` rotates `ProfileCard` `180deg` along the Y-axis (`transform-style: preserve-3d`, `backface-visibility: hidden`) to show verified IBM/Oracle certs and CGPA `8.0 / 10`.
- **Keyboard Parity:** Tabs use `@radix-ui/react-tabs` for `ArrowLeft` / `ArrowRight` keyboard switching; the draggable `Stack` deck includes `Previous` / `Next` buttons.
- **Reduced Motion:** Disables `InteractiveGridPattern` trails, 3D card tilt, and `Stack` spring fling animations when `prefers-reduced-motion: reduce` is enabled.
