# Style Deep-Dive: Prewar Tokyo Constructivist

`@references/02-rough-visual-competition/styles/prewar-tokyo-constructivist(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.26, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.22, TypeRatio: 1.500, Media: 0.35, Motion: 0.40)`
- Early twentieth-century East Asian avant-garde synthesis pairing hand-drawn CJK display lettering (set horizontally across the top more often than vertically in the measured sample) and hand-cut geometric woodblock/stencil imagery of machine-age motifs with a small mineral-red accent; diagonal tension is occasional rather than constant.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/japanese-vertical-tategaki`, `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#cc2929`, `sub=#161616`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `78` | Minimum luminance contrast for vertical CJK glyphs and overprint planes |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (woodblock-cut `0px` edges favored) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | Mostly no partition: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; in seven measured works, five carry a centred figure cluster or one picture on an undivided ground, one sets axis-aligned panels between drawn black rules (`visible rule`), and one is organised by a single shallow diagonal about $10^\circ\text{–}20^\circ$ off the horizontal (`diag`). A diagonal bar appears in none of the seven. Display lettering runs horizontally across the top in five, stacks vertically in one, and follows the diagonal in one; small vertical or turned lines accompany a horizontal title in three. The sample is small and three works share one series. Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` and `@references/04-page-and-asset-production/canvas-partition-catalog`. |
| **Fill** | `type only` plus single-colour line-and-shape drawing on one flat light ground (four of seven measured works); a dark ground with light silhouettes in one, several flat `solid field` planes in one, and a full-bleed `photo` in one late work. Red or orange-red appears only as lettering or a small accent of $2\%\text{–}4\%$ of the area (four of seven; $C \approx 0.14\text{–}0.17$) and never as a large field. Print texture is visible in one work; plate misregistration could not be observed. Palette via `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`; `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=strict_distinct)`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge`; `overlap` in three of seven (collage scraps, silhouettes over a flat field, numerals over a photograph); `rule` between panels in one. Difference = `distinct` (boundary-weighted mean $\Delta L \approx 0.25\text{–}0.38$ in five of seven). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = the ground by area, with one compact figure cluster or picture as the only large mark; red is the sole strong chroma where present. Echo = the title colour returns in the imprint line at the opposite edge (three of seven, one series). Balance = stacked on a central vertical axis in three of seven (title, figure cluster, imprint), `asymmetric counterweight` in four; mass centroid within $0.1$ of the centre in five. Depth order: Not specified. |

## Formula & Procedural Algorithm
Display lettering runs on a horizontal line or in a vertical `tategaki` column ($\theta_{\text{type}} \in \{0^\circ, 90^\circ\}$) around one compact geometric figure cluster; a diagonal is optional and shallow when used ($\theta_{\text{diag}} \approx 10^\circ\text{–}20^\circ$), and the red plate stays a small accent ($A_{\text{red}} \le 0.04$) with deliberate multi-plate ink misregistration $(\Delta x, \Delta y) \in [1.5\text{ px}, 3.5\text{ px}]$:
$$I_{\text{overprint}}(x, y) = I_{\text{sumi}}(x, y) \otimes I_{\text{vermilion}}(x + \Delta x, y + \Delta y)$$

```text
function render_prewar_constructivist(w, h, misreg_px = 2.5):
  fill_pulp_ground(oklch(0.91, 0.03, 82))
  draw_figure_cluster(motifs = machine_age_fragments, ink = single_dark_or_grey, position = centre)   // one compact cluster, no partition
  draw_title(text = "TITLE", orientation = one_of(horizontal_top, vertical_tategaki), color = oklch(0.54, 0.22, 24), offset = (misreg_px, misreg_px))   // red stays lettering-sized
  draw_imprint_line(color = oklch(0.54, 0.22, 24), edge = opposite_of_title)
  apply_woodblock_grain(intensity = 0.18)
```

## Grounded References & Standards
- **1920s–1930s Japanese Avant-Garde Graphic Design**, *Tategaki Constructivism & Relief-Print Overprint*.
- **W3C CSS Writing Modes Level 3**, *Vertical Right-to-Left (`vertical-rl`) Layout Mechanics*.
- **Measured sample of seven reproductions (one magazine cover, four book covers, one transport poster, one photo-magazine cover, 1924–1942) from an open image repository; three share one series**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
