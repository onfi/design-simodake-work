# Spacing & Grid: Broken Deconstructed Overlap Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid(cols=12, max_offset=48px, z_layers=3)`

## Intent & Definition
An expressive, post-modular grid that begins with a regular Cartesian lattice and applies bounded, intentional dislocations—local $(x, y)$ track shifts, controlled $z$-plane overlaps, and partial bleed breaks. By constraining disruptions to quantized multiples of the base unit, the layout achieves experimental collage tension without collapsing into unreadable chaos.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Base Column Count** | $N$ | $8 - 12$ | Underlying reference lattice before dislocation |
| **Quantized Offset Bound** | $\Delta_{\max}$ | $16\text{ px} - 64\text{ px}$ | Maximum horizontal/vertical displacement from lattice |
| **Z-Plane Layer Count** | $L_z$ | $2 - 4$ | Overlapping depth strata for typographic/media collision |
| **Overlap Margin** | $\Omega_{\text{cap}}$ | $\le 25\%$ of element area | Safe overlap ceiling preserving legibility of underlying text |

## Formula & Procedural Algorithm

Dislocated element origin $(x'_i, y'_i)$ from reference lattice cell $(x_i, y_i)$ with quantized step $u = 8\text{ px}$ and displacement vector $(d_x, d_y)$:
$$x'_i = x_i + u \cdot \text{round}\!\left(\frac{d_x}{u}\right), \qquad y'_i = y_i + u \cdot \text{round}\!\left(\frac{d_y}{u}\right), \qquad |d_x|, |d_y| \le \Delta_{\max}$$

Overlap area ratio guard between foreground frame $A$ and background text frame $B$:
$$\frac{\text{Area}(A \cap B)}{\text{Area}(B)} \le \Omega_{\text{cap}}$$

```text
function compute_deconstructed_overlap_grid(cells, base_unit, max_offset, overlap_cap):
  placed = []
  for idx, cell in enumerate(cells):
    dx = clamp(cell.raw_dx, -max_offset, max_offset)
    dy = clamp(cell.raw_dy, -max_offset, max_offset)
    qx = round(dx / base_unit) * base_unit
    qy = round(dy / base_unit) * base_unit
    candidate = {
      x: cell.x + qx,
      y: cell.y + qy,
      w: cell.w,
      h: cell.h,
      z: cell.layer
    }
    assert max_text_overlap_ratio(candidate, placed) <= overlap_cap
    placed.append(candidate)
  return placed
```

## Grounded References & Standards
- **Deconstructivist Editorial Typography**: Controlled lattice dislocation, layered $z$-plane collisions, and quantized bleed breaks.
- **Legibility Overlap Guard**: Bounded occlusion ceiling ($\le 25\%$) protecting readable text regions.
