# Motion & Interaction: Variable Font Continuous Morph

`@references/04-page-and-asset-production/motion-and-interaction/variable-font-continuous-morph(variable axes, continuous interpolation, weight width slant)`

## Intent & Definition
Continuously interpolates OpenType variable font variation axes (such as weight `wght`, width `wdth`, optical size `opsz`, or slant `slnt`) in response to time, scroll progress, or pointer proximity without swapping font files or triggering text reflow shocks.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `axis_tag` | `string` | `"wght"` | Four-character OpenType variation axis identifier. |
| `axis_min` | `float` | `300.0` | Lower bound of the target variation axis. |
| `axis_max` | `float` | `800.0` | Upper bound of the target variation axis. |
| `smoothing_tau_ms` | `float` | `120.0` | Exponential smoothing time constant for input-driven axis changes. |

## Formula & Procedural Algorithm
Normalized driver signal $u(t) \in [0, 1]$ maps linearly or via eased curve $E(u)$ to the axis value $v(t) = v_{\min} + (v_{\max} - v_{\min}) \cdot E(u(t))$, damped with exponential smoothing $v_{\text{out}} \leftarrow v_{\text{out}} + \left(1 - e^{-\Delta t / \tau}\right)(v(t) - v_{\text{out}})$.

```text
read normalized input u in [0, 1] from pointer distance, scroll progress, or phase oscillator
if prefers_reduced_motion:
  snap axis value directly to static resting target
else:
  target_val = axis_min + (axis_max - axis_min) * ease(u)
  current_val += (1 - exp(-delta_t / smoothing_tau_ms)) * (target_val - current_val)
  set font-variation-settings for axis_tag to round(current_val, 2)
```

## Grounded References & Standards
- W3C CSS Fonts Module Level 4 (`font-variation-settings` and OpenType Variable Fonts specification).
- WCAG 2.2 Success Criterion 1.4.4 (Resize Text) & 2.3.3 (Animation from Interactions).
