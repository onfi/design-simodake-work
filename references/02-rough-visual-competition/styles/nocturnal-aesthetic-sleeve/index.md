# Style Deep-Dive: Nocturnal Aesthetic Sleeve

`@references/02-rough-visual-competition/styles/nocturnal-aesthetic-sleeve(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.36, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.08, TypeRatio: 1.250, Media: 0.55, Motion: 0.15)`
- Atmospheric square record-sleeve and obi-band compositional system featuring nocturnal dark-first palettes, oxidized sepia or scratched celluloid textures, and understated typographic tracklists.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout`, `@references/03-detailed-style-definition/color-systems/sepia-oxidized-nocturnal`, `@references/03-detailed-style-definition/surfaces-and-elevation/scratched-celluloid-film-surface`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for sleeve titles and obi-band metadata |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (vinyl/CD sleeves favor `0px`) |

## Formula & Procedural Algorithm
Square $1:1$ sleeve geometry partitioned by a vertical obi-band fraction $f_{\text{obi}} \in [0.14, 0.22]$:
$$W_{\text{obi}} = f_{\text{obi}} \cdot S_{\text{sleeve}}, \quad W_{\text{artwork}} = (1 - f_{\text{obi}}) \cdot S_{\text{sleeve}}, \quad H_{\text{sleeve}} = S_{\text{sleeve}}$$

```text
function compose_nocturnal_sleeve(size = 640, artwork, obi_text, f_obi = 0.18):
  set_surface(ink = oklch(0.13, 0.02, 45))
  draw_artwork_panel(artwork, bounds = (0, 0, size, size), film_grain = 0.10)
  overlay_obi_band(x = 0, y = 0, w = size * f_obi, h = size, fill = oklch(0.20, 0.03, 55))
  typeset_obi_vertical(obi_text, tracking = "0.12em", contrast_floor = 75)
```

## Grounded References & Standards
- **Physical Audio Packaging & Obi-Band Layout**, *1:1 Square Framing & Asymmetric Spine Strips*.
- **Dark-First Nocturnal Colorimetry**, *Low-Chroma Sepia & Atmospheric Luminance Control*.
