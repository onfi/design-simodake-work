# Typography: Words-in-Freedom Radial Scatter

`@references/03-detailed-style-definition/typography/words-in-freedom-radial-scatter(radial_spread=0.65, max_rotation_deg=42.0, scale_variance=2.4)`

## Intent & Definition
Non-linear, expressive typographic composition that breaks orthogonal grid rows in favor of centrifugal, acoustic, and kinetic scatter. Words and onomatopoeic fragments radiate from focal anchors with variable rotation, scale leaps, and directional velocity to convey simultaneity, noise, and spatial energy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radial_spread` | normalized ratio | $0.20 - 1.00$ | `0.65` | Normalized radial dispersion relative to half-canvas extent |
| `max_rotation_deg` | degrees | $10.0 - 90.0$ | `42.0` | Maximum absolute angular tilt per scattered token |
| `scale_variance` | ratio | $1.2 - 4.0$ | `2.4` | Ratio between highest-emphasis and lowest-emphasis token size |

## Formula & Procedural Algorithm
Given focal origin $(x_0, y_0)$, half-canvas radius $R_{\max}$, token emphasis $u_i \in [0, 1]$, and pseudo-random directional phase $\psi_i \in [0, 1]$:

$$r_i = R_{\max} \cdot s_{\text{rad}} \cdot (1 - 0.65 u_i), \qquad \theta_i = (2\psi_i - 1)\cdot \theta_{\max}, \qquad f_i = f_0 \cdot V^{u_i - 0.35}$$

```text
function generate_radial_scatter_tokens(tokens, origin_x, origin_y, max_radius, f0 = 16, radial_spread = 0.65, max_rotation_deg = 42.0, scale_variance = 2.4):
  placed = []
  for i, token in enumerate(tokens):
    u = clamp(token.emphasis, 0.0, 1.0)
    psi = deterministic_hash_unit(i, token.text)
    r = max_radius * radial_spread * (1.0 - 0.65 * u)
    angle_rad = (2.0 * psi - 1.0) * deg_to_rad(max_rotation_deg)
    x = round(origin_x + r * cos(angle_rad), 1)
    y = round(origin_y + r * sin(angle_rad), 1)
    size_px = round(f0 * (scale_variance ** (u - 0.35)), 1)
    placed.append({ text: token.text, x: x, y: y, rotation_deg: round(rad_to_deg(angle_rad), 1), size_px: size_px })
  return placed
```

## Grounded References & Standards
- **Principles of Non-Linear & Kinetic Typographic Composition** (radial hierarchy, directional reading vectors, and visual acoustics).
- **W3C**, *WCAG 2.2* / *APCA* (contrast preservation across overlapping or rotated display planes).
