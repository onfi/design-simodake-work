# Illustration: Woodblock Folk Symbol Print

`@references/04-page-and-asset-production/illustrations/woodblock-folk-symbol-print(scale_factor=1.0, contrast_floor=75, grain_depth=0.4, registration_jitter=1.5)`

## Intent & Definition
Relief-carved folkloric iconography built from bold flat ink planes, directional woodgrain texture, slight multi-block registration jitter, and symbolic planar silhouettes. Suited for heritage storytelling, cultural editorial features, craft packaging, and expressive emblem systems.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `grain_depth` | normalized | $0.1\text{–}0.8$ | `0.4` | Strength of directional woodgrain ink dropouts |
| `registration_jitter` | px | $0.0\text{–}4.0$ | `1.5` | Maximum translational offset between color blocks |

## Formula & Procedural Algorithm
Each carved color block $M_k(x,y) \in \{0, 1\}$ is shifted by a small registration offset $\boldsymbol{\delta}_k = (\delta_x, \delta_y)$ with $\|\boldsymbol{\delta}_k\|_\infty \le \text{registration\_jitter}$, then modulated by anisotropic woodgrain noise $G(x,y) \in [0, 1]$ so ink coverage follows:
$$I_k(x,y) = \text{step}\!\left(\tau_{\text{ink}},\, M_k(x - \delta_{k,x},\, y - \delta_{k,y}) \cdot \left(1 - \alpha_g \cdot G(x,y)\right)\right)$$
where $\alpha_g$ is `grain_depth` and $\tau_{\text{ink}} \approx 0.5$.

```text
function render_woodblock_print(blocks, palette, grain_depth, registration_jitter):
  paper = init_warm_fibrous_canvas()
  grain = generate_anisotropic_noise(scale_x = 12, scale_y = 120)
  for idx, block_mask in enumerate(blocks):
    dx, dy = sample_uniform(-registration_jitter, registration_jitter, dims = 2)
    shifted = translate_mask(block_mask, dx, dy)
    ink_alpha = clamp(shifted * (1.0 - grain_depth * grain), 0.0, 1.0)
    composite_multiply(paper, palette[idx], alpha = ink_alpha)
  return paper
```

## Grounded References & Standards
- **W3C**, *SVG 2* & *Filter Effects Module Level 1* (`feTurbulence` anisotropic scaling for woodgrain and paper fibers).
- **ISO 12647-2**, spot-ink overprint trapping and registration tolerance modeling.
