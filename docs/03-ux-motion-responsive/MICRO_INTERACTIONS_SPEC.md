# Micro-Interactions & Micro-Animations Specification

Detailed behavioral spec for tactile feedback, hover/focus cues, and small state transitions across **Thiliphaaran KGM**'s portfolio.

---

## 1. Interactive Control Feedback

| Element | Trigger | Micro-Interaction / Micro-Animation |
|---|---|---|
| **3D Extruded Buttons (`Download CV`, `Enquiry`, `Commit Hash`)** | Hover / Press | Hover lifts `-1px` with subtle glow; `:active` compresses `translateY(4px)` and collapses the bottom 3D lip shadow (`100ms ease-out`) |
| **Navbar `GooeyNav` Links** | Click / Section change | Gooey pill stretches and settles onto the active item; text shifts smoothly to `#06131F` |
| **Hero `TechText` Name** | Cursor hover | Individual characters reveal dashed blueprint vector outlines and technical measurement ticks around the pointer radius |
| **Hero 3D Floating Role Icons** | Hover / Focus | Icon scales `1.08`, pauses its idle float, and reveals a DaisyUI `tooltip` explaining the linked VAPT/API/Wireshark/SHA-256 responsibility |
| **Copy Email Button** | Click | Copies `smartthilip2004@gmail.com`, swaps icon `Copy -> Check` for `2000ms`, and triggers a bottom-right DaisyUI `toast` |

---

## 2. Section-Specific Micro-Animations

### About Section
- **`ProfileCard` Flip Trigger:** Clicking `"View Security ID Back ↻"` executes a `550ms` cubic-bezier `rotateY(180deg)` flip revealing certifications & CGPA.
- **Interactive Terminal (`mockup-code`):** Clicking a command pill (`$ whoami`, `$ focus --domains`) prints the command line and reveals the output with a crisp `120ms` fade-slide.
- **3D `Stack` Deck:** Dragging/clicking the top card springs it smoothly to the back of the deck (`stiffness: 260, damping: 24`).

### Projects & SHA-256 Lab
- **`TiltedCard` & `SpotlightCard`:** Cursor movement steers a radial highlight across card borders and tilts the surface gently (`±6deg`).
- **SHA-256 Live Digest:** Every keystroke or file drop recomputes the 64-character hex digest immediately via `crypto.subtle.digest` with zero page reload.
- **Verify / Tamper Alert:** `Verify Integrity` pulses the `alert-success` (`Verified`) or `alert-error` (`TAMPER ALERT`) border once (`180ms`) so state transitions are unmistakable.

### Skills & Experience
- **Skills `Dock`:** Moving the cursor across the 8 tool badges smoothly magnifies neighboring icons (`1.0x -> 1.35x -> 1.15x`) and updates the Live Skill Inspector Bar on click.
- **Experience Deliverable Tabs:** Switching between `Responsibilities` and `Tools & Deliverables` triggers a `150ms` cross-fade (`AnimatePresence mode="wait"`).

### Global Modals & Command Palette (`⌘K`)
- **Command Palette (`Ctrl+K` / `⌘K`):** Opens with `scale(0.97 -> 1)` + `opacity(0 -> 1)` in `140ms`; `ArrowUp` / `ArrowDown` moves the active pill highlight smoothly and scrolls items into view.
- **Dialogs (`Enquiry`, `ProjectModal`, `AtsResumeModal`):** Restore keyboard focus to the originating trigger button on `Esc` or backdrop click.
