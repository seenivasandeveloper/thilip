# Color Theory & Palette Variations Specification

Graphic-design color system engineered for **Thiliphaaran KGM**'s portfolio using the **60-30-10 rule**, color-wheel harmony, and foreground-background contrast tailored to his portrait (jet-black blazer, crisp white collared shirt, warm skin tone, gold chain).

---

## 1. Why the Previous Palette Failed

- **Silhouette Loss:** Placing a jet-black blazer over `#090E17` near-black navy collapsed the portrait silhouette.
- **Tailwind Cliché:** Combining `#38BDF8` sky blue, `#818CF8` indigo, and `#2DD4BF` teal on `#090E17` lacked temperature contrast and produced visual noise.

---

## 2. Three Graphic-Designer Color Theory Variations

All three palettes are wired live into the portfolio via `data-palette` CSS variables so you can preview and compare them interactively.

### Variation A (Default): **Swiss Editorial — Stone, Carbon & Cobalt**
*Color Theory:* **Warm-Cool Achromatic Base + Split-Complementary Signal** (`60%` Warm Paper `#F6F4EF` · `30%` Carbon Ink `#151517` & Pure White `#FFFFFF` · `10%` Signal Cobalt `#1D4ED8` + Amber-Gold `#B45309`).
- **Why it works for your portrait:** Your black suit and dark hair create razor-sharp figure-ground separation against warm `#F6F4EF` and `#EAE5DC` solid organic shapes, reading like an editorial monograph.

| Token | Hex | Role (60-30-10) |
|---|---|---|
| `--c-bg` | `#F6F4EF` | 60% Warm stone canvas |
| `--c-surface` | `#FFFFFF` | Elevated cards & panels |
| `--c-surface-alt` | `#ECE8DF` | Wells, pills, secondary surfaces |
| `--c-border` | `#D8D2C7` | 1px architectural hairlines |
| `--c-ink` | `#151517` | 30% Deep carbon headlines & prose (`15.4:1`) |
| `--c-muted` | `#57534E` | Secondary descriptions & metadata (`6.8:1`) |
| `--c-accent` | `#1D4ED8` | 10% Signal Cobalt primary CTAs & active states |
| `--c-complement` | `#B45309` | Warm Amber-Gold secondary highlight (echoes gold chain) |

---

### Variation B: **Obsidian Noir — Charcoal, Alabaster & Burnished Gold**
*Color Theory:* **Warm Split-Complementary Dark** (`60%` Neutral Charcoal `#111113` · `30%` Graphite `#1A1B1F` & Warm Alabaster `#F3EFE6` · `10%` Burnished Gold `#D9A441` + Steel Blue `#60A5FA`).
- **Why it works for your portrait:** Uses a luminous Alabaster/Gold solid unshaped backdrop (`#E8DFCE` → `#D9A441`) directly behind your black blazer so your dark suit still pops cleanly even in dark mode.

| Token | Hex | Role (60-30-10) |
|---|---|---|
| `--c-bg` | `#111113` | 60% True neutral obsidian (no muddy blue tint) |
| `--c-surface` | `#191A1E` | Elevated cards & panels |
| `--c-surface-alt` | `#23252B` | Wells, pills, terminal backdrops |
| `--c-border` | `#2F323A` | Crisp graphite dividers |
| `--c-ink` | `#F5F2EB` | 30% Warm alabaster ink (`16.2:1`) |
| `--c-muted` | `#A1A1AA` | Cool-neutral secondary text (`6.9:1`) |
| `--c-accent` | `#D9A441` | 10% Burnished Gold primary CTAs & highlights |
| `--c-complement` | `#60A5FA` | Split-complementary Steel Blue secondary accents |

---

### Variation C: **Petrol & Copper — True 180° Complementary**
*Color Theory:* **Direct Complementary Harmony** (`60%` Deep Petrol Teal `#0D191E` · `30%` Slate Petrol `#14252C` & Ice Mist `#E6EFF2` · `10%` Warm Copper Terracotta `#E07A5F` + Sand `#F2CC8F`).
- **Why it works:** Cool blue-green petrol (`~195°` hue) sits directly opposite warm copper-terracotta (`~15°` hue) on the color wheel, delivering crisp executive tension without neon clichés.

| Token | Hex | Role (60-30-10) |
|---|---|---|
| `--c-bg` | `#0D191E` | 60% Deep petrol canvas |
| `--c-surface` | `#13232A` | Elevated petrol cards |
| `--c-surface-alt` | `#1B3039` | Wells, pills, dock shelf |
| `--c-border` | `#284450` | Petrol hairline borders |
| `--c-ink` | `#EDF4F6` | 30% Ice mist ink (`15.6:1`) |
| `--c-muted` | `#96B0BA` | Muted slate-teal prose (`6.7:1`) |
| `--c-accent` | `#E07A5F` | 10% Warm Copper primary CTAs & focal highlights |
| `--c-complement` | `#F2CC8F` | Warm Sand secondary highlight |

---

## 3. Semantic Security Status Tokens (Consistent Across All Palettes)

- **Verified / Safe:** `#15803D` (Light) / `#34D399` (Dark)
- **Warning / ARP Anomaly:** `#B45309` (Light) / `#F59E0B` (Dark)
- **Tamper Alert / Critical:** `#B91C1C` (Light) / `#F87171` (Dark)
