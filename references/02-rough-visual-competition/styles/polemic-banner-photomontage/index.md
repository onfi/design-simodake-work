# Style Deep-Dive: Polemic Banner Photomontage

`@references/02-rough-visual-competition/styles/polemic-banner-photomontage(contrast_floor=80, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.18, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.22, TypeRatio: 1.618, Media: 0.55, Motion: 0.20)`
- Confrontational agitational-poster and conceptual photomontage style combining high-contrast monochrome photography, saturated crimson-and-black-on-white bars, diagonal dynamic tension, and uppercase italic sans-serif polemic banners.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/uppercase-italic-polemic-banner`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`, `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e01e26`, `sub=#ffffff`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `80` | Minimum luminance contrast for banner text over photomontage |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (sharp `0px` rectangular banner strips) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip` + `diag` (oblique rectangular banner strips crossing a photomontage field): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip, partition_mode=dominant)`; oblique placement via `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout`. Visibility: `visible rule` (`2px` solid border) and `color-field edge` (sharp `0px` banner strips). |
| **Fill** | Dominant face is `photo` (thresholded high-contrast monochrome photography); supporting faces are `solid field` (saturated crimson and black banner strips) and `type only` (reversed uppercase italic polemic slogans). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (oblique banner strips cut across the photographic field); Difference = `distinct` (saturated crimson/black strips against monochrome photography); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = monochrome photomontage by area, with crimson banner strips carrying the sole chromatic signal; Echo = parallel oblique tilt angle repeats across stacked banner strips; Balance: Not specified; Depth order = polemic banner strips sit above the monochrome photograph. |

## Formula & Procedural Algorithm
High-contrast thresholded photomontage $I_{\text{mono}}$ overlaid by an oblique banner strip at angle $\theta_{\text{tilt}}$:
$$I_{\text{mono}}(x, y) = \text{clamp}\!\left(\frac{L(x, y) - 0.5}{\gamma_{\text{clip}}} + 0.5,\; 0,\; 1\right), \quad \theta_{\text{tilt}} \in [-15^\circ, 15^\circ]$$

```text
function compose_polemic_photomontage(photo, slogan_lines, tilt_deg = -6):
  draw_high_contrast_photo(photo, gamma_clip = 0.28, monochrome = true)
  for i, line in enumerate(slogan_lines):
    y_pos = 120 + i * 96
    draw_banner_strip(y = y_pos, angle = tilt_deg, fill = oklch(0.55, 0.24, 27))
    draw_uppercase_italic(line, color = oklch(0.99, 0.0, 0), weight = 800, tracking = "-0.02em")
```

## Grounded References & Standards
- **Constructivist & Conceptual Photomontage**, *Triadic Red-Black-White Contrast & Agitational Typography*.
- **APCA Display Contrast Standards**, *Ensuring Legibility of Reversed Type on Saturated Signal Bars*.
