# RAM Grid (Repeat, Auto, Minmax)

`@references/00-layout-primitives/ram-grid(min_track=150px, mode=auto-fit, gap=1rem)`

## Intent & Definition
Breakpoint-free responsive grid (`repeat(auto-fit, minmax(min_track, 1fr))`) that automatically computes column count from available container width and stretches tracks equally (`1fr`) to fill each row. Use `RAM Grid` for responsive card/tile matrices. Do not use `RAM Grid` when orphan items on the last row must align to a strict fixed column count (use `@references/00-layout-primitives/grid` or explicit column tracks).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_track` | length (`px` / `rem`) | `120px`–`360px` | `150px` | Minimum track width before wrapping |
| `mode` | enum | `auto-fit \| auto-fill` | `auto-fit` | Collapse empty tracks (`auto-fit`) or preserve them (`auto-fill`) |
| `gap` | length (`rem` / `px`) | $\ge 0$ | `1rem` | Uniform row and column gap |

## Formula & Procedural Algorithm
Column count $C$ and stretched track width $W_{\text{track}}$:
$$C = \max\left(1,\ \left\lfloor \frac{W_{\text{container}} + g}{W_{\min} + g} \right\rfloor\right), \quad W_{\text{track}} = \frac{W_{\text{container}} - (C - 1)g}{C}$$

```text
function layout_ram_grid(items, container_W, min_track, mode, gap):
  max_cols = max(1, floor((container_W + gap) / (min_track + gap)))
  cols = min(max_cols, len(items)) if mode == "auto-fit" else max_cols
  track_w = (container_W - (cols - 1) * gap) / cols
  for i, item in enumerate(items):
    place(item, x = (i % cols) * (track_w + gap), y = floor(i / cols) * (item.height + gap), w = track_w)
```

## Grounded References & Standards
- **Jen Simmons (2018)**, *Intrinsic Web Design* — RAM (`repeat(auto-fit, minmax(..., 1fr))`).
- **W3C CSS Grid Layout Module Level 1** — `repeat()`, `auto-fit`, `auto-fill`, `minmax()`.
