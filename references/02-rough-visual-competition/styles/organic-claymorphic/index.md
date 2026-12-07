# Style Deep-Dive: Organic & Claymorphic

`@references/02-rough-visual-competition/styles/organic-claymorphic(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 24px, Border: 0px, Shadow: 24px dual, Chroma: 0.12, TypeRatio: 1.250, Media: 0.40, Motion: 0.45)`
- **Surface**: Large rounded containers ($r \in [20, 32]\text{ px}$), dual inner top-left highlight + outer bottom-right ambient shadow ($\alpha \in [0.06, 0.12]$).
- **Typography**: *Humanist Warm* with open apertures; body $\ge 16\text{ px}$.

- Pair soft clay containers with high-contrast primary CTAs (APCA $|L^c| \ge 75$) so hierarchy never turns mushy.
- Use underdamped spring motion ($\zeta \in [0.70, 0.85]$) for tactile bounce.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_clay_surface(x, y, w, h, base_oklch, radius = 24):
  draw_rect(x, y, w, h, fill = base_oklch, radius = radius)
  draw_inner_shadow(dx = 4, dy = 4, blur = 10, color = oklch(1.0, 0, 0, 0.45))   // Top-left highlight
  draw_outer_shadow(dx = 8, dy = 12, blur = 24, color = oklch(0.2, 0.03, h0, 0.12))
```
- **Spring Interaction**: Use underdamped spring $\zeta \in [0.70, 0.85]$ on press/hover.

## Grounded References & Standards
- **Fluid Interface Spring Physics** (tactile spring physics).
- **W3C**, *WCAG 2.2 SC 1.4.11* non-text UI contrast ($\ge 3.0:1$).
