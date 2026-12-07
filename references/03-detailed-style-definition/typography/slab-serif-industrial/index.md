# Typography: Slab Serif Industrial

`@references/03-detailed-style-definition/typography/slab-serif-industrial(serif_weight=700, scale_ratio=1.333, leading_display=1.05)`

## Intent & Definition
Heavy, block-like slab serifs paired with sturdy grotesque or humanist sans-serif body text. Projects mechanical authority, durability, and editorial punch for hardware, engineering, journalism, and industrial-craft interfaces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `serif_weight` | weight | $500 - 900$ | `700` | Display slab-serif stroke weight |
| `scale_ratio` | ratio | $1.250 - 1.414$ | `1.333` | Modular scale ratio (perfect fourth default) |
| `leading_display` | unitless ratio | $0.95 - 1.15$ | `1.05` | Tight display leading to anchor heavy slab terminals |

## Formula & Procedural Algorithm
Given base body size $f_0$ and scale ratio $r$:

$$f_n = f_0 \cdot r^n, \qquad L(n) = \begin{cases} 1.05 & \text{if } n \ge 2 \\ 1.55 & \text{otherwise} \end{cases}$$

```text
function style_slab_industrial(n, f0 = 16, r = 1.333, wght = 700):
  size = round(f0 * (r ** n), 2)
  is_display = n >= 2
  return {
    size_px: size,
    weight: wght if is_display else 400,
    leading: 1.05 if is_display else 1.55,
    tracking_em: -0.015 if is_display else 0.0
  }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (Egyptian/slab-serif historical classification).
- **Ellen Lupton (2010)**, *Thinking with Type* (display-to-body pairing contrast).
