# Style Deep-Dive: Bauhaus Primary Geometry

`@references/02-rough-visual-competition/styles/bauhaus-primary-geometry(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.414, Media: 0.30, Motion: 0.25)`
- Constructivist layouts built from elemental geometric primitives—circles, triangles, and squares—anchored by bold black structural rules and primary red, yellow, and blue accents on warm off-white paper grounds.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for primary-colored blocks and text |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (circles use `50%`, blocks `0px`) |

## Formula & Procedural Algorithm
Primary triad hue allocation $H \in \{25^\circ, 90^\circ, 260^\circ\}$ in OKLCH with strict structural rule weight $b = 2\text{ px}$:
$$C_{\text{primary}} = \text{oklch}(L_i, 0.22, H_i), \quad r_{\text{block}} = 0\text{ px}, \quad r_{\text{disc}} = 50\%$$

```text
function compose_bauhaus_module(w, h, hue_deg):
  draw_rect(w, h, fill = oklch(0.96, 0.01, 85), stroke = "#111111", stroke_w = 2)
  draw_circle(cx = w * 0.35, cy = h * 0.5, r = min(w, h) * 0.28, fill = oklch(0.62, 0.22, hue_deg))
  draw_geometric_sans(label, x = w * 0.65, y = h * 0.25, weight = 700)
```

## Grounded References & Standards
- **Weimar & Dessau Bauhaus Design Principles**, *Form Follows Function & Primary Color Theory*.
- **OKLCH Perceptual Color Space**, *Uniform Lightness Across Primary Hues*.
