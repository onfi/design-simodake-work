# Vector Asset: Halftone Radial Starburst

`@references/04-page-and-asset-production/vectors/halftone-radial-starburst-burst(spike_count=20, inner_radius=60, outer_radius=180, dot_layers=4)`

## Intent & Definition
A high-impact radial starburst polygon paired with concentric rings of area-decayed halftone dots around its perimeter. Ideal for callout badges, promotional seals, and energetic focal accents.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `spike_count` | integer | `8`–`48` | `20` | Number of outer starburst points |
| `inner_radius` | `px` | `20`–`150` | `60` | Radius of the inner valley vertices |
| `outer_radius` | `px` | `48`–`320` | `180` | Radius of the outer spike tips |
| `dot_layers` | integer | `1`–`8` | `4` | Number of concentric halftone dot rings outside the burst |

## Formula & Procedural Algorithm
The starburst polygon alternates $2 N_s$ vertices at angles $\theta_k = \frac{\pi k}{N_s}$ with radii:
$$r_k = \begin{cases} R_{\text{out}} (1 + \epsilon_k) & k \text{ even} \\ R_{\text{in}} (1 + \epsilon_k) & k \text{ odd} \end{cases}$$
where $\epsilon_k \in [-0.08, 0.08]$ is an optional deterministic jitter. Outside $R_{\text{out}}$, concentric rings $m \in \{1, \dots, N_d\}$ at radius $R_m = R_{\text{out}} + m \cdot s$ place dots with staggered angular phase $\frac{\pi}{N_s}(m \bmod 2)$ and radius $r_{\text{dot}}(m) = r_0 \sqrt{1 - \frac{m - 1}{N_d}}$.

```text
function draw_halftone_starburst(cx, cy, spikes, r_in, r_out, dot_layers):
  pts = []
  for k in range(2 * spikes):
    theta = (PI * k) / spikes
    r = r_out if (k % 2 == 0) else r_in
    pts.append((cx + r * cos(theta), cy + r * sin(theta)))
  draw_polygon(pts)

  ring_step = (r_out - r_in) * 0.16
  for m in range(1, dot_layers + 1):
    rm = r_out + m * ring_step
    dot_r = max(0.8, 4.5 * sqrt(1 - (m - 1) / dot_layers))
    phase = (PI / spikes) * (m % 2)
    for j in range(spikes * 2):
      a = (PI * j) / spikes + phase
      draw_circle(cx + rm * cos(a), cy + rm * sin(a), dot_r)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<polygon>`, `<circle>`).
- **Digital Halftoning**, *Area-Proportional Dot Radius Decay ($\sqrt{t}$ Tone Curve)*.
