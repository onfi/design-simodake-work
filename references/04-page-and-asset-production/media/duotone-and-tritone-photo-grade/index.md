# Media: Duotone and Tritone Photo Grade

`@references/04-page-and-asset-production/media/duotone-and-tritone-photo-grade(shadow_hex="#141824", midtone_hex="#5A6B8C", highlight_hex="#F2EDE4", contrast_boost=1.15)`

## Intent & Definition
Maps a photograph's luminance range onto two (duotone) or three (tritone) calibrated ink stops—shadow, optional midtone, and highlight—to unify disparate imagery under a cohesive editorial palette. Preserves tonal separation while eliminating competing hue noise.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `shadow_hex` | sRGB hex | valid hex | `#141824` | Color mapped to $L = 0$ (deepest shadows) |
| `midtone_hex` | sRGB hex | valid hex or `null` | `#5A6B8C` | Optional color mapped to $L = 0.5$ (tritone mode) |
| `highlight_hex` | sRGB hex | valid hex | `#F2EDE4` | Color mapped to $L = 1$ (brightest highlights) |
| `contrast_boost` | multiplier | $0.8$–$1.5$ | `1.15` | Pre-mapping S-curve luminance contrast factor |

## Formula & Procedural Algorithm
Relative luminance $Y \in [0, 1]$ is computed from linearized sRGB channels $(R, G, B)$:
$$Y = 0.2126\,R + 0.7152\,G + 0.0722\,B$$
With contrast-adjusted $Y' = \text{clamp}\big(0.5 + \text{contrast\_boost} \cdot (Y - 0.5),\, 0,\, 1\big)$, the output color $C_{\text{out}}$ is piecewise-linearly interpolated:
$$C_{\text{out}}(Y') = \begin{cases} \text{lerp}(C_{\text{shadow}}, C_{\text{mid}}, 2Y') & Y' < 0.5 \\ \text{lerp}(C_{\text{mid}}, C_{\text{highlight}}, 2(Y' - 0.5)) & Y' \ge 0.5 \end{cases}$$

```text
function apply_tritone_grade(pixel_rgb, shadow, midtone, highlight, contrast_boost):
  Y = 0.2126 * linear(pixel_rgb.r) + 0.7152 * linear(pixel_rgb.g) + 0.0722 * linear(pixel_rgb.b)
  Yp = clamp(0.5 + contrast_boost * (Y - 0.5), 0.0, 1.0)
  if midtone == null:
    return lerp_srgb(shadow, highlight, Yp)
  if Yp < 0.5:
    return lerp_srgb(shadow, midtone, Yp * 2.0)
  return lerp_srgb(midtone, highlight, (Yp - 0.5) * 2.0)
```

## Grounded References & Standards
- **ITU-R BT.709** (relative luminance coefficients $0.2126, 0.7152, 0.0722$).
- **W3C Filter Effects Module Level 1** (`feColorMatrix` luminance-to-alpha and component transfer).
