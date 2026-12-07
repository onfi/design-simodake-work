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
On the normalized canvas $\Omega = [0, 1]^2$, each cutout fragment $R_{\text{base}, i} \subset \Omega$ with local centroid $\mathbf{c}_i$ undergoes a similarity transform with scale $\lambda_i = v^{u_i}$ and rotation $\theta_i \in [-\theta_{\max}, \theta_{\max}]$:
$$R'_i = \lambda_i \mathbf{R}(\theta_i)(R_{\text{base}, i} - \mathbf{c}_i) + \mathbf{c}_i + \mathbf{t}_i \subset \Omega, \quad \mu(R'_i) = \lambda_i^2 \mu(R_{\text{base}, i})$$
subject to bounded pairwise overlap $\operatorname{IoU}(R'_i, R'_j) = \frac{\mu(R'_i \cap R'_j)}{\mu(R'_i \cup R'_j)} \le \frac{\text{overlap\_pct}}{100}$.

```text
function layout_anti_grid_cutouts(W, H, fragments, jitter_deg, scale_var, overlap_pct):
  placed = []
  max_iou = overlap_pct / 100.0
  for frag in fragments:
    scale = pow(scale_var, seeded_uniform(frag.id, -0.5, 0.5))
    theta = deg_to_rad(seeded_uniform(frag.id, -jitter_deg, jitter_deg))
    R_base = omega_rect(0, frag.w / W, 0, frag.h / H)
    t = find_slot_with_bounded_iou(R_base, scale, theta, placed, max_iou)
    R_prime = similarity_transform(R_base, scale, theta, t)
    placed.append(R_prime)
  return placed
```

## Grounded References & Standards
- **Avant-Garde Collage & Anti-Grid Composition**, intentional disruption of orthogonal alignment and uniform typographic hierarchy.
- **Bounding-Box Intersection (IoU) Constraints**, bounded overlap preserving legibility of core anchor glyphs.
