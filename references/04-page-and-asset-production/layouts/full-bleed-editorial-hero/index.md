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
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, the full-bleed media, gradient scrim, and anchored headline occupy:
$$R_{\text{canvas}} = [0, 1] \times [0, 1] = \Omega, \quad R_{\text{scrim}} = [0, 1] \times [0.40, 1] \subset \Omega, \quad R_{\text{headline}} = [0.06,\, 0.06 + w_h] \times [0.62,\, 0.62 + h_h] \subset \Omega$$
where $w_h = \min(0.72,\, 28\,\text{em}/W)$, $\mu(R_{\text{canvas}}) = 1$, $\mu(R_{\text{scrim}}) = 0.60$, $\mu(R_{\text{headline}}) = w_h h_h$, and scrim luminance satisfies:
$$L_{\text{eff}} = (1 - \alpha_{\text{scrim}}) L_{\text{media}} + \alpha_{\text{scrim}} L_{\text{scrim}}, \quad |L^c(L_{\text{text}}, L_{\text{eff}})| \ge 75$$

```text
function compose_full_bleed_hero(W, H, em_px, media_luma, scrim_alpha):
  R_canvas = omega_rect(0, 1, 0, 1)
  R_scrim = omega_rect(0, 1, 0.40, 1)
  wh = min(0.72, (28 * em_px) / W)
  R_headline = omega_rect(0.06, 0.06 + wh, 0.62, 0.90)
  return layer(R_canvas, media_luma, R_scrim, scrim_alpha, R_headline)
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **W3C WCAG 3.0 / APCA**, Accessible Perceptual Contrast Algorithm ($|L^c| \ge 75$).
