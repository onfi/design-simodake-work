# Color Palette Catalog & OKLCH Seed-Hue Lottery

Avoid cliché default palettes by combining **Mode A (48-Palette Family Catalog)** and **Mode B (Procedural OKLCH Seed-Hue Lottery)** during Phase 2 rough competition and Phase 3 style definition.

---

## 1. Two Complementary Palette Divergence Modes

- **Mode A — Family-Grouped Catalog (Curated / Drawn)**: Pick intentionally or draw mechanically (`shuf` / PowerShell `Get-Random` / Python / Node) from the 8 families × 6 palettes below, excluding previously shown palettes.
- **Mode B — Curated Catalog & Constrained Color Lottery (`scripts/color-lottery.mjs`)**: Mechanically draw from the embedded 214-palette curated JSON catalog (`node scripts/color-lottery.mjs`), optionally constrained by main color (`--main "<color>"`), sub color (`--sub "<color>"`), or both (`--main ... --sub ...`)—which filters to the nearest harmonious palettes in OKLCH space, draws one, and substitutes the specified color(s) while reporting APCA $|L^c|$ checks.
- **Flexible Phase 2 Mixing**: Mix Mode A and Mode B across proposals (for example, 1–2 proposals from Mode A Catalog + 2 proposals from Mode B OKLCH Seed-Hue Lottery) so every candidate feels distinct.
- **Single-Style Divergence & `shown_palettes` Guard**: Even when generating multiple concepts within a **single** requested style (e.g., multiple Avant-Garde or Swiss variations) where the style has a traditional signature palette, **never repeat the same palette across iterations**. Record every used palette in `shown_palettes`, exclude them before drawing, and run the Mode A / Mode B host-runtime lottery for every new variant unless the user explicitly locks a palette.

```text
function draw_oklch_seed_palette(polarity):
  h0 = host_runtime_random_int(0, 359)
  harmony = host_runtime_choice(["complementary", "split_complementary", "triadic", "analogous"])
  L_bg = 0.97 if polarity == "light" else 0.13
  L_ink = 0.16 if polarity == "light" else 0.94
  return synthesize_6_role_oklch(h0, harmony, L_bg, L_ink, apca_floor = 75)
```

---

## 2. 48-Palette Catalog (8 Balanced Families × 6 Palettes)

