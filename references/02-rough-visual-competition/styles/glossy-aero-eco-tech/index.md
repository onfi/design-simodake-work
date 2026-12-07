# Style Deep-Dive: Glossy Aero Eco-Tech

`@references/02-rough-visual-competition/styles/glossy-aero-eco-tech(contrast_floor=72, radius_scale=1.5)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 20px, Border: 1px specular, Shadow: 12px soft, Chroma: 0.22, TypeRatio: 1.250, Media: 0.58, Motion: 0.45)`
- **Concept & Tone**: Optimistic mid-2000s glossy eco-technological aesthetic combining translucent water-droplet glass panels, specular pill highlights, sky-and-meadow gradients, and organic botanical motifs.
- **Color & Polarity**: Luminous cerulean sky (`oklch(0.78 0.14 225)`) and fresh chlorophyll green (`oklch(0.76 0.19 142)`) layered behind frosted white specular cards (`oklch(0.99 0.005 220 / 0.72)`).
- **Typography**: Clean *Humanist Warm* sans-serif with soft rounded terminals, crisp drop-shadowed headers on translucent surfaces, and high-legibility dark slate body ink.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/glossy-aero-sky-botanical`, `@references/04-page-and-asset-production/vectors/glossy-aero-water-droplet-orb`, `@references/04-page-and-asset-production/motion-and-interaction/glossy-aero-ripple-hover`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$95$ | `72` | Minimum luminance contrast on glossy translucent panels |
| `radius_scale` | multiplier | $0.8$–$2.0$ | `1.5` | Corner radius multiplier for pill buttons and aqua containers |

## Formula & Procedural Algorithm
Top-hemisphere specular gloss highlight $G(y)$ over normalized element height $y \in [0, 1]$ with reflection cutoff $y_c = 0.48$:
$$G(y) = \begin{cases} \alpha_{\max} \left(1 - \frac{y}{y_c}\right)^{0.6} & y \le y_c \\ 0 & y > y_c \end{cases}$$

```text
function render_glossy_aero_panel(rect, radius = 20):
  draw_sky_botanical_backdrop(top = oklch(0.78, 0.14, 225), bottom = oklch(0.76, 0.19, 142))
  draw_frosted_panel(rect, radius = radius, blur = 14, fill_alpha = 0.72)
  draw_specular_arc(rect, cutoff = 0.48, peak_alpha = 0.55)
  draw_inner_rim_highlight(rect, stroke = 1, color = oklch(1.0, 0.0, 0, 0.65))
```

## Grounded References & Standards
- **Specular Glass & Aqua Interface Design**, *Top-Hemisphere Gloss & Translucent Layering*.
- **WCAG 2.2 Text-over-Translucent-Surface**, *Backing Scrims for Legible Frosted UI*.
