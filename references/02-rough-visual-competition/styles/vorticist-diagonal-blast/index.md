# Style Deep-Dive: Vorticist Diagonal Blast

`@references/02-rough-visual-competition/styles/vorticist-diagonal-blast(contrast_floor=85, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 3px solid, Shadow: 0px, Chroma: 0.22, TypeRatio: 1.618, Media: 0.25, Motion: 0.55)`
- Sharp, angular compositions built from acute triangular wedges, razor-like diagonal rays, and heavy uppercase polemic banners intersecting at a central structural vortex.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/spacing-and-grid-systems/vorticist-acute-wedge-grid`, `@references/03-detailed-style-definition/typography/uppercase-italic-polemic-banner`, `@references/04-page-and-asset-production/vectors/vorticist-razor-diagonal-rays`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `85` | Minimum luminance contrast between heavy black/vermilion wedges and ground |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` acute vertices) |

## Formula & Procedural Algorithm
Acute wedge vectors converge toward a focal vortex $(x_v, y_v)$ with angular apertures $\alpha_k \in [12^\circ, 38^\circ]$ and heavy rule thickness $b \ge 3\text{ px}$:
$$\vec{w}_k = \begin{bmatrix} \cos(\theta_k) \\ \sin(\theta_k) \end{bmatrix}, \quad \alpha_k = |\theta_{k+1} - \theta_k| \le 38^\circ$$

```text
function compose_vorticist_vortex(w, h, vx = 0.42, vy = 0.48, ray_count = 7):
  origin = (w * vx, h * vy)
  for k in 0 .. ray_count - 1:
    angle_a = k * 34 - 18
    angle_b = angle_a + (14 + (k mod 3) * 8)
    draw_acute_wedge(origin, angle_a, angle_b, fill = (k mod 2 == 0) ? "#111111" : "#D62828")
  place_polemic_banner(text = "PRIMARY_HEADLINE", angle = -24, uppercase = true, weight = 900)
```

## Grounded References & Standards
- **Early Modernist Geometric Abstraction**, *Machine-Age Angularity & Vortex Composition*.
- **W3C WCAG 2.2 / APCA**, *Heavy Display Type Contrast Over Diagonal Geometric Grounds*.
