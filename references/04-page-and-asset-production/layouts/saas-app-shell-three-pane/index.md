# Layout: SaaS App Shell Three-Pane

`@references/04-page-and-asset-production/layouts/saas-app-shell-three-pane(nav_w=240px, inspector_w=320px, header_h=56px)`

## Intent & Definition
Persistent application workspace dividing the viewport into a fixed navigation rail, a fluid primary canvas, and a collapsible contextual inspector pane.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `nav_w` | length | $200\text{–}280\text{px}$ | `240px` | Width of the left navigation sidebar |
| `inspector_w` | length | $260\text{–}380\text{px}$ | `320px` | Width of the right contextual inspector |
| `header_h` | length | $48\text{–}64\text{px}$ | `56px` | Height of the top utility bar |

## Formula & Procedural Algorithm
$$W_{\text{canvas}} = W_{\text{vp}} - W_{\text{nav}} - W_{\text{inspector}}, \quad H_{\text{body}} = H_{\text{vp}} - H_{\text{header}}$$

```text
function layout_three_pane_shell(W_vp, H_vp, nav_w, insp_w, head_h, insp_open):
  active_insp = insp_w if insp_open else 0
  canvas_w = max(320, W_vp - nav_w - active_insp)
  body_h = H_vp - head_h
  return (rect(0, head_h, nav_w, body_h), rect(nav_w, head_h, canvas_w, body_h), rect(nav_w + canvas_w, head_h, active_insp, body_h))
```

## Grounded References & Standards
- **Matthew Levine**, *Holy Grail Layout* (Three-Pane Application Shell).
- **W3C ARIA Landmarks**, Navigation, Main, and Complementary Regions.
