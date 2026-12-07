# Layout: Diagonal Poster Agitation

`@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout(axis_deg=28, beam_ratio=0.22, wedge_contrast=0.85)`

## Intent & Definition
High-energy diagonal composition rotating primary typographic beams, photographic wedges, and rule bars along an acute oblique axis to generate kinetic tension and directional eye-sweep across the canvas.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `axis_deg` | degrees | $15\text{–}45$ | `28` | Primary oblique rotation angle relative to the horizontal baseline |
| `beam_ratio` | ratio | $0.12\text{–}0.35$ | `0.22` | Structural typographic beam thickness as a fraction of canvas height |
| `wedge_contrast` | ratio | $0.60\text{–}0.95$ | `0.85` | Luminance separation between intersecting diagonal planes and background |

## Formula & Procedural Algorithm
$$x' = x \cos\theta - y \sin\theta, \quad y' = x \sin\theta + y \cos\theta, \quad L_{\text{diag}} = W \cos\theta + H \sin\theta$$

```text
function layout_diagonal_agitation(W, H, axis_deg, beam_ratio):
  theta = deg_to_rad(axis_deg)
  beam_h = beam_ratio * H
  diag_span = W * cos(theta) + H * sin(theta)
  primary_beam = rotated_rect(cx=0.5 * W, cy=0.45 * H, w=diag_span, h=beam_h, angle=-theta)
  counter_wedge = rotated_rect(cx=0.65 * W, cy=0.72 * H, w=0.6 * diag_span, h=0.5 * beam_h, angle=theta)
  return clip_to_canvas([primary_beam, counter_wedge], W, H)
```

## Grounded References & Standards
- **Dynamic Symmetry & Oblique Grid Geometry**, acute-angle visual tension and directional scan-path vectors.
- **WCAG 2.2 (SC 1.4.3 / 1.4.11)**, minimum contrast thresholds for overlapping rotated typographic beams and graphic wedges.
