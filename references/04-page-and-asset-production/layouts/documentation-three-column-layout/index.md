# Layout: Documentation Three-Column Layout

`@references/04-page-and-asset-production/layouts/documentation-three-column-layout(tree_w=260px, prose_max_w=740px, toc_w=220px)`

## Intent & Definition
Technical reference architecture pairing a hierarchical left navigation tree, a centered readable prose column, and a sticky right-hand on-page table of contents.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tree_w` | length | $220\text{–}300\text{px}$ | `260px` | Width of the left documentation tree |
| `prose_max_w` | length | $640\text{–}820\text{px}$ | `740px` | Maximum width of the central content column |
| `toc_w` | length | $180\text{–}260\text{px}$ | `220px` | Width of the right on-page outline |

## Formula & Procedural Algorithm
$$W_{\text{prose}} = \min\left(W_{\text{max}}, W_{\text{vp}} - W_{\text{tree}} - W_{\text{toc}} - 2g\right)$$

```text
function layout_docs_three_col(W_vp, tree_w, prose_max_w, toc_w, g):
  avail = W_vp - tree_w - toc_w - 2 * g
  prose_w = clamp(avail, 320, prose_max_w)
  return (tree_w, prose_w, toc_w)
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
- **Nielsen Norman Group**, Information Architecture & Scannable Documentation.
