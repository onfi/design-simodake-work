# Typography: Modular Ratio & Musical Scale

`@references/03-detailed-style-definition/typography/modular-ratio-musical-scale(base_px=16, ratio=1.250, steps_up=5, steps_down=2)`

## Intent & Definition
Mathematical type hierarchy derived from classical musical intervals—minor third ($1.200$), major third ($1.250$), perfect fourth ($1.333$), augmented fourth ($1.414$), perfect fifth ($1.500$), and golden ratio ($1.618$). Guarantees proportional harmony across every heading, body, and caption level.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `base_px` | pixels | $14 - 20$ | `16` | Root body size ($n = 0$) |
| `ratio` | musical ratio | $1.125 - 1.618$ | `1.250` | Geometric multiplier between adjacent steps |
| `steps_up` | integer | $3 - 7$ | `5` | Number of display/heading steps above base |
| `steps_down` | integer | $1 - 3$ | `2` | Number of caption/micro steps below base |

## Formula & Procedural Algorithm
Given base size $f_0$ and ratio $r$:

$$f_n = f_0 \cdot r^n, \qquad n \in \{-d,\ \dots,\ 0,\ \dots,\ u\}$$

```text
function build_modular_scale(base_px = 16, ratio = 1.250, steps_down = 2, steps_up = 5):
  scale = {}
  for n in range(-steps_down, steps_up + 1):
    scale[n] = round(base_px * (ratio ** n), 2)
  return scale
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (Chapter 8: Shaping the Page / Musical Intervals).
- **Tim Brown (2011)**, *More Meaningful Typography* (Modular Scale methodology).
