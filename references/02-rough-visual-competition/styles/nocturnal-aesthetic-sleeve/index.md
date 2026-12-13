# Style Deep-Dive: Nocturnal Aesthetic Sleeve

`@references/02-rough-visual-competition/styles/nocturnal-aesthetic-sleeve(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.36, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.08, TypeRatio: 1.250, Media: 0.55, Motion: 0.15)`
- Atmospheric square record-sleeve and obi-band compositional system featuring nocturnal dark-first palettes, oxidized sepia or scratched celluloid textures, and understated typographic tracklists.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/scratched-celluloid-film-surface`, `@references/03-detailed-style-definition/color-systems/sepia-oxidized-nocturnal`, `@references/03-detailed-style-definition/typography/micro-label-and-overline-metadata`, `@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#c8b193`, `sub=#8b0000`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for sleeve titles and obi-band metadata |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (vinyl/CD sleeves favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip)`; one band wraps one side of the cover. No reproduction of a record sleeve with its band could be measured; in three measured book covers with a paper band, all three carry a single horizontal band around the lower part. A band on the left or top edge: Not specified by the measured sample. The cut is the physical edge of the band lying on the cover (`color-field edge`), with no drawn line along it in three of three and no dividers inside the band. One measured sleeve has no band and no cuts. Band width and sub-cuts via `@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout`. |
| **Fill** | Band = `type only` on a `solid field` of one paper or foil colour, printed in one or two ink colours (three of three), with text sizes stepping down from name or slogan to tagline to publisher and price. Cover under the band = flat `solid field` with a large title in three of three; a `photo` cover appears only on the one measured sleeve, printed as a halftone in a single brown hue ($C = 0.04\text{–}0.08$) with the title reversed out of a flat field. A dark ground appears in none of the four measured works. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)` for the band and `(fill_mode=photo_clip)` for a photographic cover, toned by `@references/03-detailed-style-definition/color-systems/sepia-oxidized-nocturnal`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap`; the band lies over the cover and hides the end of the cover title, which stays readable (three of three). Difference = `distinct` by hue in three of three; the lightness step between band and cover is not constant (about $0.1$, $0.3$ and $0.6$ in the three works). Alternation, Junction: Not specified. *Non-adjacent*: Depth order = band above cover. Dominance = the cover by area and by the largest type; the band carries the smaller, denser text. Balance = the band weights the foot of the cover (mass centroid at $v = 0.60\text{–}0.78$ in three of three); `symmetric` about the vertical axis in two. Echo = paired volumes swap cover and title colour and keep the band identical (one design). |

## Formula & Procedural Algorithm
Square $1:1$ sleeve of side $S_{\text{sleeve}}$ with one horizontal band of height fraction $f_{\text{obi}}$ lying over the foot of the cover; $f_{\text{obi}}$ is taken from the `obi_ratio` of `@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout(obi_axis=horizontal)`:
$$R_{\text{obi}} = [0, 1] \times [1 - f_{\text{obi}}, 1], \qquad R_{\text{cover}} = \Omega, \qquad z(R_{\text{obi}}) > z(R_{\text{cover}})$$
The cover runs under the band, so the band hides the foot of the cover and the end of its title. Band and cover differ in hue, and neither takes a dark ground.

```text
function compose_nocturnal_sleeve(size = 640, cover, obi_text, f_obi, palette):
  cover_tone, band_tone = pick_two_hues(palette, distinct_hue = true, dark_ground = false)   // sepia-oxidized-nocturnal
  if cover.kind == "photo":
    draw_cover_photo(cover.image, bounds = (0, 0, size, size), halftone_hue = cover_tone, film_grain = 0.10)
  else:
    fill_cover(bounds = (0, 0, size, size), fill = cover_tone)
  typeset_cover_title(cover.title, largest_type = true)                                       // may run under the band
  overlay_obi_band(x = 0, y = size * (1 - f_obi), w = size, h = size * f_obi, fill = band_tone, edge = none)
  typeset_obi_horizontal(obi_text, sizes = stepping_down(["name_or_slogan", "tagline", "publisher_and_price"]), inks <= 2, contrast_floor = 75)
```

## Grounded References & Standards
- **Physical Audio Packaging & Obi-Band Layout**, *1:1 Square Framing & Asymmetric Spine Strips*.
- **Dark-First Nocturnal Colorimetry**, *Low-Chroma Sepia & Atmospheric Luminance Control*.
- **Encyclopedia entries and collector references on paper bands wrapped around record and book packaging**, *single removable band on one side (usually left) or the top edge, band overlapping and partly hiding the cover, band text hierarchy, few-colour printing on coloured paper*.
- **Measured fallback sample from an open image repository: three photographs of book covers with a paper wrap band and one photograph of a single-ink record sleeve (no banded record sleeve was available)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
