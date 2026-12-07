# Media: Device Mockup Studio Framing

`@references/04-page-and-asset-production/media/device-mockup-studio-framing(chassis_type="desktop-window", bezel_px=12, perspective_deg=0, studio_shadow=true)`

## Intent & Definition
Frames UI screenshots, interactive prototypes, or product captures inside clean, neutral hardware bezels or minimal studio window chrome. Grounds digital interfaces in physical or editorial space without distracting brand logos or skeuomorphic clutter.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `chassis_type` | enum | `"desktop-window"`, `"tablet"`, `"handset"`, `"headless-glass"` | `"desktop-window"` | Neutral geometric enclosure style |
| `bezel_px` | pixels | $4$–$24$ | `12` | Uniform bezel or window-frame thickness |
| `perspective_deg` | degrees | $-15$–$+15$ | `0` | Optional isometric/3D Y-axis tilt angle |
| `studio_shadow` | boolean | `true` / `false` | `true` | Soft multi-layered ambient + contact shadow |

## Formula & Procedural Algorithm
Outer corner radius $R_{\text{outer}}$ must stay concentric with inner screen corner radius $R_{\text{inner}}$ across bezel thickness $B$:
$$R_{\text{outer}} = R_{\text{inner}} + B$$
Projected horizontal foreshortening factor under Y-axis rotation $\theta$:
$$W_{\text{proj}} = W_{\text{frame}} \cdot \cos(\theta)$$

```text
function compute_mockup_geometry(screen_w, screen_h, inner_radius, bezel_px, tilt_deg):
  outer_w = screen_w + 2 * bezel_px
  outer_h = screen_h + 2 * bezel_px
  outer_radius = inner_radius + bezel_px
  projected_w = outer_w * cos(deg_to_rad(tilt_deg))
  return (outer_w, outer_h, outer_radius, projected_w)
```

## Grounded References & Standards
- **Concentric Corner Radius Geometry** ($R_{\text{outer}} = R_{\text{inner}} + \text{padding}$).
- **W3C CSS Transforms Module Level 2** (`perspective()` and `rotateY()`).
