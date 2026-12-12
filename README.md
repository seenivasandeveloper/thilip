<div align="center">

<img src="./assets/readme/hero-banner.svg" alt="Thiliphaaran KGM — Cybersecurity & Application Security Engineer" width="100%" />

<br /><br />

[![React](https://img.shields.io/badge/React-19.0-0B57D0?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-FF6D3F?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0B57D0?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-5.0-FF6D3F?style=for-the-badge&logo=daisyui&logoColor=white)](https://daisyui.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0B57D0?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Web Crypto](https://img.shields.io/badge/Web_Crypto-SHA--256-FF6D3F?style=for-the-badge&logo=letsencrypt&logoColor=white)](#-interactive-sha-256--blockchain-lab)

<p>
  <a href="#-three-colour-60-30-10-ui-system">Colour System</a> &nbsp;·&nbsp;
  <a href="#-interactive-animations--component-stack">Animations &amp; Stack</a> &nbsp;·&nbsp;
  <a href="#-featured-security-projects">Security Projects</a> &nbsp;·&nbsp;
  <a href="#-interactive-sha-256--blockchain-lab">SHA-256 Lab</a> &nbsp;·&nbsp;
  <a href="#-technical-arsenal">Toolbelt</a> &nbsp;·&nbsp;
  <a href="#-quick-start">Quick Start</a>
</p>

</div>

---

## 🎨 Three-Colour (60-30-10) UI System

Designed with a disciplined **60-30-10** colour hierarchy (`tricolor3` DaisyUI theme in `src/index.css`) and full `prefers-reduced-motion` accessibility support:

<img src="./assets/readme/color-theory-bar.svg" alt="60-30-10 Three-Colour System" width="100%" />

| Ratio | Role | Tokens | Application |
| :--- | :--- | :--- | :--- |
| **60%** | **Dominant Neutral Canvas** | `#FFFFFF` · `#F6F8FC` | Page canvas, clean card surfaces, high-contrast reading zones |
| **30%** | **Primary Cobalt Brand** | `#0B57D0` · `#D3E3FD` | Primary CTAs, `GooeyNav` active pill, section badges, `OrbitingCircles` |
| **10%** | **Complementary Coral Accent** | `#FF6D3F` · `#FFF0EB` | Live status indicators, tamper alerts, hover accents, active tool dots |

---

## ✨ Interactive Animations & Component Stack

<details open>
<summary><strong>Click to toggle UI/UX &amp; Animation Breakdown</strong></summary>

<br />

| Region | Components &amp; Libraries | Interactive Motion |
| :--- | :--- | :--- |
| **Global Motion** | `MotionConfig` + `ScrollProgressBar` | Spring top scroll progress bar &amp; automatic `reducedMotion="user"` compliance |
| **Header Navbar** | **React Bits** `GooeyNav` + **DaisyUI** `navbar` + `cmdk` | SVG-filtered gooey morphing active pill synced to scroll-spy + `⌘K` Quick Jump |
| **Hero Background** | **React Bits Pro** `CircuitFlash` | 60fps pointer-reactive dot matrix with cobalt &amp; coral circuit energy rays |
| **Hero Left** | `TechText` · `RotatingText` · `ShimmerButton` · `CopyButton` | Blueprint hover trace on name, 3D role flipping, extruded shimmer CTA, `sonner` toasts |
| **Hero 3D Stage** | `OrbitingCircles` + `preserve-3d` Blob + Portrait + 5 Role Chips | Pointer-parallax tilt (`±6deg`), orbiting icons, and idle 3D floating tooltips |
| **Sections &amp; Modals** | `RevealInOut` · `HoverCard` · Radix `Dialog` &amp; `Tabs` | Viewport in-and-out transitions (`once: false`) and spring card lifts |

</details>

---

## 🛡️ Featured Security Projects

<details open>
<summary><strong>Click to inspect all 4 VAPT &amp; AppSec Projects</strong></summary>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1. Web App VAPT &amp; OWASP Top 10</h3>
      <p>Manual &amp; automated vulnerability assessments identifying SQLi, XSS, Broken Authentication, and Misconfigurations using <strong>Burp Suite</strong> &amp; <strong>OWASP ZAP</strong>, paired with CVSS v3.1 remediation reports.</p>
    </td>
    <td width="50%" valign="top">
      <h3>2. REST API Security Testing</h3>
      <p>Audited REST endpoints for BOLA/IDOR, JWT token flaws, mass assignment, and rate-limit bypasses using <strong>Postman</strong> collections and <strong>Burp Intruder</strong>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. Network Traffic &amp; Packet Analysis</h3>
      <p>Captured and dissected live PCAP streams across TCP, UDP, ARP, and DNS flows in <strong>Wireshark</strong> alongside <strong>Nmap NSE</strong> host/service enumeration.</p>
    </td>
    <td width="50%" valign="top">
      <h3>4. SHA-256 + Blockchain Integrity</h3>
      <p>Tamper-evident file and configuration verification anchoring Web Crypto <strong>SHA-256</strong> digests onto an immutable hash-linked block ledger.</p>
    </td>
  </tr>
</table>

</details>

---

## 🔐 Interactive SHA-256 + Blockchain Lab

Built directly into the portfolio (`src/components/sections/Sha256Lab.jsx`) using the browser-native **Web Crypto API (`crypto.subtle.digest`)** — no backend required:

<img src="./assets/readme/sha256-pipeline.svg" alt="SHA-256 + Blockchain Integrity Pipeline" width="100%" />

<details>
<summary><strong>How the Interactive Lab Works</strong></summary>

1. **Hash Input:** Edit the live configuration payload or drop any local file to compute its 64-character SHA-256 hex digest instantly.
2. **Commit Block:** Click **Commit Hash** to anchor `fileHash` + `prevHash` into the simulated blockchain ledger (`AnimatePresence` block cards).
3. **Simulate Tamper:** Click **Simulate Tamper** to flip a single character and trigger an instant **TAMPER ALERT** comparing expected vs. observed digests.

</details>

---

## 🧰 Technical Arsenal

<img src="./assets/readme/toolbelt-orbit.svg" alt="Colourful Security Toolbelt" width="100%" />

- **Security Domains:** VAPT, OWASP Top 10, REST API Security (BOLA / JWT), CVSS v3.1 Reporting, Patch Retesting
- **Testing Tools:** Burp Suite, OWASP ZAP, Nessus, Nmap (NSE), Wireshark, Metasploit, Postman, Kali Linux
- **Systems & Crypto:** Python, SHA-256 &amp; Hash-Linked Ledgers, TCP/IP, TLS/SSL, DNS/ARP

---

## 🎓 Internships, Certifications & Education

<details>
<summary><strong>View Verified Credentials</strong></summary>

- **Internships:** Security Internships at **CodeSpade** and **Novitech** (VAPT, Nessus endpoint scanning &amp; compliance reporting)
- **Certifications:** **3+ IBM &amp; Oracle** Cybersecurity &amp; Cloud Security Credentials
- **Education:** B.E. CSE (Cyber Security), 2022–2026 — **8.0 / 10 CGPA** · Coimbatore, Tamil Nadu, India

</details>

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production bundle
npm run preview
```

<details>
<summary><strong>Project Directory Structure</strong></summary>

```text
DSCE/
├── assets/readme/             # Colourful animated SVGs for README
├── docs/                      # Design, section, animation & SEO specs
├── public/images/             # Transparent portrait cutouts
└── src/
    ├── components/
    │   ├── graphics/          # Animated 3-colour SVGs (StudioGraphics.jsx)
    │   ├── magicui/           # ShimmerButton, OrbitingCircles, NumberTicker
    │   ├── modals/            # ProjectModal, AtsResumeModal
    │   ├── originui/          # CopyButton, SegmentedControl
    │   ├── reactbits/         # CircuitFlash, GooeyNav, TechText, RotatingText
    │   ├── sections/          # Hero, Navbar, About, Projects, Sha256Lab, Skills, Experience, Contact
    │   └── ui/                # MotionPrimitives, CobeGlobe, CommandPalette
    ├── data/portfolioData.js  # Resume & project data
    └── index.css              # DaisyUI 5 tricolor3 theme & SVG keyframes
```

</details>

---

<div align="center">
  <strong>Thiliphaaran KGM</strong> · Coimbatore, India · <a href="mailto:smartthilip2004@gmail.com">smartthilip2004@gmail.com</a>
</div>
