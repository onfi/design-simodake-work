# Color System: Neon Emissive Cyber

`@references/03-detailed-style-definition/color-systems/neon-emissive-cyber(bg_lightness=0.10, neon_chroma=0.28)`

## Intent & Definition
Pairs ultra-low-luminance void backgrounds with high-chroma emissive accents (cyan, magenta, electric lime) to simulate self-luminous displays and nocturnal HUD environments.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `bg_lightness` | OKLCH $L$ | $0.08\text{–}0.14$ | `0.10` | Deep void background lightness |
| `neon_chroma` | OKLCH $C$ | $0.20\text{–}0.33$ | `0.28` | High-saturation emissive accent chroma |

## Formula & Procedural Algorithm
Emissive accents maintain high lightness $L \in [0.72, 0.85]$ against a dark void $L_{\text{bg}} \le 0.12$ to maximize perceived glow without halation:
$$\Delta L = L_{\text{emissive}} - L_{\text{bg}} \ge 0.62, \qquad C_{\text{emissive}} \ge 0.22$$

```text
function build_neon_cyber_palette(h_primary = 195, h_secondary = 325):
  void_bg = oklch(0.10, 0.015, h_primary)
  surface = oklch(0.15, 0.020, h_primary)
  neon_a = oklch(0.80, 0.26, h_primary)
  neon_b = oklch(0.72, 0.28, h_secondary)
  ink = oklch(0.95, 0.01, h_primary)
  return { bg: void_bg, surface: surface, primary: neon_a, accent: neon_b, ink: ink }
```

## Grounded References & Standards
- **W3C**, *CSS Color Module Level 4* (`display-p3` wide-gamut emissive primaries).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* wide-gamut chroma boundaries.
- **Andrew Somers / Myndex**, *APCA* dark-mode polarity contrast compensation.
