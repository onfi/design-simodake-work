# Media: Scratched Celluloid Double Exposure

`@references/04-page-and-asset-production/media/scratched-celluloid-double-exposure(blend_ratio=0.5, scratch_density=0.15, dust_specks=24, frame_jitter_px=3)`

## Intent & Definition
Blends two photographic exposures via additive/screen light accumulation while overlaying procedural vertical emulsion scratches, dust specks, and subtle gate-weave frame jitter. Evokes experimental analog cinema, darkroom contact printing, and memory-layered storytelling.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `blend_ratio` | normalized float | $0.20$–$0.80$ | `0.5` | Relative weighting between primary and secondary exposures |
| `scratch_density` | normalized float | $0.0$–$0.40$ | `0.15` | Coverage density of vertical film-transport emulsion scratches |
| `dust_specks` | integer | $0$–$80$ | `24` | Count of dark/bright micro-dust particles per frame |
| `frame_jitter_px` | pixels | $0$–$8$ | `3` | Maximum translational offset between exposures (gate weave) |

## Formula & Procedural Algorithm
Two exposures $I_1$ and $I_2$ (shifted by gate-weave vector $(\delta_x, \delta_y)$) combine via weighted `screen` compositing to simulate cumulative silver-halide light exposure:
$$I_{\text{exp}}(x, y) = 1 - \big(1 - (1 - w) I_1(x, y)\big)\big(1 - w\, I_2(x + \delta_x, y + \delta_y)\big)$$
Vertical emulsion scratches $S(x, y) = \sum_k a_k \exp\!\left(-\frac{(x - x_k)^2}{2\sigma_x^2}\right) \cdot \mathbb{I}[y \in [y_{k,0}, y_{k,1}]]$ and dust specks are composited on top.

```text
function celluloid_double_exposure(img1, img2, w, scratch_dens, dust_n, jitter_px):
  (dx, dy) = random_offset(jitter_px)
  out = empty_rgb(img1.width, img1.height)
  scratches = generate_vertical_scratches(img1.width, img1.height, scratch_dens)
  dust = generate_dust_mask(img1.width, img1.height, dust_n)
  for (x, y) in img1:
    p1 = img1[x][y] * (1.0 - w)
    p2 = sample_clamped(img2, x + dx, y + dy) * w
    screened = 1.0 - (1.0 - p1) * (1.0 - p2)
    out[x][y] = clamp_rgb(screened + scratches[x][y] - dust[x][y])
  return out
```

## Grounded References & Standards
- **W3C Compositing and Blending Level 1** (`screen` blend mode for cumulative light exposure).
- **SMPTE ST 195 / 35mm Film Transport** (gate-weave registration tolerance and longitudinal emulsion wear).
