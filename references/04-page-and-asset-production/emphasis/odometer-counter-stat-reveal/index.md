# Emphasis: Odometer Counter Stat Reveal

`@references/04-page-and-asset-production/emphasis/odometer-counter-stat-reveal(duration_ms=900, min_digits=2, tabular_nums=true)`

## Intent & Definition
Animates a key numeric metric from zero (or a baseline) to its target value upon entering the viewport, using tabular numerals so digit widths remain locked and layout shift is zero.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `duration_ms` | `ms` | $500\text{–}1400$ | `900` | Total count-up duration |
| `min_digits` | integer | $1\text{–}6$ | `2` | Minimum zero-padded or reserved digit slots |
| `tabular_nums` | boolean | `true`/`false` | `true` | Enforces monospaced figure widths |

## Formula & Procedural Algorithm
The displayed value $V(t)$ interpolates from $V_0$ to $V_{\text{target}}$ with an ease-out curve:
$$V(t) = \text{round}\!\left(V_0 + (V_{\text{target}} - V_0) \cdot \left(1 - \left(1 - \frac{t}{T_{\text{dur}}}\right)^3\right)\right)$$

```text
function animate_odometer_stat(target_val, duration_ms = 900):
  set_font_feature("tnum")
  if prefers_reduced_motion():
    render_value(target_val); return
  for t in 0..duration_ms:
    p = 1 - pow(1 - t / duration_ms, 3)
    render_value(round(target_val * p))
```

## Grounded References & Standards
- **W3C**, *CSS Fonts Module Level 4* (`font-variant-numeric: tabular-nums` to prevent horizontal jitter).
- **W3C**, *CLS (Cumulative Layout Shift)* (Zero layout shift during numeric transitions).
