# UI Recipe: Hero Variants & Social Proof

`@references/04-page-and-asset-production/ui-recipes/hero-and-social-proof(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function normalize_logo_strip(logos, target_h = 28, gap = 48):
  for logo in logos:
    scale = target_h / logo.h
    draw_monochrome(logo, w = logo.w * scale, h = target_h, opacity = 0.65)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Above-the-Fold & Trust Signals*.
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (desaturated logo strips & card hierarchy).
