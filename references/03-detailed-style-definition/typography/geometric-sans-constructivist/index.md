# Typography: Geometric Sans Constructivist

`@references/03-detailed-style-definition/typography/geometric-sans-constructivist(scale_ratio=1.414, tracking_caps_em=0.08, stroke_contrast=1.05)`

## Intent & Definition
Architecture-inspired typography built on compass-and-straightedge geometry—circular bowls, monolinear strokes, and triangular apexes. Pairs high-contrast scale jumps with wide-tracked uppercase subheads and stark, orthogonal grid alignment.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_ratio` | ratio | $1.333 - 1.618$ | `1.414` | Modular scale ratio (augmented fourth default) |
| `tracking_caps_em` | em | $0.05 - 0.14$ | `0.08` | Letter-spacing for uppercase structural labels |
| `stroke_contrast` | ratio | $1.00 - 1.15$ | `1.05` | Near-monolinear thick-to-thin stroke ratio |

## Formula & Procedural Algorithm
Given base size $f_0$ and augmented-fourth ratio $r = \sqrt{2} \approx 1.414$:

$$f_n = f_0 \cdot r^n, \qquad \text{tracking}(n) = \begin{cases} 0.08\text{ em} & \text{if uppercase label} \\ -0.02\text{ em} & \text{if } n \ge 3 \\ 0.00\text{ em} & \text{otherwise} \end{cases}$$

```text
function style_geometric_constructivist(n, f0 = 16, r = 1.414, is_caps_label = false):
  size = round(f0 * (r ** n), 2)
  tracking = 0.08 if is_caps_label else (-0.02 if n >= 3 else 0.0)
  leading = 1.10 if n >= 3 else 1.50
  return { size_px: size, tracking_em: tracking, leading: leading, uppercase: is_caps_label }
```

## Grounded References & Standards
- **Jan Tschichold (1928)**, *Die Neue Typographie* (asymmetric balance, geometric sans-serifs).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
