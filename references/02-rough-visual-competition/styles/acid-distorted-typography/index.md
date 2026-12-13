# Style Deep-Dive: Acid Distorted Typography

`@references/02-rough-visual-competition/styles/acid-distorted-typography(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.16, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.34, TypeRatio: 1.618, Media: 0.45, Motion: 0.60)`
- High-energy psychedelic-digital and rave-flyer display aesthetic characterized by liquid-melted letterforms, extreme optical distortion, blacklight-inspired neon chroma, and sharp tribal/chrome vector ornaments.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/liquid-melted-distorted-display`, `@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast`, `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`, `@references/04-page-and-asset-production/vectors/acid-chrome-tribal-star-ornament`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ccff00`, `sub=#8e1ea2`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for warped display and body copy |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (flyer frames favor `0px` sharp edges) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` on `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=undivided)` inside a sharp `0px`-radius flyer frame (`2px` solid border), with `curve`d warped typographic meshes and tribal ornaments overlaid; Visibility = `visible rule` (`2px` flyer frame border) and `color-field edge` for warped glyph silhouettes. Ratios via `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`. |
| **Fill** | Dominant face is a near-black `solid field` backdrop; foreground carries high-chroma neon `solid field` warped display glyphs and `pattern` / tribal vector ornaments (`screen` blend). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=thick_ink, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast`. `gradient`, `photo`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (`screen`-blended tribal ornaments over warped glyph meshes) and `rule` (`2px` outer flyer border). Difference = `distinct` (neon-chroma foreground against near-black backdrop). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = near-black substrate by area; warped neon glyphs carry primary focal weight. Echo, Balance: Not specified. Depth order = `screen`-blended tribal ornaments and warped neon display type sit above the near-black backdrop. |

## Formula & Procedural Algorithm
Sinusoidal vertical-displacement warp applied to glyph outlines with frequency $\omega$ and amplitude $A_{\text{warp}}$:
$$y'(x, y) = y + A_{\text{warp}} \sin(\omega x + \phi), \quad C_{\text{chroma}} \ge 0.28$$

```text
function render_acid_typography(glyph_mesh, amplitude = 14, freq = 0.045, phase = 0):
  set_backdrop(ink = oklch(0.11, 0.02, 270))
  for vertex (x, y) in glyph_mesh:
    y_warped = y + amplitude * sin(freq * x + phase)
    x_shear = x + (amplitude * 0.25) * cos(freq * y)
    emit_vertex(x_shear, y_warped)
  apply_neon_fill(oklch(0.86, 0.32, 138))
  overlay_tribal_ornaments(scale = 1.0, blend = "screen")
```

## Grounded References & Standards
- **Experimental Rave & Psychedelic Poster Design**, *Non-Linear Glyph Displacement & Optical Vibration*.
- **APCA Luminance Contrast Guidelines**, *High-Chroma Foreground Legibility on Near-Black Substrates*.
