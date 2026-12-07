# Style Deep-Dive: Futurist Kinetic Type

`@references/02-rough-visual-competition/styles/futurist-kinetic-type(contrast_floor=80, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.20, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.20, TypeRatio: 1.618, Media: 0.20, Motion: 0.80)`
- High-velocity typographic compositions that shatter horizontal baselines through radial scatter, onomatopoeic scale jumps, diagonal trajectories, and mechanical-speed rhythm.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/words-in-freedom-radial-scatter`, `@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type`, `@references/04-page-and-asset-production/motion-and-interaction/poster-radial-kinetic-burst`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `80` | Minimum luminance contrast for rotated and overlapping display glyphs |
| `radius_scale` | multiplier | $0.0$–$1.2$ | `1.0` | Corner radius multiplier (sharp `0px` mechanical edges favored) |

## Formula & Procedural Algorithm
Radial velocity scatter assigns each word token $i$ a polar angle $\theta_i$, radial distance $r_i$, and scale $s_i$ proportional to acoustic emphasis $e_i \in [0, 1]$:
$$\theta_i = \theta_0 + \Delta\theta \cdot \sin(i \cdot \phi), \quad s_i = s_{\min} \cdot (1 + e_i)^{1.618}$$

```text
function layout_kinetic_scatter(tokens, center_x, center_y, r_base = 48):
  for i, token in enumerate(tokens):
    angle = (i * 27.5) mod 360
    radius = r_base + i * 22
    scale = 1.0 + pow(token.emphasis, 1.618) * 2.4
    place_glyph_run(token.text, x = center_x + radius * cos(angle),
                    y = center_y + radius * sin(angle), rotate = angle - 15, scale = scale)
```

## Grounded References & Standards
- **Early 20th-Century Avant-Garde Typographic Manifestos**, *Words-in-Freedom & Non-Linear Page Mechanics*.
- **APCA Contrast Guidelines**, *High-Contrast Ink-on-Newsprint Legibility Under Rotation*.
