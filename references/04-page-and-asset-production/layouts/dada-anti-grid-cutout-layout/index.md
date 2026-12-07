# Layout: Dada Anti-Grid Cutout

`@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout(jitter_deg=9, scale_variance=2.8, overlap_pct=14)`

## Intent & Definition
Deliberately fragmented, anti-hierarchical collage layout combining mismatched typographic scales, clipped cutout fragments, and multi-angle micro-rotations to disrupt linear reading order and evoke tactile print-collage immediacy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `jitter_deg` | degrees | $2\text{–}18$ | `9` | Maximum absolute angular perturbation applied per cutout fragment |
| `scale_variance` | ratio | $1.5\text{–}4.5$ | `2.8` | Multiplicative spread between smallest and largest fragment type scales |
| `overlap_pct` | percent | $5\text{–}30$ | `14` | Maximum allowed bounding-box intersection ratio between adjacent fragments |

## Formula & Procedural Algorithm
$$\theta_i \in [-\theta_{\max}, \theta_{\max}], \quad S_i = S_0 \cdot v^{u_i}, \quad \text{IoU}(B_i, B_j) = \frac{|B_i \cap B_j|}{|B_i \cup B_j|} \le \frac{\text{overlap\_pct}}{100}$$

```text
function layout_anti_grid_cutouts(W, H, fragments, jitter_deg, scale_var, overlap_pct):
  placed = []
  max_iou = overlap_pct / 100.0
  for frag in fragments:
    scale = frag.base_scale * pow(scale_var, seeded_uniform(frag.id, -0.5, 0.5))
    angle = seeded_uniform(frag.id, -jitter_deg, jitter_deg)
    pos = find_slot_with_bounded_overlap(W, H, frag.size * scale, placed, max_iou)
    placed.append(cutout_node(frag, pos, scale, angle))
  return placed
```

## Grounded References & Standards
- **Avant-Garde Collage & Anti-Grid Composition**, intentional disruption of orthogonal alignment and uniform typographic hierarchy.
- **Bounding-Box Intersection (IoU) Constraints**, bounded overlap preserving legibility of core anchor glyphs.
