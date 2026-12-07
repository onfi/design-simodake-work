# Surface & Elevation: Scratched Celluloid Film Surface
`@references/03-detailed-style-definition/surfaces-and-elevation/scratched-celluloid-film-surface(...)`

## Intent & Definition
Scratched celluloid film surfaces evoke aged analog motion-picture or photographic negatives. They combine fine vertical gate-weave scratches, sparse dust specks, subtle edge halation/vignetting, and silver-halide emulsion grain to give dark or archival surfaces a kinetic, tactile history.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Scratch Density | $N_s$ | $3 - 12\,\text{lines}$ | Active vertical emulsion scratches per frame |
| Scratch Width | $w_s$ | $0.5 - 1.5\,\text{px}$ | Cross-sectional width of each gate scratch |
| Dust Probability | $p_d$ | $0.0005 - 0.003$ | Spatial density of emulsion dust/lint specks |
| Silver Grain | $\alpha_{\text{ag}}$ | $0.04 - 0.12$ | Amplitude of high-frequency silver-halide grain |

## Formula & Procedural Algorithm
Vertical scratches $S_{\text{scratch}}(x, y)$ are modeled as narrow Gaussian filaments with slight horizontal wander $x_j(y)$, combined with sparse dust impulses $D(x, y)$ and $\cos^4$ optical vignetting $V(r)$:
$$S_{\text{scratch}}(x, y) = \sum_{j=1}^{N_s} I_j \exp\left(-\frac{(x - x_j(y))^2}{2 w_s^2}\right) \cdot \mathbb{1}_{[y_{j,0}, y_{j,1}]}(y)$$
$$C_{\text{out}}(x, y) = C_{\text{base}}(x, y) \cdot V(r) + \alpha_{\text{ag}} N_{\text{grain}}(x, y) + S_{\text{scratch}}(x, y) - D(x, y)$$

```text
function apply_celluloid_surface(rgb, x, y, scratches, alpha_ag, p_d):
    scratch_val = 0.0
    for s in scratches:
        if y >= s.y0 and y <= s.y1:
            xj = s.x_base + s.wander * sin(y * 0.03 + s.phase)
            scratch_val += s.intensity * exp(-((x - xj) ** 2) / (2.0 * s.width ** 2))
    grain = alpha_ag * (simplex_noise(x * 1.1, y * 1.1) - 0.5)
    dust = step(1.0 - p_d, hash2d(floor(x), floor(y))) * 0.35
    return clamp(rgb + vec3(grain + scratch_val - dust), 0.0, 1.0)
```

## Grounded References & Standards
- Optical $\cos^4(\theta)$ Vignetting Law and silver-halide sensitometry.
- W3C SVG Filter Effects (`feTurbulence`, `feColorMatrix`) and `screen`/`lighten` blend compositing.
- Archival film restoration literature (vertical gate-weave scratch and dust-impulse models).
