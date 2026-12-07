# Vector Asset: Thick Geometric Rule Dividers

`@references/04-page-and-asset-production/vectors/thick-geometric-rule-dividers(stroke_weight=6, double_gap=4, notch_size=8, alignment=0.5)`

## Intent & Definition
Architectural editorial dividers composed of heavy primary rules, compound hairline pairings, chamfered end-notches, and central geometric medallions. Establishes clear typographic hierarchy and structural sectioning in editorial layouts.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stroke_weight` | `px` | `2`–`16` | `6` | Thickness of the primary heavy rule |
| `double_gap` | `px` | `2`–`12` | `4` | Vertical separation between primary rule and secondary hairline |
| `notch_size` | `px` | `0`–`24` | `8` | Chamfer or step length at rule terminals |
| `alignment` | normalized | `0.0`–`1.0` | `0.5` | Normalized horizontal position of the central ornament |

## Formula & Procedural Algorithm
Given total span $L$ and ornament gap $g_o = 2.5 \cdot w_1$ centered at $x_c = a \cdot L$, the primary rule splits into left $[0, x_c - g_o/2]$ and right $[x_c + g_o/2, L]$ segments of height $w_1 = \text{stroke\_weight}$. A secondary hairline of thickness $w_2 = \max(1, 0.25 w_1)$ sits at vertical offset $y_2 = w_1 + \text{double\_gap}$. Terminal chamfers clip corners at $45^\circ$ by $\Delta = \min(\text{notch\_size}, w_1)$.

```text
function draw_geometric_divider(L, w1, gap, notch, align):
  xc = align * L
  ornament_r = w1 * 0.9
  clear_half = ornament_r + w1
  w2 = max(1, round(w1 * 0.25))

  draw_chamfered_bar(0, 0, xc - clear_half, w1, notch)
  draw_chamfered_bar(xc + clear_half, 0, L - (xc + clear_half), w1, notch)
  draw_rect(0, w1 + gap, L, w2)
  draw_diamond(xc, w1 * 0.5, ornament_r)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<rect>`, `<polygon>`, `<line>`).
- **Swiss & Editorial Grid Systems**, *Compound Rule Hierarchy and Proportional Stroke Ratios*.
