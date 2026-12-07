# Vector Asset: Custom Icon Optical Grid (24px)

`@references/04-page-and-asset-production/vectors/custom-icon-optical-grid-24px(grid_size=24, live_area=20, stroke_width=1.75, corner_radius=2)`

## Intent & Definition
A standardized $24 \times 24$ optical keyline template for authoring cohesive custom UI icon sets. Enforces consistent stroke weight, live-area padding, and optical volume parity across square, circular, and diagonal silhouettes.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `grid_size` | `px` | `16`–`32` | `24` | Nominal square viewBox dimension |
| `live_area` | `px` | `14`–`22` | `20` | Safe inner bounding box ($2\text{px}$ trim on each side) |
| `stroke_width` | `px` | `1.25`–`2.25` | `1.75` | Uniform icon stroke thickness |
| `corner_radius` | `px` | `0`–`4` | `2` | Standard outer corner radius for rectangular primitives |

## Formula & Procedural Algorithm
To equalize perceived visual weight across a $24 \times 24$ canvas with $2\text{px}$ trim ($20 \times 20$ live area):
- **Circle keyline**: diameter $D = 20\text{px}$ ($r = 10\text{px}$)
- **Square keyline**: side $S = 18\text{px}$ (area $324\text{px}^2 \approx \pi \cdot 10^2 = 314.16\text{px}^2$)
- **Vertical / Horizontal rectangles**: $16 \times 20\text{px}$ and $20 \times 16\text{px}$

```text
function emit_optical_keylines_24px(grid_size=24):
  c = grid_size * 0.5
  draw_rect(2, 2, 20, 20, role="live_area")
  draw_circle(c, c, 10, role="circle_keyline")
  draw_rect(c - 9, c - 9, 18, 18, rx=2, role="square_keyline")
  draw_rect(c - 8, c - 10, 16, 20, rx=2, role="vertical_keyline")
  draw_rect(c - 10, c - 8, 20, 16, rx=2, role="horizontal_keyline")
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`viewBox="0 0 24 24"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
- **ISO/IEC 11581**, *Information technology — User interface icons* (optical balance and grid alignment principles).
