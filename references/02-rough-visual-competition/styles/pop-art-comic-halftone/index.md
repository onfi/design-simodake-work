# Style Deep-Dive: Pop-Art Comic Halftone

`@references/02-rough-visual-competition/styles/pop-art-comic-halftone(contrast_floor=85, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 3px, Shadow: 0.30, Chroma: 0.26, TypeRatio: 1.500, Media: 0.60, Motion: 0.40)`
- **Color & Polarity**: High-impact CMYK-inspired primaries (cyan, magenta, yellow) on stark white (`oklch(0.99 0.002 90)`) with heavy `3px–4px` black ink outlines (`oklch(0.10 0.005 0)`). Body APCA $|L^c| \ge 85$.
- **Typography**: Bold *Display Sans* or *Comic Lettering* with slight uppercase skew/emphasis ($r = 1.500$) inside speech-bubble or caption-box containers.
- **Spatial Rhythm**: Asymmetric comic-panel gutters (`8px–12px`), hard offset ink shadows (`6px 6px 0`), and Ben-Day halftone dot matrices in background fills.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/04-page-and-asset-production/vectors/halftone-dot-gradient-pattern`, `@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `75–105` | `85` | Minimum ink-on-panel luminance contrast floor |
| `radius_scale` | multiplier | `0.0–0.5` | `0.0` | Multiplier applied to panel corners (sharp by default) |

## Formula & Procedural Algorithm
- **Halftone Dot Matrix**: Dot grid pitch $p = 8\text{ px}$ rotated at $\theta = 45^\circ$; dot radius $r(x,y) = r_{\max} \cdot \sqrt{1 - L(x,y)}$ modulated by local luminance $L$.
```text
function render_comic_panel(box, bg_color, dot_pitch = 8):
  draw_hard_shadow(box, offset_x = 6, offset_y = 6, color = oklch(0.10, 0.005, 0))
  draw_panel_fill(box, color = bg_color)
  draw_halftone_overlay(box, pitch = dot_pitch, angle_deg = 45, alpha = 0.18)
  draw_ink_border(box, stroke_px = 3, color = oklch(0.10, 0.005, 0))
```

## Grounded References & Standards
- **Scott McCloud (1993)**, *Understanding Comics* (panel-to-panel closure, gutters, and visual rhythm).
- **ISO 12647-2**, *Graphic Technology — Process Control for Offset Lithographic Processes* (halftone screen angles and dot gain).
