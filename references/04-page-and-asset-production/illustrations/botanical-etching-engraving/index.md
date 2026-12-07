# Illustration: Botanical Etching & Engraving

`@references/04-page-and-asset-production/illustrations/botanical-etching-engraving(scale_factor=1.0, contrast_floor=75, hatch_density=12)`

## Intent & Definition
Intaglio-inspired linework using parallel hatching, cross-hatching, and stippling to model volume and organic texture without continuous-tone gradients. Suited for editorial publications, heritage packaging, and scientific or natural-history narratives.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `hatch_density` | lines/cm | $6\text{–}24$ | `12` | Base frequency of parallel engraving strokes |

## Formula & Procedural Algorithm
Surface luminance $L \in [0, 1]$ maps to local hatch spacing $d(L) = \frac{1}{\rho_{\text{base}} \cdot (1 - L + \epsilon)}$ where $\rho_{\text{base}}$ is `hatch_density`. Secondary cross-hatching activates when $L < 0.45$ at angle $\theta_2 = \theta_1 + 60^\circ$.

```text
function render_engraving(contour, luminance_field, hatch_density, ink):
  draw_path(contour, stroke = ink, width = 1.25)
  for scanline in generate_contour_parallel_lines(contour, hatch_density):
    if luminance_field.sample(scanline.mid) < 0.85:
      draw_path(scanline, stroke = ink, width = 0.65)
    if luminance_field.sample(scanline.mid) < 0.45:
      draw_cross_hatch(scanline, angle_deg = 60, stroke = ink, width = 0.55)
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`<pattern>` hatching) & *Filter Effects* (`feTurbulence` subtle paper grain).
- **William M. Ivins Jr. (1953)**, *Prints and Visual Communication* (linear syntax of engraving and cross-hatching).
