# Illustration: Bold-Outline Pop Character

`@references/04-page-and-asset-production/illustrations/bold-outline-pop-character(scale_factor=1.0, contrast_floor=75, contour_weight=4.5, palette_saturation=0.85)`

## Intent & Definition
High-energy character illustration defined by thick, decisive outer contour strokes, flat saturated spot fills, minimal two-tone cel shading, and rhythmic action framing. Effective for playful product mascots, youth-oriented campaigns, onboarding moments, and bold spot callouts.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `contour_weight` | px | $2.5\text{–}8.0$ | `4.5` | Outer silhouette stroke width at `scale_factor=1.0` |
| `palette_saturation` | chroma ratio | $0.5\text{–}1.0$ | `0.85` | Saturation level of flat spot fills |

## Formula & Procedural Algorithm
Outer silhouette legibility is preserved by coupling `contour_weight` $w_{\text{outer}}$ to bounding-box scale $s = \text{scale\_factor}$, while interior detail strokes stay at $w_{\text{inner}} = 0.45 \cdot w_{\text{outer}}$. Cel shading quantizes surface illumination into two discrete bands:
$$C_{\text{fill}} = \begin{cases} C_{\text{base}} & \text{if } \mathbf{N}\cdot\mathbf{L} \ge \tau_{\text{cel}} \\ C_{\text{shadow}} & \text{if } \mathbf{N}\cdot\mathbf{L} < \tau_{\text{cel}} \end{cases}$$
where $\tau_{\text{cel}} = 0.25$ and $C_{\text{shadow}}$ shifts lightness down by $18\%$ in `oklch`.

```text
function render_bold_pop_character(parts, light_dir, contour_weight, scale_factor):
  w_outer = contour_weight * scale_factor
  w_inner = 0.45 * w_outer
  for part in sort_by_depth(parts):
    shadow_mask = step_threshold(dot(part.normal, light_dir), 0.25)
    fill_flat_and_cel(part.path, part.color, shadow_mask)
    stroke_path(part.interior_lines, color = "#111111", width = w_inner, cap = "round")
  stroke_silhouette_union(parts, color = "#111111", width = w_outer, join = "round")
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`stroke-linecap="round"`, `stroke-linejoin="round"`, and outer-contour union layering).
- **W3C**, *CSS Color Module Level 4* (`oklch` perceptual chroma and shadow-step lightness shifts).
