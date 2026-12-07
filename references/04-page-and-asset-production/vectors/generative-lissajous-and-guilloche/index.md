# Vector Asset: Generative Lissajous and Guilloche

`@references/04-page-and-asset-production/vectors/generative-lissajous-and-guilloche(freq_x=3, freq_y=4, phase_deg=90, samples=360)`

## Intent & Definition
Parametric harmonic curves and guilloché-inspired interference patterns generated from coupled trigonometric oscillators. Used for security-style ornamental borders, mathematical hero illustrations, and ambient motion-ready vector paths.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `freq_x` | integer | `1`–`12` | `3` | Horizontal harmonic frequency $a$ |
| `freq_y` | integer | `1`–`12` | `4` | Vertical harmonic frequency $b$ |
| `phase_deg` | degrees | `0`–`180` | `90` | Phase offset $\delta$ between $x$ and $y$ oscillators |
| `samples` | integer | `120`–`720` | `360` | Number of parametric evaluation steps over $[0, 2\pi]$ |

## Formula & Procedural Algorithm
For amplitude $(A, B)$ centered at $(c_x, c_y)$ and phase $\delta = \text{phase\_deg} \cdot \frac{\pi}{180}$, the Lissajous curve is:
$$x(t) = c_x + A \sin(a t + \delta), \qquad y(t) = c_y + B \sin(b t), \qquad t \in [0, 2\pi]$$
A guilloché rosette adds radial modulation $r(t) = R_0 + R_1 \cos(k t)$ in polar coordinates.

```text
function generate_lissajous(cx, cy, A, B, freq_x, freq_y, phase_deg, samples):
  delta = deg_to_rad(phase_deg)
  points = []
  for i in range(samples + 1):
    t = (2 * PI * i) / samples
    x = cx + A * sin(freq_x * t + delta)
    y = cy + B * sin(freq_y * t)
    points.append((x, y))
  emit_closed_polyline_or_spline(points)
```

## Grounded References & Standards
- **Jules Antoine Lissajous (1857)**, *Mémoire sur l'étude optique des mouvements vibratoires* (parametric harmonic curves).
- **W3C**, *SVG 2 Specification* (`<path>`, `pathLength`).
