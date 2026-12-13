# Style Deep-Dive: Futurist Kinetic Type

`@references/02-rough-visual-competition/styles/futurist-kinetic-type(contrast_floor=80, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.20, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.20, TypeRatio: 1.618, Media: 0.20, Motion: 0.80)`
- High-velocity typographic compositions that shatter horizontal baselines through multi-directional scatter over one undivided ground, onomatopoeic scale jumps, diagonal trajectories, and mechanical-speed rhythm.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/words-in-freedom-radial-scatter`, `@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`, `@references/04-page-and-asset-production/motion-and-interaction/poster-radial-kinetic-burst`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e07a32`, `sub=#141414`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `80` | Minimum luminance contrast for rotated and overlapping display glyphs |
| `radius_scale` | multiplier | $0.0$–$1.2$ | `1.0` | Corner radius multiplier (sharp `0px` mechanical edges favored) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | No partition in most works: in seven measured works, six carry all type on one undivided ground and one divides the sheet with a single horizontal `color-field edge` (`ortho`). Direction comes from baselines instead, treated as `invisible` chords: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=diag, partition_mode=undivided)`; five of seven set type along three or more directions on one sheet (edges within $10^\circ$ of horizontal or vertical carry $0.18\text{–}0.38$ of edge energy), and two stay axis-aligned with at most one run of type turned $90^\circ$. Arrangement around one central point appears in none of the seven; a fan from an apex on the sheet edge appears in one, and scatter across the whole sheet without a centre in three. Drawn dividing rules: none of seven. Type sizes and placement via `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`. |
| **Fill** | `type only` on one flat ground (six of seven); `solid field` in two flat fields once. Ink is black in all seven, joined by one second ink colour (red) in two. The ground is aged paper in four and a saturated yellow-to-orange field in three (ground chroma $C \approx 0.12\text{–}0.16$); reproductions of aged originals make absolute chroma unreliable. `photo`, `gradient`, `pattern`: absent from the sample. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (four of seven: strips of paper over one another, heavy glyphs over small text, letters crossing a field edge); `field edge` in the one divided sheet. Difference = `distinct` between ink and ground (boundary-weighted mean $\Delta L \approx 0.27\text{–}0.38$ in four of seven); the two fields of the divided sheet are close in lightness ($\Delta L \approx 0.05$) and differ by hue. Alternation = letter colour swaps along a row in one of seven. Junction: Not specified. *Non-adjacent*: Dominance = by glyph size; every measured sheet jumps abruptly between its largest and smallest type. Echo = one word or letter group repeats at changing size or position (three of seven). Balance = `asymmetric counterweight` with the mass centroid near the middle of the plane (all seven); no mirror symmetry. Depth order = heavy glyphs above small text (two of seven); otherwise Not specified. |

## Formula & Procedural Algorithm
Velocity scatter assigns each word token $i$ a baseline angle $\theta_i$ drawn in rotation from a fixed set of $n \ge 3$ directions $\Theta = \{\vartheta_0, \dots, \vartheta_{n-1}\}$, a position $\mathbf{p}_i \in \Omega$ spread across the whole plane rather than around one centre, and a scale $s_i$ growing with acoustic emphasis $e_i \in [0, 1]$; heavier glyphs sit above lighter ones, and the mass centroid $\bar{\mathbf{p}}$ stays near the middle of the plane:
$$\theta_i = \vartheta_{\,i \bmod n}, \qquad s_i = 1 + 2.4\, e_i^{1.618}, \qquad z_i = s_i, \qquad \|\bar{\mathbf{p}} - (0.5, 0.5)\| \le 0.15$$

```text
function layout_kinetic_scatter(tokens, n_directions = 4):
  fill_canvas(one_flat_ground)                                   // no partition; ink only
  directions = pick_baseline_angles(n_directions)                // three or more directions on one sheet
  for i, token in enumerate(tokens):
    angle = directions[i mod n_directions]
    scale = 1.0 + pow(token.emphasis, 1.618) * 2.4
    p = scatter_position(Omega, avoid_single_centre = true)      // spread over the whole plane, overlap allowed
    place_glyph_run(token.text, x = p.u, y = p.v, rotate = angle, scale = scale, z = scale)   // heavier glyphs sit above smaller text
  assert distance(mass_centroid(), (0.5, 0.5)) <= 0.15
```

## Grounded References & Standards
- **Early 20th-Century Avant-Garde Typographic Manifestos**, *Words-in-Freedom & Non-Linear Page Mechanics*.
- **APCA Contrast Guidelines**, *High-Contrast Ink-on-Newsprint Legibility Under Rotation*.
- **Measured sample of seven reproductions (two book covers, four free-word sheets, one lithographed-tin page, 1914–1932) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
