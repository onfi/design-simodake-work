# Color System: Neon Rave Blacklight Contrast

`@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast(uv_hue=288, acid_hue=132, void_lightness=0.09)`

## Intent & Definition
Simulates ultraviolet blacklight fluorescence by pairing near-zero-luminance deep-violet voids with hyper-saturated acid lime, electric cyan, and UV-magenta accents at extreme luminance contrast.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `uv_hue` | degrees ($^\circ$) | $275\text{–}315$ | `288` | Ultraviolet void/glow base hue |
| `acid_hue` | degrees ($^\circ$) | $118\text{–}148$ | `132` | Fluorescent acid-green accent hue |
| `void_lightness` | OKLCH $L$ | $0.06\text{–}0.12$ | `0.09` | Blacklight darkroom ground lightness |

## Formula & Procedural Algorithm
Fluorescent accents push into wide-gamut P3 chroma ($C \ge 0.25$) over a deep UV-tinted void ($L_{\text{void}} \le 0.10$), yielding a contrast ratio exceeding $12:1$:
$$L_{\text{acid}} - L_{\text{void}} \ge 0.72, \qquad C_{\text{acid}} \ge 0.25, \qquad \text{CR} \ge 12:1$$

```text
function build_blacklight_contrast(h_uv = 288, h_acid = 132, L_void = 0.09):
  void_bg = oklch(L_void, 0.04, h_uv)
  surface = oklch(L_void + 0.05, 0.05, h_uv)
  acid_lime = oklch(0.84, 0.27, h_acid)
  uv_magenta = oklch(0.68, 0.29, h_uv + 32)
  crisp_ink = oklch(0.96, 0.01, h_uv)
  return { bg: void_bg, surface: surface, acid: acid_lime, magenta: uv_magenta, ink: crisp_ink }
```

## Grounded References & Standards
- **W3C**, *CSS Color Module Level 4* (`display-p3` wide-gamut fluorescent gamut mapping).
- **W3C**, *WCAG 2.2* (high-luminance foreground legibility against near-black grounds).
- **CIE 1931 / Oklab**, wide-gamut chroma boundary clamping for non-clipping emission.
