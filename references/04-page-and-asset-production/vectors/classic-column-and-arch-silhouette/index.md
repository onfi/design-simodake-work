# Vector Asset: Classic Column and Arch Silhouette

`@references/04-page-and-asset-production/vectors/classic-column-and-arch-silhouette(arch_span=160, column_height=220, flute_count=5, capital_ratio=0.14)`

## Intent & Definition
An architectural vector elevation combining a proportional semicircular arch, classical capital molding, and fluted column shafts with subtle entasis taper. Grounds editorial layouts, institutional headers, and architectural framing motifs.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `arch_span` | `px` | `64`–`360` | `160` | Inner clear span width of the semicircular arch |
| `column_height` | `px` | `96`–`480` | `220` | Vertical height of the supporting column shaft and capital |
| `flute_count` | integer | `3`–`9` | `5` | Number of vertical fluting channels per column face |
| `capital_ratio` | ratio | `0.08`–`0.24` | `0.14` | Fraction of column height allocated to the capital and abacus |

## Formula & Procedural Algorithm
Let inner arch radius be $R = \frac{1}{2}\text{arch\_span}$ and column base width $D = 0.22 \cdot \text{arch\_span}$. The column shaft tapers upward from $y = 0$ (base) to $y = H_s = (1 - c_r) H$ using classical parabolic entasis:
$$w(y) = D \left(1 - \eta \left(\frac{y}{H_s}\right)^2\right), \quad \eta \approx 0.12$$
Flute grooves $j \in \{1, \dots, N_f\}$ sit at normalized horizontal offsets $u_j = -\frac{1}{2} + \frac{j}{N_f + 1}$ scaled by $w(y)$ at both base and neck. The arch crown joins left and right capitals with inner arc radius $R$ and outer extrados radius $R + 0.9 D$.

```text
function draw_column_and_arch(cx, base_y, span, col_h, flutes, cap_ratio):
  R = span * 0.5
  D = span * 0.22
  cap_h = col_h * cap_ratio
  shaft_h = col_h - cap_h
  spring_y = base_y - col_h

  draw_semicircular_arch(cx, spring_y, r_inner=R, r_outer=R + 0.9 * D)
  for side in (-1, 1):
    col_x = cx + side * (R + 0.45 * D)
    draw_entasis_shaft(col_x, base_y, shaft_h, D, taper=0.12, flutes=flutes)
    draw_capital_block(col_x, spring_y, cap_h, width=D * 1.35)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<path>` elliptical arc `A`, `<rect>`, `<line>`).
- **Classical Architectural Proportion**, *Modular Diameter Ratios and Parabolic Entasis Taper*.
