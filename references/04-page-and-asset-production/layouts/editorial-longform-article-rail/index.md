# Layout: Editorial Longform Article Rail

`@references/04-page-and-asset-production/layouts/editorial-longform-article-rail(measure_ch=66, rail_w=240px, rail_gap=48px)`

## Intent & Definition
Reading-optimized single-column prose measure flanked by a narrow marginalia rail for footnotes, table-of-contents anchors, or pull-quotes without breaking reading flow.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `measure_ch` | characters | $55\text{–}75$ | `66` | Optimal character count per prose line |
| `rail_w` | length | $180\text{–}280\text{px}$ | `240px` | Width of the secondary marginalia rail |
| `rail_gap` | length | $32\text{–}64\text{px}$ | `48px` | Separation between prose column and rail |

## Formula & Procedural Algorithm
$$W_{\text{total}} = W_{\text{prose}}(66\text{ch}) + g_{\text{rail}} + W_{\text{rail}}, \quad \text{margin} = \frac{W_{\text{vp}} - W_{\text{total}}}{2}$$

```text
function layout_longform_rail(W_vp, prose_px, rail_w, rail_gap):
  total_w = prose_px + rail_gap + rail_w
  x_prose = max(24, (W_vp - total_w) / 2)
  x_rail = x_prose + prose_px + rail_gap
  return (rect(x_prose, 0, prose_px, H), rect(x_rail, 0, rail_w, H))
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (45–75ch Measure).
- **Jan Tschichold**, *The Form of the Book* (Marginalia & Reading Proportions).
