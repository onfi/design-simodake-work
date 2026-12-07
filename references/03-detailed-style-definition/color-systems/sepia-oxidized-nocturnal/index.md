# Color System: Sepia Oxidized Nocturnal

`@references/03-detailed-style-definition/color-systems/sepia-oxidized-nocturnal(sepia_hue=62, patina_hue=172, dark_ground=0.14)`

## Intent & Definition
Pairs deep tarnished-bronze nocturnal backgrounds with aged sepia parchment highlights and subtle oxidized verdigris patina accents for archival, nocturnal, and weathered-metal editorial experiences.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sepia_hue` | degrees ($^\circ$) | $50\text{–}75$ | `62` | Warm aged sepia/bronze hue |
| `patina_hue` | degrees ($^\circ$) | $160\text{–}188$ | `172` | Oxidized verdigris accent hue |
| `dark_ground` | OKLCH $L$ | $0.11\text{–}0.18$ | `0.14` | Nocturnal dark-ground lightness |

## Formula & Procedural Algorithm
All tones remain within a restrained low-chroma envelope ($C \le 0.08$) while preserving clear reading polarity between dark bronze and warm parchment ink:
$$C \le 0.08, \qquad L_{\text{ink}} - L_{\text{ground}} \ge 0.68$$

```text
function build_sepia_nocturnal(h_sepia = 62, h_patina = 172, L_bg = 0.14):
  nocturnal_bg = oklch(L_bg, 0.022, h_sepia)
  bronze_surface = oklch(L_bg + 0.05, 0.028, h_sepia)
  parchment_ink = oklch(0.86, 0.035, h_sepia + 10)
  verdigris = oklch(0.64, 0.075, h_patina)
  return { bg: nocturnal_bg, surface: bronze_surface, ink: parchment_ink, accent: verdigris }
```

## Grounded References & Standards
- **CIE / Oklab**, low-chroma warm-cool complementary balance without chromatic fatigue.
- **W3C**, *WCAG 2.2* (light-on-dark reading contrast $\text{CR} \ge 7.0:1$ for parchment ink on nocturnal bronze).
- **ISO 18920**, *Imaging materials — Reflection prints* (sepia archival tone stability).
