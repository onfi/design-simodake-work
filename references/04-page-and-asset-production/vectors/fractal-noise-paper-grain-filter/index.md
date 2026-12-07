# Vector Asset: Fractal Noise Paper Grain Filter

`@references/04-page-and-asset-production/vectors/fractal-noise-paper-grain-filter(base_freq=0.65, octaves=3, seed=42, grain_opacity=0.08)`

## Intent & Definition
A zero-bitmap, procedural surface-grain pipeline using SVG filter primitives to synthesize tactile paper fiber and film grain over flat vector or solid backgrounds. Adds organic micro-texture without external raster assets.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `base_freq` | cycles/px | `0.20`–`1.50` | `0.65` | Fundamental spatial frequency of `<feTurbulence>` |
| `octaves` | integer | `1`–`5` | `3` | Number of fractional Brownian motion (fBm) octaves |
| `seed` | integer | `0`–`9999` | `42` | Deterministic pseudo-random seed for repeatable grain |
| `grain_opacity` | ratio | `0.02`–`0.20` | `0.08` | Final alpha weight applied to the desaturated noise layer |

## Formula & Procedural Algorithm
The filter synthesizes multi-octave Perlin fractal noise $N(x, y) = \sum_{k=0}^{O-1} 2^{-k} \, \text{noise}(2^k f_0 x, 2^k f_0 y)$, desaturates it to luminance, and scales its alpha channel by $\alpha = \text{grain\_opacity}$:
$$L(x, y) = 0.2126 R + 0.7152 G + 0.0722 B, \qquad A_{\text{out}}(x, y) = \alpha \cdot A_{\text{in}}(x, y)$$

```text
function build_paper_grain_filter(base_freq, octaves, seed, grain_opacity):
  define_filter(id="paper-grain"):
    feTurbulence(type="fractalNoise", baseFrequency=base_freq, numOctaves=octaves, seed=seed, result="raw")
    feColorMatrix(in="raw", type="saturate", values="0", result="mono")
    feComponentTransfer(in="mono", result="faded"):
      feFuncA(type="linear", slope=grain_opacity, intercept=0)
    feBlend(in="SourceGraphic", in2="faded", mode="multiply")
```

## Grounded References & Standards
- **Ken Perlin (1985)**, *An Image Synthesizer* (`fractalNoise` / fBm synthesis).
- **W3C**, *Filter Effects Module Level 1* (`<feTurbulence>`, `<feColorMatrix>`, `<feComponentTransfer>`, `<feBlend>`).
