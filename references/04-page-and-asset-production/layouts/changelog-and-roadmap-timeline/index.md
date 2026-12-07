# Layout: Changelog and Roadmap Timeline

`@references/04-page-and-asset-production/layouts/changelog-and-roadmap-timeline(spine_x=180px, node_r=6px, entry_gap=48px)`

## Intent & Definition
Chronological vertical spine anchoring dated release badges on the left with structured release notes, media previews, and status tags on the right.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `spine_x` | length | $120\text{–}240\text{px}$ | `180px` | Horizontal offset of the vertical timeline axis |
| `node_r` | length | $4\text{–}8\text{px}$ | `6px` | Radius of each chronological milestone marker |
| `entry_gap` | length | $32\text{–}64\text{px}$ | `48px` | Vertical spacing between consecutive releases |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, let $u_s = x_{\text{spine}} / W$, $\tilde{g} = g_{\text{entry}} / H$, and $y_i = \sum_{k=0}^{i-1} (h_k + \tilde{g})$. Each release entry defines:
$$R_{\text{date}, i} = [0,\, u_s - \delta_l] \times [y_i,\, y_i + h_d] \subset \Omega, \quad R_{\text{body}, i} = [u_s + \delta_r,\, 1] \times [y_i,\, y_i + h_i] \subset \Omega$$
with milestone node $\mathbf{p}_i(\theta) = \bigl(u_s,\, y_i + \tfrac{h_d}{2}\bigr) + \bigl(\tfrac{r}{W}\cos\theta,\, \tfrac{r}{H}\sin\theta\bigr)$ for $\theta \in [0, 2\pi)$, and area measures $\mu(R_{\text{date}, i}) = (u_s - \delta_l)h_d$ and $\mu(R_{\text{body}, i}) = (1 - u_s - \delta_r)h_i$.

```text
function layout_timeline(W, H, entries, spine_x, node_r, entry_gap):
  us = spine_x / W
  dl = 24 / W
  dr = 32 / W
  hd = 24 / H
  y = 0.0
  nodes = []
  for entry in entries:
    hi = entry.height / H
    date_box = omega_rect(0, us - dl, y, y + hd)
    node_center = (us, y + hd / 2)
    body_box = omega_rect(us + dr, 1.0, y, y + hi)
    nodes.append((date_box, node_center, node_r, body_box))
    y += hi + entry_gap / H
  return nodes
```

## Grounded References & Standards
- **Edward Tufte (1983)**, *The Visual Display of Quantitative Information* (Chronological Axes).
- **Keep a Changelog (v1.1.0)**, Structured Release Note Taxonomy.
