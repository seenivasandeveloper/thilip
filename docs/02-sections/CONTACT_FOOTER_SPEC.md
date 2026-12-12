# Contact & Footer Blueprint — 3D WebGL Globe + Origin UI + Shimmer CTAs

Upgraded specification for **Thiliphaaran KGM**'s **Contact & ATS Resume** section and **Footer**, combining **`cobe`** (WebGL 3D Globe), **Magic UI**, **Origin UI**, **React Bits**, **DaisyUI**, **`cmdk`**, and **`sonner`**.

---

## 1. Component & Library Stack

| Region | Library & Component | Visual & Interactive Role |
|---|---|---|
| **3D Location Globe** | **`cobe`** (~6 KB WebGL Globe) | Interactive draggable 3D dotted globe pinned to **Coimbatore, Tamil Nadu, India** (`11.0168° N, 76.9558° E`) |
| **Direct Channels & Copy** | **React Bits** `SpotlightCard` + **Origin UI** Copy Button + **`sonner`** | Copy-to-clipboard email/phone triggers with stacked `sonner` toast notifications |
| **Inquiry Form** | **Origin UI** Inputs/Select + **Magic UI** `BorderBeam` & `ShimmerButton` | Clean accessible form with Inquiry Category selector (`Full-Time VAPT / AppSec`, `Internship`, `Blockchain/Security Collab`, `Networking`) |
| **ATS Resume Sheet** | **shadcn/ui** `Dialog` / **DaisyUI** `modal` | Opens printable black-on-white `@media print` ATS Resume sheet |
| **Footer & Dock** | **DaisyUI** `footer` + **React Bits** `Dock` + **`cmdk`** trigger | Compact bottom bar with magnifying social dock (`GitHub`, `LinkedIn`, `Email`) and `⌘K` Command Menu shortcut |

---

## 2. Visual Layout (`12-Column Split`)

```text
+----------------------------------------------------------------------------------+
|  CONTACT & ATS RESUME (#contact)                                                 |
|                                                                                  |
|  LEFT (5 cols — SpotlightCard + Cobe Globe)   RIGHT (7 cols — BorderBeam Form)   |
|  +---------------------------------------+    +--------------------------------+ |
|  | [Interactive 3D Cobe WebGL Globe]     |    | Send an Inquiry                | |
|  |  Pin: Coimbatore, Tamil Nadu, India   |    | [Origin UI Select: Category v] | |
|  |                                       |    | [Input: Name                 ] | |
|  |  Email: smartthilip2004@gmail.com [⧉] |    | [Input: Email                ] | |
|  |  Phone: +91 9600211531                |    | [Textarea: Message           ] | |
|  |  Target Roles: VAPT / AppSec / Intern |    | [ShimmerButton: Compose Email] | |
|  |  [ ShimmerButton: View ATS Resume ]   |    +--------------------------------+ |
|  +---------------------------------------+                                       |
|----------------------------------------------------------------------------------|
|  DAISYUI FOOTER + REACT BITS DOCK ([GitHub] [LinkedIn] [Email] [⌘K] [Top ^])     |
+----------------------------------------------------------------------------------+
```
