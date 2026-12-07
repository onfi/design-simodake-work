# Vector Asset: Postmodern Geometric Squiggle and Confetti Pattern

`@references/04-page-and-asset-production/vectors/memphis-squiggle-confetti-pattern(tile_size=160, squiggle_amp=8, squiggle_freq=3, confetti_count=14)`

## Intent & Definition
A seamlessly repeating geometric surface pattern combining sinusoidal or zigzag squiggle strokes with scattered primitive confetti (triangles, pills, hollow circles, and short bars). Adds playful, high-energy graphic texture to cards, badges, and section backdrops.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tile_size` | `px` | `80`–`320` | `160` | Square `<pattern>` tile width and height |
| `squiggle_amp` | `px` | `3`–`20` | `8` | Peak amplitude of the wave/zigzag squiggle stroke |
| `squiggle_freq` | cycles | `2`–`8` | `3` | Number of wave cycles per squiggle segment |
| `confetti_count` | integer | `4`–`36` | `14` | Number of deterministic confetti primitives per tile |

## Formula & Procedural Algorithm
A squiggle segment of length $L$ along local axis $t \in [0, 1]$ is sampled as:
$$x(t) = t \cdot L, \quad y(t) = A \sin(2\pi f t)$$
where $A = \text{squiggle\_amp}$ and $f = \text{squiggle\_freq}$. Confetti positions $(x_k, y_k)$ and orientations $\phi_k$ are generated via a deterministic Halton or linear congruential sequence in $[0, S)^2$. To guarantee seamless tiling across `<pattern width="S" height="S">`, any motif whose bounding radius $r$ crosses a tile edge ($x_k < r$ or $x_k > S - r$, similarly for $y_k$) is duplicated at $(x_k \pm S, y_k \pm S)$ across the toroidal boundary.

```text
function generate_confetti_tile(S, amp, freq, count, seed):
  rng = init_lcg(seed)
  shapes = ["triangle", "pill", "hollow_circle", "squiggle"]
  for k in range(count):
    cx = rng.next_float() * S
    cy = rng.next_float() * S
    angle = rng.next_float() * 360
    kind = shapes[k % len(shapes)]
    for dx in (-S, 0, S):
      for dy in (-S, 0, S):
        if -24 <= cx + dx <= S + 24 and -24 <= cy + dy <= S + 24:
          draw_confetti_motif(kind, cx + dx, cy + dy, angle, amp, freq)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<pattern patternUnits="userSpaceOnUse">`, `<path>`, `stroke-linecap="round"`).
- **Toroidal Tile Wrapping**, *2D Periodic Boundary Conditions for Seamless Texture Synthesis*.
