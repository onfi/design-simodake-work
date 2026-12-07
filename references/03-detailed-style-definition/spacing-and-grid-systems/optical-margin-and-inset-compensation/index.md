# Spacing & Grid: Optical Margin & Inset Compensation

`@references/03-detailed-style-definition/spacing-and-grid-systems/optical-margin-and-inset-compensation(...)`

## Intent & Definition
Perceptual geometry adjustments that correct discrepancies between mathematical bounding boxes and human visual perception. Because typographic glyphs include half-leading above cap-height and below baseline, and because curved or pointed shapes (circles, triangles, icons) occupy less visual mass at their corners than rectangles, mathematical centering often looks off-balance unless compensated optically.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Leading Trim Offset** | $\Delta_{\text{lead}}$ | $2\text{ px} - 6\text{ px}$ (font-dependent) | Removes excess top/bottom half-leading in tight containers |
| **Optical Center Shift** | $\Delta_{\text{opt}}$ | $5\% - 8\%$ of bounding dimension | Shifts asymmetric shapes (e.g., play triangles) toward visual centroid |
| **Hanging Punctuation** | $\Delta_{\text{hang}}$ | $0.3\text{ em} - 0.5\text{ em}$ | Nudges opening quotes/bullets into the margin to align stem edges |
| **Concentric Radius** | $r_{\text{in}}$ | $\max(0,\ r_{\text{out}} - p)$ | Matches inner corner curvature to outer container padding |

## Formula & Procedural Algorithm

Concentric nested corner radius:
$$r_{\text{in}} = \max(0,\ r_{\text{out}} - p)$$

Optical vertical padding compensation for a text box with cap-height $H_{\text{cap}}$, line-height $L$, and target visual padding $p_{\text{vis}}$:
$$p_{\text{top,css}} = p_{\text{vis}} - \frac{L - H_{\text{cap}}}{2}$$

```text
function compute_optical_insets(outer_radius, padding, line_height, cap_height):
  inner_radius = max(0, outer_radius - padding)
  half_leading = (line_height - cap_height) / 2
  compensated_v_pad = max(0, padding - half_leading)
  return { inner_radius: inner_radius, vertical_pad: round(compensated_v_pad) }
```

## Grounded References & Standards
- **Optical Alignment & Hanging Punctuation**: Classical typographic margin alignment and visual centroid balancing.
- **Concentric Geometry**: Proportional corner-radius nesting for layered interface surfaces.
