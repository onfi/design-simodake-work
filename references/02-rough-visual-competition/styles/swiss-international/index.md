# Style Deep-Dive: Swiss (International Typographic Style)

`@references/02-rough-visual-competition/styles/swiss-international(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 0px, Border: 1px, Shadow: 0, Chroma: 0.22, TypeRatio: 1.333, Media: 0.20, Motion: 0.10)`
- **Geometry**: Strict $12$-column orthogonal grid with exposed $1\text{ px}$ hairlines (`neutral-200`); sharp `0px` corners everywhere. Asymmetric column splits (`8:4`, `61.8:38.2`).
- **Color**: Off-white paper (`oklch(0.985 0.004 90)`), deep ink (`oklch(0.15 0.01 250)`), and 1 high-chroma primary accent (e.g., Swiss Vermilion `oklch(0.58 0.23 28)`).
- **Typography**: *Swiss Objective*—tight-tracked bold grotesque (`-0.03em`, leading `1.08–1.15`) paired with tabular monospace indices (`01 / ...`).

- **Alignment**: Strict flush-left, rag-right; align every text baseline and rule to the underlying grid.
- **Print**: ISO 216 A-series ($1:\sqrt{2}$) with $3\text{ mm}$ bleed and exposed hairline colophons.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_swiss_grid(canvas_W, cols = 12, pad = 32, ratio_split = [8, 4]):
  col_W = (canvas_W - 2 * pad) / cols
  draw_hairline_v(x = pad + ratio_split[0] * col_W, color = oklch(0.84, 0.008, 90), w = 1)
  draw_display_text(x = pad, w = ratio_split[0] * col_W - 24, tracking = -0.03, leading = 1.10)
  draw_mono_index(x = pad + ratio_split[0] * col_W + 24, tracking = +0.08, accent = oklch(0.58, 0.23, 28))
```
- **Corner Invariant**: $r = 0\text{ px}$ globally; zero drop shadows.

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (International Typographic Style).
- **ISO 216**, A-series proportional geometry.
