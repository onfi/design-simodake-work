# Color System: Adaptive Light-Dark Inversion

`@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion(light_bg=0.98, dark_bg=0.13)`

## Intent & Definition
Defines a symmetric, polarity-aware lightness inversion mapping between light mode and dark mode, compensating for simultaneous contrast and halation by adjusting chroma and surface elevation steps.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `light_bg` | OKLCH $L$ | $0.95\text{–}0.99$ | `0.98` | Base canvas lightness in light mode |
| `dark_bg` | OKLCH $L$ | $0.10\text{–}0.16$ | `0.13` | Base canvas lightness in dark mode |

## Formula & Procedural Algorithm
Lightness is inverted around the perceptual midpoint $L_{\text{mid}} \approx 0.55$, while dark-mode chroma is attenuated by $0.85\times$ to prevent halation:
$$L_{\text{dark}} = \text{clamp}(1.10 - L_{\text{light}}, 0.12, 0.94), \qquad C_{\text{dark}} = 0.85 \cdot C_{\text{light}}$$

```text
function invert_to_dark_mode(token_light):
  L_dark = clamp(1.10 - token_light.L, 0.12, 0.94)
  C_dark = token_light.C * 0.85
  return oklch(L_dark, C_dark, token_light.h)
```

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* polarity-aware contrast asymmetry.
- **W3C**, *CSS Color Module Level 5* (`light-dark()` functional notation).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* lightness inversion.
