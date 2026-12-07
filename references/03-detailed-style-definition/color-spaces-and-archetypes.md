# Color Spaces, Multi-Role Palette Architecture, and Contrast Math (Index)

Real interfaces require a full **6-role tonal system**—never 3 flat colors. Select a Color System below, or draw from [color-palette-catalog.md](color-palette-catalog.md) (48-Palette Catalog + OKLCH Seed-Hue Lottery), then **read its Tier-2 deep-dive file** under `color-systems/`.

---

## 1. Perceptual Color Space: OKLCH $(L, C, h)$
- **OKLCH**: $L \in [0, 1]$ (perceptual lightness), $C \ge 0$ (chroma), $h \in [0^\circ, 360^\circ)$ (hue). Changing $h$ at fixed $(L, C)$ preserves perceived visual weight.
- **11-Step Tonal Ramp (`50–950`)**: `50–100` (tints/hover), `200–300` (borders), `400–500` (icons/seed), `600–700` (light-mode primary/links), `800–950` (dark-mode surfaces/ink).
- **6-Role Architecture**: Primary (`primary`, `on-primary`, `primary-container`), Secondary, Tertiary, Surface Tiers (`surface`, `surface-container-low/default/high`), Neutral (`text-primary/secondary`, `border`), Semantic (`Success`, `Warning`, `Error`, `Info`).

---

## 2. Master Selection Index

| Color System | Hue Geometry | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Monochromatic & Achromatic** | $C = 0$ or $\{h_0\}$ | Minimalist, Swiss, high-trust editorial, zero hue noise | [color-systems/monochromatic-achromatic/index.md](color-systems/monochromatic-achromatic/index.md) |
| **Analogous & Organic** | $\{h_0 - 30^\circ, h_0, h_0 + 30^\circ\}$ | Calm, cohesive, Aurora gradients, wellness/craft brands | [color-systems/analogous-organic/index.md](color-systems/analogous-organic/index.md) |
| **Complementary & Split** | $\{h_0, h_0+180^\circ\}$ or $h_0 \pm 150^\circ$ | High focal CTA contrast, modern SaaS, editorial punch | [color-systems/complementary-split/index.md](color-systems/complementary-split/index.md) |
| **Triadic & Tetradic** | $120^\circ$ or $90^\circ$ / rectangle | Multi-category DataViz, playful/maximalist brands | [color-systems/triadic-tetradic/index.md](color-systems/triadic-tetradic/index.md) |
| **Dark-First Luminance** | $L_{\text{bg}} \in [0.11, 0.14]$ | Developer tools, IDEs, nocturnal UI, Aurora dark mode | [color-systems/dark-first-luminance/index.md](color-systems/dark-first-luminance/index.md) |
| **Print CMYK & Spot** | Subtractive CMYK / Spot | Physical print, packaging, stationery ($\text{TAC} \le 300\%$) | [color-systems/print-cmyk-spot/index.md](color-systems/print-cmyk-spot/index.md) |
| **OKLCH Perceptual Ramp** | Fixed $h_0$, $\sin(\pi L)$ chroma | 11-step (`50–950`) perceptually uniform tonal scales | [color-systems/oklch-perceptual-ramp/index.md](color-systems/oklch-perceptual-ramp/index.md) |
| **Semantic Token Architecture** | 6-role token binding | Multi-tier surface elevation & `on-*` contrast pairs | [color-systems/semantic-token-architecture/index.md](color-systems/semantic-token-architecture/index.md) |
| **Japanese Traditional Wairo** | $C \le 0.11$, warm paper | Natural mineral/botanical restraint, editorial craft | [color-systems/japanese-traditional-wairo/index.md](color-systems/japanese-traditional-wairo/index.md) |
| **High-Contrast APCA Accessible** | $|L^c| \ge 90$ body | Low-vision, bright-ambient, mission-critical legibility | [color-systems/high-contrast-apca-accessible/index.md](color-systems/high-contrast-apca-accessible/index.md) |
| **Neon Emissive Cyber** | $L_{\text{bg}} \approx 0.10$, $C \ge 0.22$ | Self-luminous HUDs, nocturnal telemetry, cybernetic UI | [color-systems/neon-emissive-cyber/index.md](color-systems/neon-emissive-cyber/index.md) |
| **Duotone Stencil Overprint** | $\{h_A, h_B\}$ + multiply | Two-ink print, stencil print, bold editorial posters | [color-systems/duotone-stencil-overprint/index.md](color-systems/duotone-stencil-overprint/index.md) |
| **Pastel Chalk Desaturated** | $L \ge 0.84$, $C \le 0.08$ | Soft low-glare surfaces, wellness, gentle instructional UI | [color-systems/pastel-chalk-desaturated/index.md](color-systems/pastel-chalk-desaturated/index.md) |
| **Earth Mineral Organic** | $h \in [30^\circ, 125^\circ]$, $C \le 0.12$ | Tactile clay, stone, ochre, and botanical interfaces | [color-systems/earth-mineral-organic/index.md](color-systems/earth-mineral-organic/index.md) |
| **Adaptive Light-Dark Inversion** | Symmetric $L$ + $0.85 C$ | Polarity-aware light/dark theme switching | [color-systems/adaptive-light-dark-inversion/index.md](color-systems/adaptive-light-dark-inversion/index.md) |
| **Sixty-Thirty-Ten Accent Dominance** | $60\% / 30\% / 10\%$ area | Strict visual-weight budgeting & focal CTA clarity | [color-systems/sixty-thirty-ten-accent-dominance/index.md](color-systems/sixty-thirty-ten-accent-dominance/index.md) |
| **Editorial Warm Paper & Ink** | $L_{\text{paper}} \approx 0.96$, $L_{\text{ink}} \approx 0.17$ | Long-form reading comfort without harsh white glare | [color-systems/editorial-warm-paper-ink/index.md](color-systems/editorial-warm-paper-ink/index.md) |
| **Data Categorical Colorblind-Safe** | $\Delta E_{\text{cvd}} \ge 18$ | Multi-series charts safe under deuteranopia/protanopia | [color-systems/data-categorical-colorblind-safe/index.md](color-systems/data-categorical-colorblind-safe/index.md) |
| **Metallic Iridescent Sheen** | Specular $L$ peak + $\Delta h$ | Brushed metal, anodized hardware, thin-film iridescence | [color-systems/metallic-iridescent-sheen/index.md](color-systems/metallic-iridescent-sheen/index.md) |
| **Atmospheric Mesh Gradient Stops** | OKLCH arc $\Delta h \le 120^\circ$ | Smooth multi-node radial/mesh gradients without greying | [color-systems/atmospheric-mesh-gradient-stops/index.md](color-systems/atmospheric-mesh-gradient-stops/index.md) |

