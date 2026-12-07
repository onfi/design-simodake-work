# Illustration: Low-Poly Faceted Geometry

`@references/04-page-and-asset-production/illustrations/low-poly-faceted-geometry(scale_factor=1.0, contrast_floor=75, facet_count=48)`

## Intent & Definition
Triangulated, flat-shaded 3D meshes and 2D Delaunay-tessellated forms where each planar facet receives a distinct, quantized luminance value. Ideal for abstract data landscapes, geometric terrain, and crisp modern hero backgrounds.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `facet_count` | triangles | $16\text{–}256$ | `48` | Target triangle budget for surface tessellation |

## Formula & Procedural Algorithm
Each triangle $T_i$ with vertices $(v_a, v_b, v_c)$ computes a constant face normal $\mathbf{n}_i = \frac{(v_b - v_a) \times (v_c - v_a)}{\|(v_b - v_a) \times (v_c - v_a)\|}$ and flat-shades the entire facet by $L_i = \max(0.15, \mathbf{n}_i \cdot \mathbf{l})$.

```text
function render_low_poly(mesh, light_dir, palette):
  for tri in mesh.triangles:
    n = normalize(cross(tri.b - tri.a, tri.c - tri.a))
    intensity = max(0.15, dot(n, light_dir))
    color = quantize_ramp(palette, intensity)
    draw_polygon([tri.a, tri.b, tri.c], fill = color, stroke = color, width = 0.5)
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`<polygon>`, `shape-rendering="crispEdges"`).
- **Delaunay (1934)**, *Sur la sphère vide* (Delaunay triangulation for planar facet generation).
