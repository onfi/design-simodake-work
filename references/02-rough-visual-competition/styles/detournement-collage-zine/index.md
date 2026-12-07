# Style Deep-Dive: Détournement Collage Zine

`@references/02-rough-visual-competition/styles/detournement-collage-zine(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.20, Radius: 0px, Border: 2px jagged/taped, Shadow: 2px hard-offset, Chroma: 0.22, TypeRatio: 1.500, Media: 0.55, Motion: 0.25)`
- Subversive cut-and-paste zine aesthetic built on recontextualized mass-media imagery, polemic speech-bubble captions, high-contrast photocopied grain, and sharp editorial juxtaposition. Ideal for cultural commentary, independent publishing, and activist/critical-design campaigns.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/uppercase-italic-polemic-banner`, `@references/03-detailed-style-definition/surfaces-and-elevation/photocopy-xerox-high-contrast-grain`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`, `@references/04-page-and-asset-production/illustrations/found-object-everyday-assemblage`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for polemic captions and banners |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (cut-paper collage favors `0px`) |

## Formula & Procedural Algorithm
Recontextualization score $D$ maximizes semantic contrast between appropriated source figure $S$ and injected caption $C$ within an angular collision bound:
$$D = \text{SemanticContrast}(S, C) \cdot \mathbb{I}(|\theta_{\text{cut}}| \le 12^\circ), \quad |L^c|_{\text{caption}} \ge \text{contrast\_floor}$$

```text
function compose_detournement_spread(cutouts, captions, contrast_floor = 75):
  apply_photocopy_threshold(level = 0.55, grain = 0.12)
  for i, fig in enumerate(cutouts):
    angle = ((i % 3) - 1) * 4.5
    place_cutout(fig, rotation_deg = angle, radius = 0)
  for cap in captions:
    render_polemic_banner(cap, uppercase = true, italic = true, min_apca = contrast_floor)
```

## Grounded References & Standards
- **Independent Press & Critical Collage Traditions**, *Subversive Appropriation & Polemic Captioning*.
- **W3C**, *WCAG 2.2 AA* (legible caption contrast over textured photocopy grounds).
