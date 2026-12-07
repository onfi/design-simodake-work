# Style Deep-Dive: Layered Discourse Typography

`@references/02-rough-visual-competition/styles/layered-discourse-typography(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.414, Media: 0.35, Motion: 0.30)`
- Multi-voice critical editorial system where primary narrative text, secondary commentary, and tertiary marginalia coexist simultaneously via distinct typographic scales, weights, opacities, and indented margin columns. Ideal for academic design journals, exhibition catalogs, and annotated longform essays.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/multi-layer-discourse-annotated-type`, `@references/03-detailed-style-definition/spacing-and-grid-systems/hyper-dense-annotated-margin-grid`, `@references/04-page-and-asset-production/layouts/hyper-annotated-marginalia-spread`, `@references/03-detailed-style-definition/typography/micro-label-and-overline-metadata`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast across all discourse voices |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (editorial columns stay `0px`) |

## Formula & Procedural Algorithm
Three-voice typographic separation enforces distinct optical signatures $(S_v, W_v, C_v)$ for voice $v \in \{\text{primary}, \text{commentary}, \text{marginalia}\}$:
$$S_{\text{primary}} > S_{\text{commentary}} > S_{\text{marginalia}}, \quad |L^c|_v \ge \text{contrast\_floor}$$

```text
function layout_discourse_spread(primary, commentary, marginalia):
  allocate_columns(main_pct = 55, comment_pct = 25, margin_pct = 20)
  render_voice(primary, size_rem = 1.125, weight = 400, min_apca = 85)
  render_voice(commentary, size_rem = 0.9375, italic = true, min_apca = 75)
  render_voice(marginalia, size_rem = 0.75, tracking_em = 0.08, min_apca = 75)
```

## Grounded References & Standards
- **Critical Theory & Annotated Editorial Typography**, *Multi-Voice Parallel Reading & Marginalia Grids*.
- **W3C**, *WCAG 2.2 AA* (semantic `<aside>` and accessible contrast for secondary voices).
