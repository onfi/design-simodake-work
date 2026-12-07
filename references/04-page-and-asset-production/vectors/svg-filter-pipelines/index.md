# Vector Deep-Dive: SVG Filter Pipelines (Perlin Noise & Duotone)

`@references/04-page-and-asset-production/vectors/svg-filter-pipelines(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function build_duotone_noise_filter(freq = 0.015, octaves = 4, seed = 42):
  n = feTurbulence(type = "fractalNoise", baseFrequency = freq, numOctaves = octaves, seed = seed)
  return feColorMatrix(in = n, type = "matrix", values = duotone_5x4_matrix)
```

## Grounded References & Standards
- **Ken Perlin (1985)**, *An Image Synthesizer*, SIGGRAPH.
- **W3C**, *Filter Effects Module Level 1* (`feTurbulence`, `feColorMatrix`, `feDisplacementMap`).
