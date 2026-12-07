# Illustration: Underground Dramatic Brush Ink

`@references/04-page-and-asset-production/illustrations/underground-dramatic-brush-ink(scale_factor=1.0, contrast_floor=90, dry_brush_threshold=0.35, shadow_fill_ratio=0.55)`

## Intent & Definition
Raw, high-contrast expressive brush-and-ink artwork characterized by heavy chiaroscuro shadow masses, dry-brush bristle streaks, and visceral organic energy. Ideal for independent cultural publications, music/arts campaigns, rebellious brand voices, and dramatic narrative spot art.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $60\text{–}105$ | `90` | Minimum luminance contrast floor for stark ink-on-paper |
| `dry_brush_threshold` | normalized | $0.1\text{–}0.7$ | `0.35` | Stroke velocity cutoff where solid ink breaks into bristle streaks |
| `shadow_fill_ratio` | ratio | $0.3\text{–}0.75$ | `0.55` | Target proportion of composition covered by solid black ink |

## Formula & Procedural Algorithm
Chiaroscuro binarization combines scene luminance $L(x,y)$ with directional bristle noise $N_{\text{bristle}}(x,y)$ modulated by stroke speed $v = \|\mathbf{v}\|$:
$$B(x,y) = \mathbb{I}\!\left[L(x,y) + \max(0, v - v_{\text{dry}})\cdot N_{\text{bristle}}(x,y) < \tau_{\text{ink}}\right]$$
where $\tau_{\text{ink}}$ is calibrated so $\frac{1}{|\Omega|}\int_\Omega B(x,y)\,d\Omega \approx \text{shadow\_fill\_ratio}$.

```text
function render_dramatic_brush_ink(contours, luminance_field, dry_brush_threshold, shadow_fill_ratio):
  tau = calibrate_threshold_for_ratio(luminance_field, target = shadow_fill_ratio)
  ink_layer = threshold_chiaroscuro_masses(luminance_field, tau)
  for stroke in contours:
    for seg in stroke.segments:
      if seg.velocity > dry_brush_threshold:
        draw_bristle_streaks(seg, density = 1.0 - seg.velocity)
      else:
        draw_saturated_brush_segment(seg, width = seg.pressure * 6.0)
  return composite_high_contrast(ink_layer, paper_stock = "#F6F3EC")
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`<path>` variable-width stroke envelopes) & *Filter Effects* (`feMorphology` / `feTurbulence` bristle breakup).
- **WCAG 2.2 / APCA**, high-contrast $|L^c| \ge 90$ ink-to-paper polarity.
