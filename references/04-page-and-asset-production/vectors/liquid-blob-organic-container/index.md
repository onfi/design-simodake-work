# Vector Asset: Liquid Blob Organic Container

`@references/04-page-and-asset-production/vectors/liquid-blob-organic-container(base_radius=120, harmonic_count=4, irregularity=0.18, seed=42)`

## Intent & Definition
A smooth, $C^1$-continuous closed organic silhouette generated from polar Fourier harmonics and Catmull-Rom-to-Bézier spline conversion. Ideal for fluid media masks, portrait frames, and ambient background shapes.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `base_radius` | `px` | `32`–`320` | `120` | Mean radius of the organic container |
| `harmonic_count` | integer | `2`–`8` | `4` | Number of superimposed polar cosine harmonics |
| `irregularity` | ratio | `0.04`–`0.35` | `0.18` | Maximum relative radial perturbation amplitude |
| `seed` | integer | `1`–`9999` | `42` | Deterministic seed for harmonic phase offsets |

## Formula & Procedural Algorithm
Sample $N$ vertices around $\theta_i = \frac{2\pi i}{N}$ using a truncated polar Fourier series:
$$r(\theta_i) = R_0 \left(1 + \sum_{k=2}^{H+1} \frac{\epsilon}{k - 1} \cos(k\theta_i + \phi_k)\right)$$
Convert the closed cyclic point list $\{\mathbf{p}_0, \dots, \mathbf{p}_{N-1}\}$ into cubic Bézier segments $(\mathbf{p}_i, \mathbf{c}_{1,i}, \mathbf{c}_{2,i}, \mathbf{p}_{i+1})$ using centripetal/uniform Catmull-Rom tangents:
$$\mathbf{c}_{1,i} = \mathbf{p}_i + \frac{\mathbf{p}_{i+1} - \mathbf{p}_{i-1}}{6}, \quad \mathbf{c}_{2,i} = \mathbf{p}_{i+1} - \frac{\mathbf{p}_{i+2} - \mathbf{p}_i}{6}$$

```text
function generate_liquid_blob(cx, cy, R0, H, irreg, seed, N=12):
  phases = deterministic_phases(seed, H)
  pts = []
  for i in range(N):
    theta = (2 * PI * i) / N
    r = R0 * (1 + sum((irreg / (k + 1)) * cos((k + 2) * theta + phases[k]) for k in range(H)))
    pts.append((cx + r * cos(theta), cy + r * sin(theta)))

  d = f"M {pts[0][0]} {pts[0][1]}"
  for i in range(N):
    p0 = pts[(i - 1) % N]; p1 = pts[i]
    p2 = pts[(i + 1) % N]; p3 = pts[(i + 2) % N]
    c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
    c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
    d += f" C {c1[0]} {c1[1]}, {c2[0]} {c2[1]}, {p2[0]} {p2[1]}"
  emit_path(d + " Z")
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<path>` closed cubic Bézier `C` / `Z`, `<clipPath>`).
- **Polar Fourier Synthesis & Catmull-Rom Splines**, *Closed $C^1$ Cubic Bézier Interpolation*.
