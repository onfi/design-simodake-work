# Typography: Calligraphic Brush Cover Lettering

`@references/03-detailed-style-definition/typography/calligraphic-brush-cover-lettering(stroke_contrast=4.2, nib_angle_deg=35.0, velocity_taper=0.60)`

## Intent & Definition
Expressive, organic display lettering modeled after broad-nib or pointed-brush calligraphy for editorial covers, cultural titles, and artisanal packaging. Combines directional nib modulation, velocity-driven stroke tapering, and dry-brush texture thresholds to preserve human gesture and fluid stroke energy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stroke_contrast` | ratio | $2.0 - 8.0$ | `4.2` | Ratio between maximum downstroke width and minimum hairline width |
| `nib_angle_deg` | degrees | $15.0 - 60.0$ | `35.0` | Dominant broad-nib or brush inclination angle |
| `velocity_taper` | normalized | $0.20 - 0.90$ | `0.60` | Attenuation of stroke width as pen velocity increases |

## Formula & Procedural Algorithm
At path sample $t$ with tangent angle $\theta(t)$, normalized pressure $p(t) \in [0,1]$, and normalized velocity $\hat{v}(t) \in [0,1]$:

$$w(t) = w_{\min} \cdot \Big(1 + (C_s - 1)\cdot p(t)\cdot \big(1 - \lambda_v \hat{v}(t)\big)\cdot |\sin(\theta(t) - \theta_{\text{nib}})|\Big)$$

```text
function synthesize_brush_stroke_envelope(samples, w_min = 2.0, stroke_contrast = 4.2, nib_angle_deg = 35.0, velocity_taper = 0.60):
  nib_rad = deg_to_rad(nib_angle_deg)
  envelope = []
  for s in samples:
    dir_factor = abs(sin(s.tangent_rad - nib_rad))
    vel_factor = 1.0 - velocity_taper * clamp(s.velocity_norm, 0.0, 1.0)
    width = w_min * (1.0 + (stroke_contrast - 1.0) * clamp(s.pressure, 0.0, 1.0) * vel_factor * dir_factor)
    dry_brush = s.velocity_norm > 0.78
    envelope.append({ x: s.x, y: s.y, width_px: round(width, 2), dry_brush: dry_brush })
  return envelope
```

## Grounded References & Standards
- **Broad-Nib & Pointed-Brush Calligraphic Geometry** (stroke modulation by nib angle, pressure, and velocity).
- **W3C**, *SVG 2 Stroke & Path Primitives* (variable-width contour expansion).
