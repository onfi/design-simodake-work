# Style Deep-Dive: Central Euro Typophoto

`@references/02-rough-visual-competition/styles/central-euro-typophoto(contrast_floor=76, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.14, TypeRatio: 1.500, Media: 0.50, Motion: 0.30)`
- Synthesis of objective photography, halftone-screened cutouts, and geometric sans-serif typography unified by type set on horizontal lines directly over the photograph and photogram-inspired negative/positive contrast; drawn rules are the exception.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/universal-lowercase-geometric-sans`, `@references/04-page-and-asset-production/vectors/halftone-dot-gradient-pattern`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d12c24`, `sub=#141414`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `76` | Minimum luminance contrast for type over duotone halftone photography |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (rectangular cropped photo frames favored) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, often with no partition at all: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; in seven measured works, three let one photograph cover the whole plane, one divides photograph from flat field with a single straight edge, one places a circular photo cutout on a flat field (`nest`), one butts rectangular fragments, and one sets type columns between drawn rules. Visibility = `color-field edge` or `invisible`; drawn rules divide the plane in one of seven. Printed type runs on horizontal lines in all six works that carry it; rotated type appears in none, and diagonals come from picture content. Ratios via `@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread`. |
| **Fill** | `photo` as the dominant fill: a photograph is present in all seven measured works and covers most of the plane in six; it is monochrome in five and tinted in two, and includes one negative image and one photogram. Supporting fill = one flat orange-red `solid field` and/or type colour in four of seven (hue $\approx 25\text{–}35^\circ$, $C \approx 0.15\text{–}0.22$, $7\%\text{–}24\%$ of the area); one work is `type only` on paper with a minor photograph. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/duotone-halftone-overprint-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap`: type sits directly on the photograph with no backing bar or box (four of seven; backing bars in none), and photo cutouts overlap a flat field or another fragment (three of seven); otherwise `field edge`. Difference = `distinct` in kind (photograph against flat field); lightness steps are moderate (boundary-weighted mean $\Delta L \approx 0.17\text{–}0.33$). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = the photograph by area (six of seven); the flat accent is the sole carrier of strong chroma. Echo = the accent of a flat field recurs as type colour (three of seven). Balance = `asymmetric counterweight`: flush-left or alternating flush-left/flush-right type in three of seven, no mirror symmetry in any, mass centroid within $0.1$ of the centre in all seven. Depth order = type above photo cutout above flat field. |

## Formula & Procedural Algorithm
Typophoto integration maps photographic luminance $L(x, y)$ into a duotone halftone screen at angle $\theta_s = 45^\circ$ and pairs it with type placed directly on the image, in the accent or reversed out in the paper tone, without a backing band:
$$D(x, y) = \text{clamp}\left(1 - L(x, y), 0, 1\right), \quad r_{\text{dot}}(x, y) = r_{\max} \cdot \sqrt{D(x, y)}$$

```text
function render_typophoto_spread(photo, headline, accent = "#D9381E"):
  gray = convert_luminance(photo)
  halftone = apply_screen(gray, angle_deg = 45, lpi = 55)
  composite_duotone(halftone, dark_ink = "#121212", tint = accent)
  place_type_on_photo(text = lowercase(headline), baseline_deg = 0, fill = one_of(accent, "#F5F3EE"), backing = none)   // horizontal lines, no bar or box behind the type
```

## Grounded References & Standards
- **Interwar New Vision & Typophoto Theory**, *Optical Synthesis of Photography and Geometric Type*.
- **PostScript / PDF Halftone Screening**, *45-Degree Dot Matrix & Contrast Control*.
- **Measured sample of seven reproductions (book jackets, magazine covers, one prospectus page, one collage, 1923–1930) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
