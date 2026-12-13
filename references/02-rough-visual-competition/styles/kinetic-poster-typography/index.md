# Style Deep-Dive: Kinetic Poster Typography

`@references/02-rough-visual-competition/styles/kinetic-poster-typography(contrast_floor=80, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.22, TypeRatio: 1.618, Media: 0.20, Motion: 0.75)`
- High-impact typographic poster compositions where oversized variable display type acts as the primary architectural and visual element, driven by scroll-linked or pointer-reactive shear, weight, and tracking shifts.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/variable-font-axis-choreography`, `@references/04-page-and-asset-production/motion-and-interaction/kinetic-text-split-line-reveal`, `@references/04-page-and-asset-production/motion-and-interaction/infinite-kinetic-marquee`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e63928`, `sub=#111111`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `80` | Minimum luminance contrast between display glyphs and poster ground |
| `radius_scale` | multiplier | $0.0$–$1.2$ | `1.0` | Corner radius multiplier (poster layouts favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip` on `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip, partition_mode=dominant)` dividing the `0px`-corner poster frame into horizontal typographic bands and marquee strips with `diag` shear on kinetic display lines; Visibility = `visible rule` (`2px` solid poster frame borders and band rules). Ratios via `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, or the Phase 4 partition catalog. |
| **Fill** | Dominant face is a clean `solid field` poster ground; foreground bands carry oversized `type only` variable display typography (`1.618` scale ratio) with high-chroma `solid field` accents (`@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=thick_ink, adjacency_mode=shared_unified)`. `gradient`, `photo`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`2px` solid poster border and band rules) or `gap` between typographic lines. Difference = `shared` (uniform poster ground across bands) with `distinct` high-contrast display glyphs (`contrast_floor=80`). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = oversized variable display typography dominates visually over the poster ground. Echo = repeated marquee and split-line typographic bands. Balance: Not specified. Depth order: Not specified. |

## Formula & Procedural Algorithm
Scroll-driven variable font weight $w(t)$ and horizontal shear $\theta(t)$ mapped from normalized scroll progress $t \in [0, 1]$:
$$w(t) = w_{\min} + t \cdot (w_{\max} - w_{\min}), \quad \theta(t) = \theta_{\max} \cdot \sin(\pi t)$$

```text
function update_kinetic_poster(scroll_t, w_min = 300, w_max = 900, theta_max = 12):
  t = clamp(scroll_t, 0.0, 1.0)
  weight = w_min + t * (w_max - w_min)
  shear_deg = theta_max * sin(pi * t)
  apply_font_variation(axis = "wght", value = weight)
  apply_transform(skew_x = shear_deg)
```

## Grounded References & Standards
- **OpenType Variable Fonts Specification**, *Registered Axes (`wght`, `wdth`, `slnt`)*.
- **Swiss International Typographic Style**, *Poster Scale & Tension*.
