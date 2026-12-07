# Aesthetics: Color Harmony Perceptual Geometry

`@references/00-aesthetics/color-harmony-perceptual-geometry(hue_step_deg=30, chroma_balance=0.85)`

## Intent & Definition
- Models color harmony as geometric relationships (complementary, triadic, analogous, split-complementary) inside perceptually uniform OKLCH space rather than distorted sRGB/HSL wheels.
- Balances perceptual weight by scaling chroma inversely with lightness extremes.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_step_deg` | degrees | $15$–$180$ | `30` | Angular separation between harmonic hue anchors |
| `chroma_balance` | ratio | $0.5$–$1.0$ | `0.85` | Perceptual chroma dampening factor |

## Formula & Procedural Algorithm
Harmonic hue angles $h_k$ and perceptual distance $\Delta E_{\text{OK}}$ between palette stops $(L_i, C_i, h_i)$:
$$h_k = (h_0 + k \cdot \Delta h) \bmod 360^\circ, \quad \Delta E_{\text{OK}} = \sqrt{(\Delta L)^2 + (\Delta a)^2 + (\Delta b)^2}$$

```text
function generate_harmonic_oklch(L0, C0, h0, scheme = "split_complementary"):
  angles = [0, 150, 210] if scheme == "split_complementary" else [0, 120, 240]
  return [(L0, C0 * 0.85, (h0 + a) % 360) for a in angles]
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *A Perceptual Color Space for Image Processing (Oklab/OKLCH)*.
- **Johannes Itten (1961)**, *The Art of Color* (geometric hue chords).
