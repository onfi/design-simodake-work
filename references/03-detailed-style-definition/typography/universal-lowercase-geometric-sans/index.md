# Typography: Universal Lowercase Geometric Sans

`@references/03-detailed-style-definition/typography/universal-lowercase-geometric-sans(case_mode=lowercase, stroke_uniformity=0.96, tracking_em=0.02)`

## Intent & Definition
Modernist, single-alphabet geometric sans-serif system built exclusively in lowercase (or unicase) using pure circular bowls, straight verticals, and near-monolinear stroke weight. Eliminates the dual-case hierarchy in favor of rationalist clarity, rhythmic uniformity, and radical typographic economy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `case_mode` | enum | `lowercase` \| `unicase` | `lowercase` | Single-case normalization mode |
| `stroke_uniformity` | $w_{\min} / w_{\max}$ | $0.88 - 1.00$ | `0.96` | Ratio of thinnest to thickest stroke for monolinear geometry |
| `tracking_em` | em | $0.00 - 0.05$ | `0.02` | Slight positive tracking to keep circular counters open |

## Formula & Procedural Algorithm
Given body or display size $f_0$ and circular bowl radius $R_{\text{bowl}} = \frac{1}{2} h_x$:

$$w_{\text{stroke}} = f_0 \cdot 0.095, \qquad w_{\min} \ge w_{\text{stroke}} \cdot \rho_{\text{uni}}, \qquad \text{output}(T) = \text{to\_lowercase}(T)$$

```text
function configure_universal_lowercase_sans(f0 = 20, case_mode = "lowercase", stroke_uniformity = 0.96, tracking_em = 0.02):
  stroke_px = round(f0 * 0.095, 2)
  min_stroke_px = round(stroke_px * clamp(stroke_uniformity, 0.88, 1.00), 2)
  return { size_px: f0, case_mode: case_mode, stroke_px: stroke_px, min_stroke_px: min_stroke_px, tracking_em: tracking_em, leading: 1.35 }
```

## Grounded References & Standards
- **Single-Alphabet Geometric Modernism** (elementary circle-and-line construction and unicase economy).
- **W3C**, *CSS Text Module Level 3* (`text-transform: lowercase` and open-counter tracking).
