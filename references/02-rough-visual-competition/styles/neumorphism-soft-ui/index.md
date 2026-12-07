# Style Deep-Dive: Neumorphism (Soft Extruded UI)

`@references/02-rough-visual-competition/styles/neumorphism-soft-ui(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 18px, Border: 1px subtle, Shadow: 16px dual, Chroma: 0.04, TypeRatio: 1.200, Media: 0.25, Motion: 0.30)`
- Same-hue soft extruded and inset surfaces sculpted by dual opposing shadows (light top-left, soft dark bottom-right), paired with a mandatory `1px` contrast-guard border and crisp focus ring so interactive controls never fail WCAG 2.2. Ideal for audio/hardware controls, calm utilities, and tactile dashboards.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum label/icon luminance contrast floor |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Multiplier applied to the `18px` soft corner radius |

## Formula & Procedural Algorithm
Dual opposing shadow offsets $(\pm d, \pm d)$ with mandatory border/focus guard:
$$L_{\text{base}} \in [0.88, 0.94], \quad \Delta L_{\text{highlight}} = +0.06,\ \Delta L_{\text{shadow}} = -0.10$$

```text
function render_neumorphic_control(x, y, w, h, d = 8, is_inset = false):
  draw_dual_shadow(x, y, w, h, light = (-d, -d), dark = (+d, +d), inset = is_inset)
  draw_rect(x, y, w, h, fill = oklch(0.92, 0.01, 230), border = 1, radius = 18)
```

## Grounded References & Standards
- **Japanese & Digital UI Galleries**, *Neumorphism Soft UI*.
- **W3C**, *WCAG 2.2 SC 1.4.11* (Non-text Contrast $\ge 3:1$ boundary guard).
