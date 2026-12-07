# Layout: Full-Bleed Editorial Hero

`@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero(viewport_h=100vh, scrim_opacity=0.45, headline_max_ch=28)`

## Intent & Definition
Edge-to-edge photographic or atmospheric canvas occupying the full initial viewport, anchoring display typography and primary navigation over a controlled luminance scrim without hard container borders.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `viewport_h` | viewport % | $85\text{–}100$ | `100vh` | Initial vertical span of the hero canvas |
| `scrim_opacity` | alpha $[0,1]$ | $0.25\text{–}0.65$ | `0.45` | Gradient overlay opacity ensuring APCA text contrast |
| `headline_max_ch` | characters | $16\text{–}36$ | `28` | Maximum line length for display headline |

## Formula & Procedural Algorithm
$$L_{\text{eff}} = (1 - \alpha_{\text{scrim}}) L_{\text{media}} + \alpha_{\text{scrim}} L_{\text{scrim}}, \quad |L^c(L_{\text{text}}, L_{\text{eff}})| \ge 75$$

```text
function compose_full_bleed_hero(W, H, media_luma, scrim_alpha):
  canvas = rect(0, 0, W, H)
  scrim = linear_gradient(y_start=0.4*H, y_end=H, alpha=scrim_alpha)
  headline_box = rect(x=0.06*W, y=0.62*H, max_w=min(0.72*W, 28*em))
  return layer(canvas, media_luma, scrim, headline_box)
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **W3C WCAG 3.0 / APCA**, Accessible Perceptual Contrast Algorithm ($|L^c| \ge 75$).
