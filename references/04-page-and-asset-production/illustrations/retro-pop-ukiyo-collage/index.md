# Illustration: Retro Pop-Ukiyo Collage

`@references/04-page-and-asset-production/illustrations/retro-pop-ukiyo-collage(scale_factor=1.0, contrast_floor=75, halftone_lpi=45, layer_offset=2.0)`

## Intent & Definition
Hybrid graphic fusion uniting flat woodblock-inspired contour framing and rhythmic wave or cloud motifs with vivid mid-century pop halftone screens and layered collage cutouts. Suited for streetwear/lifestyle lookbooks, music posters, vibrant editorial covers, and eclectic brand campaigns.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `halftone_lpi` | lines/inch | $20\text{–}85$ | `45` | Screen frequency of pop halftone dot grids |
| `layer_offset` | px | $0.0\text{–}5.0$ | `2.0` | Intentional collage cutout and screen misregistration offset |

## Formula & Procedural Algorithm
Continuous tone $T(x,y) \in [0, 1]$ is quantized into a rotated halftone dot lattice at screen angle $\theta_k$ (e.g., $15^\circ$, $45^\circ$, $75^\circ$ to avoid moiré), with dot radius:
$$r_k(x,y) = R_{\max}\sqrt{1 - T_k(x - \delta_x, y - \delta_y)}, \qquad R_{\max} = \frac{1}{2 \cdot f_{\text{lpi}}}$$
layered beneath crisp flat-ink keylines (`woodblock_keyline`).

```text
function render_pop_ukiyo_collage(motifs, tones, halftone_lpi, layer_offset):
  canvas = init_cream_paper()
  angles = [15, 75, 45]
  for idx, tone_plane in enumerate(tones):
    dots = generate_halftone_grid(tone_plane, lpi = halftone_lpi, angle_deg = angles[idx % 3])
    composite_overprint(canvas, dots, offset = (idx * layer_offset, -idx * layer_offset))
  for motif in motifs:
    fill_flat_spot_color(canvas, motif.fill_region, motif.spot_ink)
    stroke_keyline(canvas, motif.contour, width = 2.2, color = "#141414")
  return canvas
```

## Grounded References & Standards
- **ISO 12647-2**, screen-angle separation ($30^\circ$ angular intervals) for halftone overprinting without moiré.
- **W3C**, *SVG 2* (`<pattern>` rotated dot matrices) & *Compositing and Blending Level 1* (`multiply`).
