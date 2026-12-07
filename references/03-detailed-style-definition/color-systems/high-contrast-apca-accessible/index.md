# Color System: High-Contrast APCA Accessible

`@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible(body_lc=90, ui_lc=60)`

## Intent & Definition
Enforces strict perceptual luminance contrast using the Accessible Perceptual Contrast Algorithm (APCA $L^c$) for maximum legibility across low-vision, bright-ambient, and mission-critical interfaces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `body_lc` | APCA $|L^c|$ | $75\text{–}106$ | `90` | Minimum perceptual contrast for body copy |
| `ui_lc` | APCA $|L^c|$ | $45\text{–}75$ | `60` | Minimum perceptual contrast for UI controls |

## Formula & Procedural Algorithm
APCA computes perceptual lightness contrast $L^c$ from relative luminance $Y_{\text{txt}}$ and $Y_{\text{bg}}$ with polarity-aware power-law scaling:
$$|L^c| \ge L^c_{\text{target}} \implies \Delta L_{\text{OKLCH}} \ge 0.65 \text{ (body)}$$

```text
function enforce_apca_pair(fg, bg, target_lc = 90):
  while apca_contrast(fg, bg) < target_lc:
    if bg.L > 0.5:
      fg.L = max(0.0, fg.L - 0.02)
    else:
      fg.L = min(1.0, fg.L + 0.02)
  return fg
```

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA (Accessible Perceptual Contrast Algorithm)* (WCAG 3.0 candidate).
- **W3C**, *WCAG 2.2* (SC 1.4.6 Contrast Enhanced, AAA $7:1$ benchmark).
- **IEC 61966-2-1**, *sRGB* relative luminance transfer function.
