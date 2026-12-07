# Style Deep-Dive: Solarpunk Biophilic Tech

`@references/02-rough-visual-competition/styles/solarpunk-biophilic-tech(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 16px, Border: 1px translucent, Shadow: 0px 12px 32px soft, Chroma: 0.14, TypeRatio: 1.333, Media: 0.40, Motion: 0.35)`
- Sunlit ecological futurism blending organic curved containers, botanical sage and terracotta accents, warm alabaster grounds, and clean technical telemetry—evoking sustainable architecture and regenerative technology.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`, `@references/04-page-and-asset-production/motion-and-interaction/scroll-linked-parallax-depth`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for botanical and telemetry text |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Corner radius multiplier (biophilic surfaces favor `16px`+) |

## Formula & Procedural Algorithm
Naturalistic botanical palette in OKLCH with soft sunlit elevation shadow $\sigma_{\text{sun}}$:
$$C_{\text{moss}} = \text{oklch}(0.58, 0.14, 145), \quad r_{\text{card}} = 16\text{ px} \cdot \text{radius\_scale}$$

```text
function render_solarpunk_panel(w, h, radius_scale = 1.0):
  r = 16 * radius_scale
  draw_rounded_rect(w, h, radius = r, fill = oklch(0.97, 0.015, 95),
                    shadow = "0 12px 32px oklch(0.35 0.04 145 / 0.10)")
  draw_botanical_accent_bar(w = 4, color = oklch(0.58, 0.14, 145))
```

## Grounded References & Standards
- **Biophilic Design Principles**, *Natural Light, Organic Forms & Ecological Harmony*.
- **WCAG 2.2 / APCA**, *Warm Surface & Botanical Accent Contrast*.
