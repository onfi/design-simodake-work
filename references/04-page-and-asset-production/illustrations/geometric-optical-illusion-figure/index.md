# Illustration: Geometric Optical-Illusion Figure

`@references/04-page-and-asset-production/illustrations/geometric-optical-illusion-figure(scale_factor=1.0, contrast_floor=90, grating_freq=18, phase_shift_deg=15)`

## Intent & Definition
Impossible polyhedra, moiré interference gratings, and multistable figure-ground reversals built from strict mathematical grids and high-contrast periodic bands. Effective for cognitive/AI platforms, security/cryptography brands, mathematical tools, and striking geometric hero visuals.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $60\text{–}105$ | `90` | Minimum luminance contrast floor for crisp figure-ground |
| `grating_freq` | cycles/unit | $8\text{–}40$ | `18` | Spatial frequency of periodic line/band gratings |
| `phase_shift_deg` | degrees | $5\text{–}45$ | `15` | Angular offset between superposed gratings driving moiré beats |

## Formula & Procedural Algorithm
Superposing two periodic gratings of frequency $f_1, f_2$ separated by $\Delta\theta = \text{phase\_shift\_deg}$ produces a visible moiré beat frequency:
$$f_{\text{beat}} = \sqrt{f_1^2 + f_2^2 - 2 f_1 f_2 \cos(\Delta\theta)}$$
For impossible polyhedra, each local vertex neighborhood $V_i$ satisfies valid isometric projection ($30^\circ$ axes), while global edge-depth cycles violate strict partial ordering ($z_A > z_B > z_C > z_A$).

```text
function render_optical_illusion_figure(vertices, edges, grating_freq, phase_shift_deg):
  g1 = generate_periodic_grating(freq = grating_freq, angle_deg = 0)
  g2 = generate_periodic_grating(freq = grating_freq, angle_deg = phase_shift_deg)
  moire_field = xor_or_multiply_gratings(g1, g2)
  for face in sort_locally_consistent_faces(vertices, edges):
    clip_and_fill(face, pattern = moire_field if face.is_modulated else solid_contrast)
    stroke_crisp_edge(face.boundary, width = 1.5)
```

## Grounded References & Standards
- **ISO 5456-3**, *Axonometric / Isometric technical projection* (local vertex consistency for impossible figures).
- **WCAG 2.2 (SC 2.3.1 / Pattern Sensitivity)**, *Three Flashes or Below Threshold* (avoiding excessive high-contrast spatial frequencies on large viewports without user motion preference guards).
