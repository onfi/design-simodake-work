# Typography: Concrete Spatial Pattern Poetry

`@references/03-detailed-style-definition/typography/concrete-spatial-pattern-poetry(cell_aspect=1.0, density_threshold=0.50, grid_cols=40)`

## Intent & Definition
Visual-spatial typography where the geometric arrangement of characters, whitespace, and line breaks forms a recognizable silhouette, architectural diagram, or rhythmic field. Text functions simultaneously as semantic prose and a 2D spatial figure on a calibrated character lattice.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cell_aspect` | width / height | $0.50 - 1.20$ | `1.0` | Aspect ratio of each monospace character cell |
| `density_threshold` | normalized | $0.10 - 0.90$ | `0.50` | Scalar silhouette cutoff above which text characters are placed |
| `grid_cols` | columns | $20 - 120$ | `40` | Total horizontal character columns in the pattern canvas |

## Formula & Procedural Algorithm
Given a 2D scalar silhouette field $S(u, v) \in [0, 1]$ sampled at lattice cell $(i, j)$ with row count $R = \text{round}(C \cdot \alpha_{\text{cell}} \cdot H/W)$:

$$\text{emit}(i, j) = \begin{cases} \text{next\_char}(T), & S\!\left(\frac{i}{C},\ \frac{j}{R}\right) \ge \tau_{\text{dens}} \\ \text{SPACE}, & \text{otherwise} \end{cases}$$

```text
function map_text_to_spatial_silhouette(text, silhouette_fn, grid_cols = 40, grid_rows = 24, density_threshold = 0.50):
  rows = []
  cursor = 0
  clean_text = collapse_whitespace(text)
  for j in range(grid_rows):
    line = ""
    v = j / max(1, grid_rows - 1)
    for i in range(grid_cols):
      u = i / max(1, grid_cols - 1)
      if silhouette_fn(u, v) >= density_threshold:
        line += clean_text[cursor % len(clean_text)]
        cursor += 1
      else:
        line += " "
    rows.append(line)
  return rows
```

## Grounded References & Standards
- **Concrete & Spatial Poetry Composition** (isomorphic semantic-visual structure and negative-space figure-ground).
- **Unicode Standard**, *Fixed-Pitch Character Lattice & Box-Drawing Alignment*.
