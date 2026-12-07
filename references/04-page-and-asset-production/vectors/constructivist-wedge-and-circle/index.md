# Vector Asset: Constructivist Wedge and Circle

`@references/04-page-and-asset-production/vectors/constructivist-wedge-and-circle(angle_deg=35, wedge_spread=24, circle_radius=80, bar_thickness=18)`

## Intent & Definition
A high-contrast geometric composition pairing a sharp diagonal wedge with a primary circular disc and orthogonal structural bar. Creates dynamic directional tension for editorial hero marks, poster-inspired callouts, and bold typographic anchors.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `angle_deg` | degrees | `-75`–`75` | `35` | Primary diagonal axis angle of the piercing wedge |
| `wedge_spread` | degrees | `8`–`45` | `24` | Apex opening angle of the triangular wedge |
| `circle_radius` | `px` | `24`–`240` | `80` | Radius of the focal circular disc |
| `bar_thickness` | `px` | `4`–`48` | `18` | Stroke/fill thickness of the counter-balancing structural bar |

## Formula & Procedural Algorithm
Let the disc center be $\mathbf{c} = (c_x, c_y)$ with radius $R = \text{circle\_radius}$. Place the wedge apex at distance $d_a = 2.4 R$ along the unit axis $\mathbf{u} = (\cos\theta, \sin\theta)$, where $\theta = \text{angle\_deg} \cdot \frac{\pi}{180}$:
$$\mathbf{p}_{\text{apex}} = \mathbf{c} - d_a \mathbf{u}$$
With half-spread $\alpha = \frac{\text{wedge\_spread}}{2} \cdot \frac{\pi}{180}$ and base reach $L = 3.2 R$, the two base vertices are:
$$\mathbf{p}_{1,2} = \mathbf{p}_{\text{apex}} + L \begin{pmatrix} \cos(\theta \pm \alpha) \\ \sin(\theta \pm \alpha) \end{pmatrix}$$
A counter-balancing rectangular bar of thickness $t = \text{bar\_thickness}$ is placed along the perpendicular unit normal $\mathbf{n} = (-\sin\theta, \cos\theta)$ passing through $\mathbf{c} + 0.55 R \mathbf{u}$.

```text
function draw_constructivist_composition(cx, cy, angle_deg, spread_deg, R, bar_t):
  theta = deg_to_rad(angle_deg)
  alpha = deg_to_rad(spread_deg * 0.5)
  ux = cos(theta); uy = sin(theta)

  apex_x = cx - 2.4 * R * ux
  apex_y = cy - 2.4 * R * uy
  L = 3.2 * R
  p1x = apex_x + L * cos(theta - alpha); p1y = apex_y + L * sin(theta - alpha)
  p2x = apex_x + L * cos(theta + alpha); p2y = apex_y + L * sin(theta + alpha)

  draw_circle(cx, cy, R)
  draw_polygon([(apex_x, apex_y), (p1x, p1y), (p2x, p2y)])
  bar_cx = cx + 0.55 * R * ux
  bar_cy = cy + 0.55 * R * uy
  draw_rotated_rect(bar_cx, bar_cy, width=2.8 * R, height=bar_t, angle_deg=angle_deg + 90)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<circle>`, `<polygon>`, `<rect>`, `transform="rotate(...)"`).
- **Euclidean Planar Geometry**, *Polar-to-Cartesian Vector Projection and Orthogonal Transformations*.
