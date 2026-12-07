# Style Deep-Dive: Central Euro Typophoto

`@references/02-rough-visual-competition/styles/central-euro-typophoto(contrast_floor=76, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 0px, Border: 1px solid, Shadow: 0px, Chroma: 0.14, TypeRatio: 1.500, Media: 0.50, Motion: 0.30)`
- Synthesis of objective photography, halftone-screened cutouts, and geometric sans-serif typography unified by crisp hairline grids and photogram-inspired negative/positive contrast.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/universal-lowercase-geometric-sans`, `@references/03-detailed-style-definition/color-systems/duotone-halftone-overprint-ink`, `@references/04-page-and-asset-production/vectors/halftone-dot-gradient-pattern`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `76` | Minimum luminance contrast for type over duotone halftone photography |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (rectangular cropped photo frames favored) |

## Formula & Procedural Algorithm
Typophoto integration maps photographic luminance $L(x, y)$ into a duotone halftone screen at angle $\theta_s = 45^\circ$ and pairs it with inverted negative/positive caption bands:
$$D(x, y) = \text{clamp}\left(1 - L(x, y), 0, 1\right), \quad r_{\text{dot}}(x, y) = r_{\max} \cdot \sqrt{D(x, y)}$$

```text
function render_typophoto_spread(photo, headline, accent = "#D9381E"):
  gray = convert_luminance(photo)
  halftone = apply_screen(gray, angle_deg = 45, lpi = 55)
  composite_duotone(halftone, dark_ink = "#121212", tint = accent)
  overlay_negative_bar(text = lowercase(headline), bg = "#121212", fg = "#F5F3EE")
```

## Grounded References & Standards
- **Interwar New Vision & Typophoto Theory**, *Optical Synthesis of Photography and Geometric Type*.
- **PostScript / PDF Halftone Screening**, *45-Degree Dot Matrix & Contrast Control*.
