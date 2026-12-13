# Style Deep-Dive: Tactile Material Realism

`@references/02-rough-visual-competition/styles/tactile-material-realism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.32, Radius: 12px, Border: 1px emboss, Shadow: 14px, Chroma: 0.05, TypeRatio: 1.250, Media: 0.50, Motion: 0.45)`
- Physical, touchable digital surfaces—analog paper grain, soft cloth/leather micro-texture, mechanical switch detents, and directional lighting from one side, on light low-chroma grounds where rendered or photographed objects carry the material. Ideal for craft brands, boutique studios, hardware/audio products, and indie makers.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#8b4513`, `sub=#d2691e`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Multiplier applied to tactile surface corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` with `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`; in five measured screens, structure is axis-aligned in all five, four set closed frames (a window, a media frame, cards) inside the ground, and one cuts the field into a regular grid of equal tiles. Irregular torn curves serve as cuts in one of five. Visibility = `visible rule` as thin seams or hairlines in three of five, `color-field edge` in two. Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. |
| **Fill** | A light `solid field` ground in all five (lightness $0.88\text{–}1.00$, share $0.39\text{–}0.95$), with material carried by `photo` faces in four of five (rendered relief objects, a grainy torn-sheet collage, a rendered device, a photographed instrument) and by a faint crease texture in one. Chroma is low: three of five are fully achromatic and no large field exceeds $C = 0.06$; a warm hue band appears in one. Texture stays low in amplitude (flat share $0.93\text{–}0.99$). `gradient`, `pattern`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=hairline, adjacency_mode=tonal_step)` on a `solid_tonal` ground, with palette from `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink` and grain from `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (five of five), with a drawn `rule` or seam in three and `overlap` in two. Difference = `step` or `shared`: a relief shares its tile's tone and is read through shading (one), cards step in lightness from their ground (one), boundary-weighted mean $\Delta L \approx 0.18\text{–}0.33$ in four of five; `distinct` dark media on a white ground occurs once ($\Delta L \approx 0.49$). Junction = `through` where seams cross (one work; not observable in the others). Alternation: Not specified. *Non-adjacent*: Dominance = the light ground by area. Balance = `symmetric` in three of five, weight to the left in two. Echo = identical tiles or cards repeated (three of five). Depth order = an interface window sits above the material backdrop (two of two overlapping cases). |

## Formula & Procedural Algorithm
Subtle analog grain overlay ($\alpha_{\text{grain}} \le 0.06$ to preserve legibility) + directional emboss shadow:
$$\alpha_{\text{grain}} \in [0.02, 0.06], \quad \Delta y_{\text{press}} = +2\text{ px}$$

```text
function render_tactile_surface(x, y, w, h, grain_alpha = 0.04, is_pressed = false):
  dy = 2 if is_pressed else 0
  draw_rect(x, y + dy, w, h, fill = oklch(0.95, 0.015, 75), radius = 12)
  overlay_fractal_noise(x, y + dy, w, h, alpha = grain_alpha)
  draw_inner_bevel(x, y + dy, w, h, light_top = 0.65, shadow_bottom = 0.18)
```

## Grounded References & Standards
- **Awwwards / FWA / CSS Design Awards (2024–2026)**, *Tactile & Material Realism* counter-movement.
- **W3C**, *SVG 2 `<feTurbulence>`* procedural paper grain.
- **Measured sample of five live screens (four product sites and one embedded dashboard demo) captured at one fixed viewport**, *colour fields by area, hue and lightness distribution, flat-area share, edge-direction spectrum, lightness difference across field boundaries, computed radius and outline of the main containers, mass centroid*.
