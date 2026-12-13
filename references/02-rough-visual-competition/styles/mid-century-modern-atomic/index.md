# Style Deep-Dive: Mid-Century Modern Atomic

`@references/02-rough-visual-competition/styles/mid-century-modern-atomic(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 12px, Border: 1.5px solid, Shadow: 0px, Chroma: 0.18, TypeRatio: 1.333, Media: 0.35, Motion: 0.30)`
- Playful 1950s–60s optimism combining organic boomerang and kidney curves, starburst accents, warm teak and mustard-teal-coral palettes, and clean humanist sans-serif typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/warm-vintage-teak-mustard`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e04502`, `sub=#e6a11c`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for retro-accented UI controls |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Corner radius multiplier (organic rounded corners favored) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `curve`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=curve, partition_mode=undivided)`; faces are closed organic contours (amoeba and boomerang outlines) set on an open ground, optionally linked by thin stem-like lines; starbursts (lines radiating from a centre, ending in dots) are accents, not cuts. Sources on period graphic design also describe straight, grid-based layouts, so `ortho` (`@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`) is an accepted second family. Cut visibility (outline versus field edge): Not specified. Contours via `@references/04-page-and-asset-production/vectors/organic-waves-and-blobs`. |
| **Fill** | Ground = `void`, kept generous. Organic faces = `solid field` from a limited palette of bright pastels and warm earth tones (for example turquoise, yellow, and green on cream). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal)`, `@references/03-detailed-style-definition/color-systems/warm-vintage-teak-mustard`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `gap`; shapes are held apart by open ground. Overlapping or overprinted shapes: Not specified. Difference, Alternation, Junction: Not specified. *Non-adjacent*: Echo = one motif repeats across the field as a pattern. Dominance, Balance, Depth order: Not specified. |

## Formula & Procedural Algorithm
Asymmetric organic corner radii $r_i$ paired with warm retro triad hues $H \in \{45^\circ, 85^\circ, 195^\circ\}$:
$$r_{\text{organic}} = (24\text{ px}, 8\text{ px}, 24\text{ px}, 8\text{ px}) \cdot \text{radius\_scale}$$

```text
function render_atomic_card(w, h, radius_scale = 1.0):
  r_lg = 24 * radius_scale
  r_sm = 8 * radius_scale
  draw_rounded_rect(w, h, radii = [r_lg, r_sm, r_lg, r_sm], fill = oklch(0.95, 0.02, 85))
  draw_starburst_badge(x = w - 32, y = 24, rays = 8, fill = oklch(0.68, 0.18, 45))
```

## Grounded References & Standards
- **Mid-Century Modern Graphic & Industrial Design (1950–1965)**, *Organic Curves & Optimistic Color*.
- **OKLCH Color System**, *Warm Paper & Retro Accent Harmony*.
- **Museum collection records and essays on post-war textiles and furniture (1950s)**, *boomerang and amoeba contours, stem-like linking lines, limited palettes, repeated motifs*.
- **Encyclopedia entry and exhibition review on atomic-era and organic design (1940–1960)**, *curvilinear organic forms, starbursts as lines radiating from a centre*.
- **Teaching guides to 1950s graphic design**, *generous open ground, pastel and earth-tone palettes, straight grid-based layouts alongside organic shapes*.
