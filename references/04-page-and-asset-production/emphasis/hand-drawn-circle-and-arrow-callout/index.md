# Emphasis: Hand-Drawn Circle and Arrow Callout

`@references/04-page-and-asset-production/emphasis/hand-drawn-circle-and-arrow-callout(stroke_width=2, curve_sag=24, arrow_gap=8)`

## Intent & Definition
Pairs an organic, slightly irregular vector loop or curved directional arrow with a short annotation label to guide user gaze directly toward a primary CTA, form field, or pricing toggle.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stroke_width` | `px` | $1.5\text{–}3.5$ | `2` | Vector path stroke weight |
| `curve_sag` | `px` | $12\text{–}40$ | `24` | Quadratic Bezier control-point offset |
| `arrow_gap` | `px` | $4\text{–}16$ | `8` | Clearance between arrowhead tip and target |

## Formula & Procedural Algorithm
A quadratic Bezier curve connects the annotation anchor $P_0$ to the target edge $P_2$ via control point $P_1$:
$$B(t) = (1-t)^2 P_0 + 2(1-t)t P_1 + t^2 P_2, \quad P_1 = \frac{P_0 + P_2}{2} - (0, \Delta_{\text{sag}})$$

```text
function draw_callout_arrow(label_pt, target_rect, sag = 24, gap = 8):
  end_pt = (target_rect.x - gap, target_rect.y + target_rect.h / 2)
  ctrl_pt = ((label_pt.x + end_pt.x) / 2, label_pt.y - sag)
  draw_quadratic_bezier(label_pt, ctrl_pt, end_pt, stroke_w = 2, arrowhead = true)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Directional cues and visual hierarchy).
- **W3C**, *SVG 2 Path Specification* (Quadratic Bezier `Q` commands and marker arrowheads).
