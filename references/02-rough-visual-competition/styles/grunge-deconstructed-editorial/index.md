# Style Deep-Dive: Grunge Deconstructed Editorial

`@references/02-rough-visual-competition/styles/grunge-deconstructed-editorial(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.16, Radius: 0px, Border: 1px distressed, Shadow: 0px, Chroma: 0.12, TypeRatio: 1.618, Media: 0.50, Motion: 0.30)`
- Anti-grid expressive editorial style characterized by fractured column baselines, distressed/scratched display lettering, overlapping typographic collisions, and raw celluloid/darkroom textures. Ideal for alternative music publications, underground culture portals, and expressive portfolios.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`, `@references/03-detailed-style-definition/typography/hand-scratched-jitter-title-type`, `@references/03-detailed-style-definition/surfaces-and-elevation/scratched-celluloid-film-surface`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `70` | Minimum luminance contrast for readable body columns beneath distress |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (raw torn/cropped frames use `0px`) |

## Formula & Procedural Algorithm
Controlled legibility decay limits texture occlusion $\Omega_{\text{scratch}}$ over body text while allowing high distortion on display titles:
$$\Omega_{\text{scratch, body}} \le 0.08, \quad \Omega_{\text{scratch, display}} \le 0.35, \quad |L^c|_{\text{body}} \ge \text{contrast\_floor}$$

```text
function render_grunge_spread(title, body_cols):
  apply_celluloid_scratches(opacity = 0.25, scope = "background")
  draw_jitter_display(title, tracking_variance = 0.18, baseline_jitter = 6)
  for col in body_cols:
    render_clean_readable_column(col, max_occlusion = 0.08, min_apca = 70)
```

## Grounded References & Standards
- **90s Alternative Editorial & Deconstructed Typography**, *Intuitive Grid Breaking & Distressed Type*.
- **W3C**, *WCAG 2.2 AA* (protecting body copy legibility from decorative distress).
