# Projects Section Blueprint — Multi-Library 3D Asymmetric Bento Showcase

Upgraded specification for **Thiliphaaran KGM**'s **Projects & Live SHA-256 Lab**, integrating **Aceternity UI**, **Magic UI**, **Cult UI**, **React Bits**, **DaisyUI**, **shadcn/Radix UI**, and **`sonner`**.

---

## 1. Component & Library Stack

| Region | Library & Component | Visual & Interactive Role |
|---|---|---|
| **Section Heading** | **React Bits** [`BlurText`](https://reactbits.dev/c/text-animations/blur-text) | Scroll-triggered headline reveal (`Selected Security Work`) |
| **Hero Project Card (#1)** | **Aceternity UI** `3D Card Effect` (`CardContainer` / `CardBody` / `CardItem`) + **Magic UI** `BorderBeam` + **DaisyUI** `mockup-window` & `steps` | Multi-layer 3D pop-out card with animated border beam and embedded SHA-256 + Blockchain flow preview |
| **Secondary Tiles (#2–#4)** | **Cult UI** `DirectionAwareHover` + **React Bits** `SpotlightCard` + **DaisyUI** `mockup-browser` & `mockup-code` | Direction-aware hover overlays + pointer spotlight + sanitized Burp / API / Wireshark visual frames |
| **Project Detail Modal** | **shadcn/ui + Radix** `Dialog` & `Tabs` + **Aceternity** `3D Pin` preview badge | Accessible 3-tab modal (*Overview*, *Methodology*, *Remediation Controls*) |
| **Live SHA-256 Lab (`#simulator`)** | **Magic UI** `BorderBeam` & `ShimmerButton` + **DaisyUI** `file-input`, `textarea`, `alert` + **`sonner`** | Real Web Crypto API (`crypto.subtle.digest`) file/payload hasher, blockchain `prevHash` ledger & stacked `sonner` tamper alerts |

---

## 2. Asymmetric Bento Layout (`12-Column Grid`)

```text
+----------------------------------------------------------------------------------+
|  PROJECTS SECTION (#projects)                                                    |
|                                                                                  |
|  [HERO BENTO — 12 cols: Aceternity 3D Card + Magic UI BorderBeam]                |
|  Left (5 cols): File Integrity Checker Using SHA-256 and Blockchain              |
|                 [ShimmerButton: Launch Live Lab]  [Architecture Modal]           |
|  Right (7 cols): CardItem translateZ(60px) -> DaisyUI mockup-window              |
|                  Target File -> SHA-256 Digest -> Block #1 (prevHash) -> Verify  |
|                                                                                  |
|  [TILE 2 — 4 cols]            [TILE 3 — 4 cols]            [TILE 4 — 4 cols]     |
|  Cult DirectionAwareHover     SpotlightCard                SpotlightCard         |
|  + DaisyUI mockup-browser     + DaisyUI mockup-code        + Wireshark PCAP Frame|
|  Web App VAPT (OWASP 10)      API Security (Postman/Burp)  Network Analysis      |
+----------------------------------------------------------------------------------+
```

---

## 3. Project Catalog & Visual Mockups

1. **File Integrity Checker Using SHA-256 and Blockchain** (`CardContainer` + `BorderBeam`)
   - Embedded `mockup-window` showing a live sample SHA-256 pipeline (`File -> SHA-256 -> Block Anchor -> Tamper Check`) and `ShimmerButton` jumping to the Web Crypto `#simulator`.
2. **Web Application Vulnerability Assessment** (`DirectionAwareHover` + `mockup-browser`)
   - Sanitized Burp Suite HTTP intercept frame (`SQLi / XSS` PoC badge + `Parameterized Queries ✓` fix).
3. **API Security Testing Using Postman & Burp Suite** (`SpotlightCard` + `mockup-code`)
   - JSON & JWT audit frame (`GET /api/v1/users/102` -> `BOLA/IDOR Fixed: 403`).
4. **Network Traffic Analysis with Wireshark** (`SpotlightCard` + PCAP stream frame)
   - Dissection rows highlighting `TLSv1.3`, `DNS`, and flagged `ARP` anomaly triage.
