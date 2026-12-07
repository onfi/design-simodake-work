# Media: High-Contrast Photocopier Threshold

`@references/04-page-and-asset-production/media/high-contrast-photocopier-threshold(threshold=0.48, toner_bleed_px=1.5, paper_speckle=0.08, paper_hex="#F2EFE9")`

## Intent & Definition
Simulates multi-generation electrostatic photocopy reproduction by crushing continuous midtones into stark binary black-and-white regions with subtle toner edge bleed and paper speckle. Suited to underground zine, flyer, and raw archival graphic treatments.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `threshold` | normalized float | $0.25$–$0.75$ | `0.48` | Luminance cutoff separating solid toner from paper |
| `toner_bleed_px` | pixels | $0.0$–$4.0$ | `1.5` | Morphological spread radius of fused dark toner |
| `paper_speckle` | normalized float | $0.0$–$0.25$ | `0.08` | Probability/amplitude of stray toner dust in highlight regions |
| `paper_hex` | sRGB hex | valid hex | `#F2EFE9` | Unprinted paper stock tint |

## Formula & Procedural Algorithm
Input luminance $Y(x, y)$ is perturbed by high-frequency paper grain $\eta(x, y) \in [-\sigma, \sigma]$ before binary thresholding at $T = \text{threshold}$:
$$M_0(x, y) = \mathbb{I}\!\left[Y(x, y) + \eta(x, y) < T\right]$$
Electrostatic toner bleed is modeled by convolving the binary mask $M_0$ with a circular disk kernel $K_r$ of radius $r = \text{toner\_bleed\_px}$ and re-thresholding at $0.35$.

```text
function photocopier_threshold(luma_grid, width, height, threshold, bleed_px, speckle):
  mask = binary_grid(width, height)
  for y in 0 .. height - 1:
    for x in 0 .. width - 1:
      jitter = (pseudo_random(x, y) - 0.5) * 2.0 * speckle
      mask[y][x] = 1.0 if (luma_grid[y][x] + jitter) < threshold else 0.0
  bled = box_blur(mask, radius=bleed_px)
  return threshold_grid(bled, cutoff=0.35)
```

## Grounded References & Standards
- **Gonzalez, R. C. & Woods, R. E.**, *Digital Image Processing* (global thresholding and morphological dilation).
- **Otsu, N. (1979)**, *A Threshold Selection Method from Gray-Level Histograms*, IEEE Transactions on Systems, Man, and Cybernetics.
