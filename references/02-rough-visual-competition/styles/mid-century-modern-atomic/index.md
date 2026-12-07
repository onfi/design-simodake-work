# Style Deep-Dive: Mid-Century Modern Atomic

`@references/02-rough-visual-competition/styles/mid-century-modern-atomic(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 12px, Border: 1.5px solid, Shadow: 0px, Chroma: 0.18, TypeRatio: 1.333, Media: 0.35, Motion: 0.30)`
- Playful 1950s–60s optimism combining organic boomerang and kidney curves, starburst accents, warm teak and mustard-teal-coral palettes, and clean humanist sans-serif typography.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/vectors/organic-waves-and-blobs`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for retro-accented UI controls |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Corner radius multiplier (organic rounded corners favored) |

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
