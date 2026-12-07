# Style Deep-Dive: Tactile Material Realism

`@references/02-rough-visual-competition/styles/tactile-material-realism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.32, Radius: 12px, Border: 1px emboss, Shadow: 14px, Chroma: 0.14, TypeRatio: 1.250, Media: 0.50, Motion: 0.45)`
- Physical, touchable digital surfaces—analog paper grain, soft cloth/leather micro-texture, mechanical switch detents, and warm directional lighting. Ideal for craft brands, boutique studios, hardware/audio products, and indie makers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Multiplier applied to tactile surface corner radius |

## Formula & Procedural Algorithm
Subtle analog grain overlay ($\alpha_{\text{grain}} \le 0.06$ to preserve legibility) + directional emboss shadow:
$$\alpha_{\text{grain}} \in [0.02, 0.06], \quad \Delta y_{\text{press}} = +2\text{ px}$$

```text
function render_tactile_surface(x, y, w, h, grain_alpha = 0.04, is_pressed = false):
  dy = 2 if is_pressed else 0
  draw_rect(x, y + dy, w, h, fill = oklch(0.95, 0.015, 75), radius = 12)
  overlay_fractal_noise(x, y + dy, w, h, alpha = grain_alpha)
  draw_inner_bevel(x, y + dy, w, h, light_top = 0.65, shadow_bottom = 0.18)
```

## Grounded References & Standards
- **Awwwards / FWA / CSS Design Awards (2024–2026)**, *Tactile & Material Realism* counter-movement.
- **W3C**, *SVG 2 `<feTurbulence>`* procedural paper grain.
