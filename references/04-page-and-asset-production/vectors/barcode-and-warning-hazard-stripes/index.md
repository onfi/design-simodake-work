# Vector Asset: Barcode and Warning Hazard Stripes

`@references/04-page-and-asset-production/vectors/barcode-and-warning-hazard-stripes(stripe_angle=45, stripe_pitch=24, duty_cycle=0.5, bar_modules=32)`

## Intent & Definition
Industrial utility motifs combining seamlessly tiled diagonal hazard stripes with deterministic variable-width 1D barcode strips. Communicates technical metadata, caution boundaries, and utilitarian packaging structure.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stripe_angle` | degrees | `15`–`75` | `45` | Inclination angle of diagonal warning stripes |
| `stripe_pitch` | `px` | `8`–`64` | `24` | Perpendicular repeat period of one dark+light stripe pair |
| `duty_cycle` | ratio | `0.2`–`0.8` | `0.5` | Fraction of the pitch occupied by the foreground stripe |
| `bar_modules` | integer | `12`–`64` | `32` | Number of discrete module widths in the 1D barcode strip |

## Formula & Procedural Algorithm
For diagonal hazard stripes of pitch $p$ and angle $\theta$, a `<pattern>` tile of width $p / \sin\theta$ and height $p / \cos\theta$ (or a square tile of size $p\sqrt{2}$ at $45^\circ$ with `patternTransform="rotate(theta)"`) renders a single stripe band of width $w = d \cdot p$:
$$\text{stripe}(u) = \mathbb{1}\!\left[\operatorname{frac}\!\left(\frac{u}{p}\right) < d\right], \quad u = x\cos\theta + y\sin\theta$$
For the 1D barcode, a deterministic integer sequence of run widths $m_k \in \{1, 2, 3, 4\}$ alternates between bar (odd $k$) and space (even $k$), scaled by unit module width $u_b = W_{\text{bar}} / \sum m_k$.

```text
function draw_hazard_and_barcode(pitch, angle_deg, duty, modules, bar_w, bar_h):
  emit_pattern(id="hazard", width=pitch, height=pitch, transform=f"rotate({angle_deg})")
    draw_rect(0, 0, pitch * duty, pitch)

  widths = deterministic_bar_sequence(modules)
  unit_w = bar_w / sum(widths)
  x = 0
  for idx, m in enumerate(widths):
    w = m * unit_w
    if idx % 2 == 0:
      draw_rect(x, 0, w, bar_h)
    x += w
```

## Grounded References & Standards
- **ISO/IEC 15417 / 15420**, *Linear Barcode Symbology Module & Quiet-Zone Geometry*.
- **W3C**, *SVG 2 Specification* (`<pattern patternTransform="rotate(...)">`, `shape-rendering="crispEdges"`).
