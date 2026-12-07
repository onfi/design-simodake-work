# Media: Grainy Soft-Focus Editorial Grade

`@references/04-page-and-asset-production/media/grainy-soft-focus-editorial-grade(halation_radius_px=4.0, highlight_bloom=0.22, grain_sigma=0.05, black_lift=0.06)`

## Intent & Definition
Softens harsh digital sharpness with subtle optical highlight bloom, lifted matte shadows, and organic silver-halide luminance grain. Creates an intimate, tactile editorial atmosphere suited to portrait features, fashion lookbooks, and long-form essays.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `halation_radius_px` | pixels | $1.0$–$12.0$ | `4.0` | Gaussian spread radius for bright highlight bloom |
| `highlight_bloom` | normalized float | $0.0$–$0.5$ | `0.22` | Additive strength of diffused highlight glow |
| `grain_sigma` | normalized float | $0.0$–$0.12$ | `0.05` | Standard deviation of zero-mean monochrome luminance grain |
| `black_lift` | normalized float | $0.0$–$0.18$ | `0.06` | Shadow toe floor lift for matte print depth |

## Formula & Procedural Algorithm
Highlights above threshold $\tau = 0.75$ are isolated as $H = \max(0, I - \tau)$, blurred by Gaussian kernel $G_\sigma$ ($\sigma = \text{halation\_radius\_px}$), and added back with strength $\beta = \text{highlight\_bloom}$:
$$I_{\text{bloom}} = I + \beta \, (H * G_\sigma)$$
Shadows are lifted via $I_{\text{lift}} = L_0 + (1 - L_0) I_{\text{bloom}}$, and monochrome grain $\eta \sim \mathcal{N}(0, \sigma_g^2)$ is added symmetrically.

```text
function soft_focus_editorial_grade(img, radius_px, bloom, grain_sig, black_lift):
  highlights = max_channel_threshold(img, cutoff=0.75)
  glow = gaussian_blur(highlights, sigma=radius_px)
  out = empty_rgb(img.width, img.height)
  for (x, y) in img:
    bloomed = img[x][y] + bloom * glow[x][y]
    lifted = black_lift + (1.0 - black_lift) * bloomed
    noise = normal_random(0.0, grain_sig)
    out[x][y] = clamp_rgb(lifted + noise)
  return out
```

## Grounded References & Standards
- **ITU-R BT.2100 / SMPTE ST 2084** (highlight roll-off and toe-lift tone mapping principles).
- **W3C Filter Effects Module Level 1** (`feGaussianBlur` + `screen` compositing for optical bloom).