| Family | Palette Name | Polarity | Surface OKLCH | Ink OKLCH | Accent OKLCH | Secondary OKLCH | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Warm Paper & Editorial** | Uncoated Cream & Sumi | Light | `oklch(0.97 0.01 80)` | `oklch(0.18 0.01 60)` | `oklch(0.56 0.18 32)` | `oklch(0.45 0.12 245)` | Editorial, craft, studios |
| **Warm Paper & Editorial** | Archival Vellum & Espresso | Light | `oklch(0.95 0.015 75)` | `oklch(0.22 0.03 50)` | `oklch(0.52 0.14 45)` | `oklch(0.48 0.08 150)` | Museums, catalogs, monographs |
| **Warm Paper & Editorial** | Newsprint & Vermilion | Light | `oklch(0.94 0.01 90)` | `oklch(0.15 0.005 0)` | `oklch(0.57 0.21 28)` | `oklch(0.38 0.04 250)` | Broadsheets, journalism |
| **Warm Paper & Editorial** | Ivory Linen & Olive | Light | `oklch(0.96 0.012 95)` | `oklch(0.21 0.02 110)` | `oklch(0.48 0.11 130)` | `oklch(0.60 0.13 65)` | Artisan shops, hospitality |
| **Warm Paper & Editorial** | Parchment & Prussian | Light | `oklch(0.95 0.018 82)` | `oklch(0.20 0.04 255)` | `oklch(0.42 0.14 255)` | `oklch(0.58 0.16 40)` | Legal, publishing, heritage |
| **Warm Paper & Editorial** | Chalk Sand & Terracotta | Light | `oklch(0.93 0.02 70)` | `oklch(0.20 0.02 40)` | `oklch(0.55 0.16 38)` | `oklch(0.44 0.07 200)` | Architecture, lifestyle |
| **Botanical & Mineral** | Sage Alabaster & Moss | Light | `oklch(0.96 0.012 115)` | `oklch(0.20 0.03 145)` | `oklch(0.50 0.13 145)` | `oklch(0.62 0.14 55)` | Climate tech, wellness |
| **Botanical & Mineral** | Raw Clay & Charcoal | Light | `oklch(0.92 0.015 72)` | `oklch(0.22 0.01 60)` | `oklch(0.48 0.09 140)` | `oklch(0.55 0.10 45)` | Organic minimal, ceramics |
| **Botanical & Mineral** | Lichen Slate & Amber | Dark | `oklch(0.18 0.02 155)` | `oklch(0.93 0.01 110)` | `oklch(0.76 0.15 75)` | `oklch(0.68 0.11 160)` | Forestry, outdoor hardware |
| **Botanical & Mineral** | Limestone & Eucalyptus | Light | `oklch(0.95 0.008 130)` | `oklch(0.19 0.02 160)` | `oklch(0.46 0.10 175)` | `oklch(0.64 0.12 85)` | Healthcare, calm SaaS |
| **Botanical & Mineral** | Basalt & Copper | Dark | `oklch(0.16 0.01 50)` | `oklch(0.94 0.01 70)` | `oklch(0.68 0.15 48)` | `oklch(0.66 0.09 170)` | Industrial craft, audio |
| **Botanical & Mineral** | Travertine & Fig | Light | `oklch(0.94 0.016 78)` | `oklch(0.21 0.03 340)` | `oklch(0.45 0.13 345)` | `oklch(0.56 0.10 115)` | Culinary, botanical retail |
| **Nocturnal & Deep** | Obsidian & Electric Cyan | Dark | `oklch(0.12 0.015 255)` | `oklch(0.95 0.01 240)` | `oklch(0.78 0.16 205)` | `oklch(0.72 0.18 295)` | DevTools, spatial UI |
| **Nocturnal & Deep** | Midnight Ink & Champagne | Dark | `oklch(0.13 0.02 265)` | `oklch(0.94 0.015 85)` | `oklch(0.80 0.11 85)` | `oklch(0.68 0.08 250)` | Luxury commerce, flagship |
| **Nocturnal & Deep** | Abyssal Teal & Coral | Dark | `oklch(0.14 0.025 215)` | `oklch(0.95 0.01 200)` | `oklch(0.70 0.18 28)` | `oklch(0.75 0.12 185)` | Analytics, ocean/aero |
| **Nocturnal & Deep** | Carbon Graphite & Lime | Dark | `oklch(0.15 0.005 0)` | `oklch(0.94 0.005 0)` | `oklch(0.84 0.21 130)` | `oklch(0.72 0.14 230)` | CLI, telemetry, security |
| **Nocturnal & Deep** | Plum Velvet & Rose Gold | Dark | `oklch(0.14 0.03 320)` | `oklch(0.94 0.012 20)` | `oklch(0.75 0.13 25)` | `oklch(0.70 0.14 290)` | Music, creative suites |
| **Nocturnal & Deep** | Blueprint Navy & Amber | Dark | `oklch(0.22 0.07 245)` | `oklch(0.95 0.015 220)` | `oklch(0.78 0.16 75)` | `oklch(0.76 0.12 215)` | CAD, schematics, engineering |
| **Graphic & Print** | Stark White & Primary Triad | Light | `oklch(0.98 0.005 90)` | `oklch(0.12 0.005 0)` | `oklch(0.56 0.23 27)` | `oklch(0.48 0.20 260)` | Constructivist, geometric |
| **Graphic & Print** | Comic Paper & CMYK Pop | Light | `oklch(0.97 0.02 98)` | `oklch(0.12 0.005 0)` | `oklch(0.60 0.23 15)` | `oklch(0.78 0.15 205)` | Pop-art, zines, campaigns |
| **Graphic & Print** | Stencil Pink & Cobalt | Light | `oklch(0.95 0.015 80)` | `oklch(0.16 0.01 260)` | `oklch(0.58 0.23 355)` | `oklch(0.52 0.19 245)` | Indie print, posters |
| **Graphic & Print** | Ochre & Ultramarine | Light | `oklch(0.96 0.02 88)` | `oklch(0.16 0.02 260)` | `oklch(0.45 0.22 265)` | `oklch(0.74 0.16 82)` | Exhibitions, cultural events |
| **Graphic & Print** | Acid Yellow & Pitch Black | Light | `oklch(0.91 0.17 102)` | `oklch(0.12 0.005 0)` | `oklch(0.52 0.22 28)` | `oklch(0.12 0.005 0)` | Brutalist, youth culture |
| **Graphic & Print** | Crimson & Bone | Dark | `oklch(0.18 0.04 22)` | `oklch(0.95 0.015 80)` | `oklch(0.64 0.22 25)` | `oklch(0.82 0.12 85)` | Editorial drama, cinema |
| **Soft & Atmospheric** | Cloud Mist & Periwinkle | Light | `oklch(0.97 0.012 255)` | `oklch(0.20 0.03 260)` | `oklch(0.54 0.18 268)` | `oklch(0.65 0.14 310)` | AI assistants, productivity |
| **Soft & Atmospheric** | Peach Dawn & Cobalt | Light | `oklch(0.98 0.012 60)` | `oklch(0.19 0.03 260)` | `oklch(0.58 0.19 38)` | `oklch(0.48 0.19 260)` | Consumer SaaS, onboarding |
| **Soft & Atmospheric** | Lavender Chalk & Mint | Light | `oklch(0.96 0.015 295)` | `oklch(0.22 0.03 280)` | `oklch(0.52 0.16 285)` | `oklch(0.62 0.13 165)` | Education, wellness |
| **Soft & Atmospheric** | Glacier Glass & Aurora | Dark | `oklch(0.15 0.03 245)` | `oklch(0.96 0.01 230)` | `oklch(0.76 0.16 185)` | `oklch(0.74 0.17 315)` | Spatial glass, futuristic |
| **Soft & Atmospheric** | Rose Quartz & Charcoal | Light | `oklch(0.96 0.014 15)` | `oklch(0.20 0.015 350)` | `oklch(0.55 0.17 5)` | `oklch(0.52 0.10 250)` | Beauty, community |
| **Soft & Atmospheric** | Sky Frost & Indigo | Light | `oklch(0.97 0.01 225)` | `oklch(0.18 0.03 255)` | `oklch(0.50 0.18 250)` | `oklch(0.60 0.14 195)` | Cloud infra, enterprise |
| **Coastal & Cool** | Seafoam & Deep Navy | Light | `oklch(0.96 0.015 190)` | `oklch(0.19 0.04 250)` | `oklch(0.46 0.16 245)` | `oklch(0.58 0.13 175)` | Travel, maritime, fintech |
| **Coastal & Cool** | Arctic Ice & Signal Blue | Light | `oklch(0.98 0.006 230)` | `oklch(0.16 0.02 245)` | `oklch(0.52 0.20 255)` | `oklch(0.62 0.14 205)` | Technical docs, B2B |
| **Coastal & Cool** | Fjord Slate & Copper | Dark | `oklch(0.19 0.025 235)` | `oklch(0.94 0.01 220)` | `oklch(0.72 0.14 50)` | `oklch(0.74 0.10 210)` | Hardware, logistics |
| **Coastal & Cool** | Lagoon & Sunlit Coral | Light | `oklch(0.96 0.018 205)` | `oklch(0.20 0.03 220)` | `oklch(0.58 0.19 25)` | `oklch(0.50 0.12 195)` | Consumer apps, events |
| **Coastal & Cool** | Steel Blue & Mustard | Light | `oklch(0.95 0.01 240)` | `oklch(0.18 0.02 245)` | `oklch(0.45 0.13 245)` | `oklch(0.72 0.15 88)` | Data portals, civic |
| **Coastal & Cool** | Deep Petrol & Mint | Dark | `oklch(0.16 0.03 210)` | `oklch(0.95 0.01 190)` | `oklch(0.78 0.15 165)` | `oklch(0.72 0.12 225)` | Developer platforms |
| **Industrial & Neutral** | Anodized Aluminum & Orange | Light | `oklch(0.92 0.006 85)` | `oklch(0.16 0.005 0)` | `oklch(0.59 0.20 38)` | `oklch(0.45 0.01 250)` | Hardware UI, synths, tools |
| **Industrial & Neutral** | Concrete & Signal Red | Light | `oklch(0.90 0.004 250)` | `oklch(0.14 0.005 0)` | `oklch(0.54 0.22 25)` | `oklch(0.38 0.01 250)` | Architecture, industrial |
| **Industrial & Neutral** | Pure Monochrome Swiss | Light | `oklch(0.99 0.002 0)` | `oklch(0.12 0.002 0)` | `oklch(0.12 0.002 0)` | `oklch(0.48 0.002 0)` | Manifestos, high-contrast |
| **Industrial & Neutral** | Brushed Titanium & Ice | Dark | `oklch(0.20 0.006 250)` | `oklch(0.94 0.005 240)` | `oklch(0.78 0.10 220)` | `oklch(0.68 0.01 250)` | Pro tools, audio/video |
| **Industrial & Neutral** | Warm Putty & Forest | Light | `oklch(0.91 0.01 80)` | `oklch(0.18 0.01 60)` | `oklch(0.44 0.11 150)` | `oklch(0.56 0.14 42)` | Stationery, utilitarian |
| **Industrial & Neutral** | Matte Charcoal & Gold | Dark | `oklch(0.15 0.005 60)` | `oklch(0.94 0.008 85)` | `oklch(0.78 0.13 85)` | `oklch(0.65 0.01 60)` | Precision instruments |
| **Traditional & Cultural** | Washi & Indigo (Ai) | Light | `oklch(0.96 0.01 85)` | `oklch(0.18 0.03 255)` | `oklch(0.40 0.13 258)` | `oklch(0.56 0.17 30)` | Japanese editorial, craft |
| **Traditional & Cultural** | Shikkui & Persimmon (Kaki) | Light | `oklch(0.97 0.008 75)` | `oklch(0.19 0.01 50)` | `oklch(0.58 0.19 36)` | `oklch(0.46 0.08 155)` | Cultural brands, studios |
| **Traditional & Cultural** | Matcha & Roasted Tea | Light | `oklch(0.95 0.014 105)` | `oklch(0.22 0.02 65)` | `oklch(0.48 0.11 135)` | `oklch(0.50 0.10 55)` | Tea, culinary, wellness |
| **Traditional & Cultural** | Lacquer Black & Gold Leaf | Dark | `oklch(0.12 0.008 30)` | `oklch(0.95 0.01 85)` | `oklch(0.80 0.14 85)` | `oklch(0.58 0.20 26)` | Heritage luxury, ceremonial |
| **Traditional & Cultural** | Sumi & Moss Stone | Light | `oklch(0.93 0.008 90)` | `oklch(0.17 0.005 0)` | `oklch(0.46 0.09 145)` | `oklch(0.42 0.02 250)` | Zen, architecture, galleries |
| **Traditional & Cultural** | Enji Crimson & Kinari | Light | `oklch(0.96 0.012 80)` | `oklch(0.19 0.015 30)` | `oklch(0.46 0.17 18)` | `oklch(0.52 0.08 240)` | Publishing, cultural events |

---

## 3. Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH Perceptual Color Space*.
- **Andrew Somers / Myndex**, *APCA (Accessible Perceptual Contrast Algorithm)* ($|L^c| \ge 75$ body).
- **W3C**, *CSS Color Module Level 4 / 5* (`oklch()`).
