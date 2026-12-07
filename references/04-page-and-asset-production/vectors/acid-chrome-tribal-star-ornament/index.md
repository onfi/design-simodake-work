# Vector Asset: Liquid Metal Star Ornament

`@references/04-page-and-asset-production/vectors/acid-chrome-tribal-star-ornament(point_count=4, outer_radius=120, inner_radius=18, flare_tension=0.65)`

## Intent & Definition
A sharp, high-kurtosis astroid star ornament with concave cubic Bézier cusps and metallic specular shading. Serves as a high-contrast Y2K/futurist sparkle accent, editorial sticker, or metallic emblem.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `point_count` | integer | `4`–`12` | `4` | Number of sharp radial star spikes |
| `outer_radius` | `px` | `32`–`240` | `120` | Distance from center to each spike tip |
| `inner_radius` | `px` | `6`–`80` | `18` | Distance from center to the concave valley waist |
| `flare_tension` | ratio | `0.2`–`0.95` | `0.65` | Cubic Bézier handle pull toward center for cusp sharpness |

## Formula & Procedural Algorithm
For $N$ spikes, define tip angles $\theta_k = \frac{2\pi k}{N}$ and valley angles $\phi_k = \theta_k + \frac{\pi}{N}$. Each tip $\mathbf{T}_k = R_{\text{out}}(\cos\theta_k, \sin\theta_k)$ connects to adjacent valley $\mathbf{V}_k = R_{\text{in}}(\cos\phi_k, \sin\phi_k)$ via a cubic Bézier curve whose control points pull inward along the radial axes by tension $\tau = \text{flare\_tension}$:
$$\mathbf{h}_1 = (1 - \tau)\mathbf{T}_k + \tau \mathbf{V}_k^{\text{proj}}, \quad \mathbf{h}_2 = \tau \mathbf{c} + (1 - \tau)\mathbf{V}_k$$
A multi-stop `<linearGradient>` paired with `<feSpecularLighting>` produces crisp chrome-like specular highlights.

```text
function draw_liquid_star(cx, cy, N, r_out, r_in, tension):
  path_cmds = []
  for k in range(N):
    t_ang = (2 * PI * k) / N
    v_ang = t_ang + PI / N
    next_ang = (2 * PI * (k + 1)) / N
    tip = (cx + r_out * cos(t_ang), cy + r_out * sin(t_ang))
    val = (cx + r_in * cos(v_ang), cy + r_in * sin(v_ang))
    nxt = (cx + r_out * cos(next_ang), cy + r_out * sin(next_ang))
    if k == 0:
      path_cmds.append(f"M {tip[0]} {tip[1]}")
    c1 = lerp(tip, (cx, cy), tension)
    c2 = lerp(val, (cx, cy), tension * 0.4)
    path_cmds.append(f"C {c1[0]} {c1[1]}, {c2[0]} {c2[1]}, {val[0]} {val[1]}")
    c3 = lerp(val, (cx, cy), tension * 0.4)
    c4 = lerp(nxt, (cx, cy), tension)
    path_cmds.append(f"C {c3[0]} {c3[1]}, {c4[0]} {c4[1]}, {nxt[0]} {nxt[1]}")
  emit_path(" ".join(path_cmds) + " Z")
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<path>` cubic Bézier `C`, `<linearGradient>`).
- **W3C**, *Filter Effects Module Level 1* (`<feSpecularLighting>`, `<feGaussianBlur>`).
