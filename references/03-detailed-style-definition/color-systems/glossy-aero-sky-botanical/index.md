# Color System: Glossy Aero Sky Botanical

`@references/03-detailed-style-definition/color-systems/glossy-aero-sky-botanical(sky_hue=220, leaf_hue=142, gloss_tint=0.96)`

## Intent & Definition
Combines crisp sky-cerulean and translucent aqua-glass highlights with vibrant botanical greens and crisp white specular surfaces to evoke optimistic, sunlit, glass-and-nature interfaces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sky_hue` | degrees ($^\circ$) | $205\text{–}235$ | `220` | Primary cerulean-sky hue |
| `leaf_hue` | degrees ($^\circ$) | $130\text{–}155$ | `142` | Botanical leaf-green accent hue |
| `gloss_tint` | OKLCH $L$ | $0.92\text{–}0.99$ | `0.96` | Specular glass highlight lightness |

## Formula & Procedural Algorithm
Sky and botanical hues form an optimistic split-cool arc ($\Delta h \approx 78^\circ$) bridged by high-lightness translucent specular stops:
$$L_{\text{glass}} \ge 0.90, \qquad \Delta h = |h_{\text{sky}} - h_{\text{leaf}}| \in [65^\circ, 95^\circ]$$

```text
function build_aero_sky_botanical(h_sky = 220, h_leaf = 142, L_gloss = 0.96):
  sky_surface = oklch(0.93, 0.04, h_sky)
  sky_primary = oklch(0.62, 0.17, h_sky)
  botanical = oklch(0.66, 0.19, h_leaf)
  specular = oklch(L_gloss, 0.02, h_sky)
  deep_ink = oklch(0.22, 0.04, h_sky)
  return { surface: sky_surface, primary: sky_primary, botanical: botanical, specular: specular, ink: deep_ink }
```

## Grounded References & Standards
- **W3C**, *CSS Color Module Level 4* (`oklch()` translucent glass tinting).
- **Andrew Somers / Myndex**, *APCA* light-mode surface legibility ($|L^c| \ge 75$ for body text).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* hue-preserving lightness ramps.