---

## 3. Contrast Invariants (WCAG 2.2 & APCA)
- **WCAG 2.2**: $\text{CR} = \frac{L_{\max} + 0.05}{L_{\min} + 0.05} \ge 4.5:1$ (body) / $3.0:1$ (large text & UI).
- **APCA ($L^c$)**: Body ($16\text{ px}$, 400) $|L^c| \ge 75$ (floor $60$); large headings $|L^c| \ge 45$; UI controls $|L^c| \ge 30 - 45$.

---

## Grounded References & Standards
- **Björn Ottosson (2020)**, *A perceptual color space for image processing* (Oklab / OKLCH).
- **W3C**, *CSS Color Module Level 4 / 5* (`oklch()`, `display-p3`).
- **Andrew Somers / Myndex**, *APCA (Accessible Perceptual Contrast Algorithm)* ($L^c$ lookup tables, WCAG 3.0 candidate).
- **W3C**, *WCAG 2.2* (SC 1.4.3 Contrast Minimum, SC 1.4.11 Non-text Contrast).
- **Tonal Semantic Color Systems** (6-role tonal architecture & surface containers).
- **ISO 12647-2**, *Graphic technology — Process control for offset printing* ($\text{TAC} \le 300\%$).

## 4. Procedural 11-Step Tonal Ramp Generator
```text
function generate_tonal_ramp(h0, C_max):
  L_steps = [0.97, 0.93, 0.87, 0.78, 0.68, 0.58, 0.50, 0.42, 0.32, 0.22, 0.14]
  return [oklch(L, C_max * sin(pi * L), h0) for L in L_steps]
```
