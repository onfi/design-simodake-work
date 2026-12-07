# Style Deep-Dive: Archival Index

`@references/02-rough-visual-competition/styles/archival-index(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.42, Radius: 0px, Border: 1px rule, Shadow: 0px, Chroma: 0.05, TypeRatio: 1.333, Media: 0.40, Motion: 0.15)`
- Museum-like catalog index grids pairing editorial serif headings with monospace timestamps, catalog numbers, and marginalia. Ideal for cultural institutions, design studios, fashion lookbooks, and research archives.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (archival favors `0px`) |

## Formula & Procedural Algorithm
Catalog row alignment with fixed metadata rail $W_{\text{meta}}$ and hairline dividers:
$$W_{\text{title}} = W_{\text{row}} - W_{\text{meta}} - g, \quad r_{\text{corner}} = 0\text{ px}$$

```text
function render_archival_index_row(index_id, timestamp, title, w_row, w_meta = 140):
  draw_hairline_top(w_row, color = oklch(0.82, 0.01, 75))
  draw_mono(index_id + " " + timestamp, x = 0, max_w = w_meta)
  draw_serif(title, x = w_meta + 16, max_w = w_row - w_meta - 16)
```

## Grounded References & Standards
- **Awwwards & Webby Awards (2024–2026)**, *Archival & Editorial Index* winning aesthetic.
- **Josef Müller-Brockmann**, *Grid Systems in Graphic Design*.
