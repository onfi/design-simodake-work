# Spacing & Grid: Fluid Clamp Spacing Tokens

`@references/03-detailed-style-definition/spacing-and-grid-systems/fluid-clamp-spacing-tokens(...)`

## Intent & Definition
A continuous, breakpoint-free spacing system that interpolates linearly between a minimum mobile value and a maximum desktop value as a function of viewport width. Rather than abrupt step-changes at discrete media-query thresholds, fluid tokens maintain proportional spatial harmony across every intermediate screen size.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Minimum Value** | $y_{\min}$ | e.g., $16\text{ px}$ | Lower bound at minimum viewport width |
| **Maximum Value** | $y_{\max}$ | e.g., $48\text{ px}$ | Upper bound at maximum viewport width |
| **Min Viewport** | $v_{\min}$ | $320\text{ px} - 375\text{ px}$ | Viewport width where scaling begins |
| **Max Viewport** | $v_{\max}$ | $1280\text{ px} - 1440\text{ px}$ | Viewport width where scaling saturates |

## Formula & Procedural Algorithm

Linear interpolation slope $m$ and intercept $b$ for viewport width $v$:
$$m = \frac{y_{\max} - y_{\min}}{v_{\max} - v_{\min}}, \qquad b = y_{\min} - m \cdot v_{\min}$$
$$y(v) = \min\Big(y_{\max},\ \max\big(y_{\min},\ m \cdot v + b\big)\Big)$$

```text
function fluid_space(viewport_w, y_min, y_max, v_min, v_max):
  if viewport_w <= v_min: return y_min
  if viewport_w >= v_max: return y_max
  t = (viewport_w - v_min) / (v_max - v_min)
  return y_min + t * (y_max - y_min)
```

## Grounded References & Standards
- **Fluid Responsive Scaling**: Continuous linear interpolation bounded by minimum and maximum clamps.
- **Proportional Viewport Adaptation**: Eliminating jarring layout jumps between device classes.
