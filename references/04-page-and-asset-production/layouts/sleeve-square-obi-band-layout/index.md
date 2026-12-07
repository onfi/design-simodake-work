# Layout: Sleeve Square Obi Band

`@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout(obi_ratio=0.22, obi_axis=vertical, bleed_px=12px)`

## Intent & Definition
Square $1:1$ packaging or editorial frame overlaid with a high-contrast vertical or horizontal wraparound belly band (obi) that carries bilingual metadata, catalog codes, and focal endorsements without obscuring the primary square artwork.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `obi_ratio` | ratio | $0.16\text{–}0.32$ | `0.22` | Width (or height) of the wraparound obi band relative to the square side |
| `obi_axis` | enum | `vertical \| horizontal` | `vertical` | Orientation of the obi band across the square sleeve |
| `bleed_px` | length | $8\text{–}24\text{px}$ | `12px` | Internal safe-area inset for catalog codes and spine typography |

## Formula & Procedural Algorithm
On the $1:1$ square unit canvas $\Omega = [0, 1]^2$ (mapped to physical side $S = \min(W, H)$ via $(X, Y) = (uS, vS)$) with obi ratio $r = \text{obi\_ratio}$ and normalized bleed $b = \text{bleed\_px} / S$, the sleeve partitions as $\Omega = R_{\text{obi}} \sqcup R_{\text{artwork}}$:
- Vertical axis: $R_{\text{obi}} = [0, r] \times [0, 1]$, $R_{\text{artwork}} = [r, 1] \times [0, 1]$
- Horizontal axis: $R_{\text{obi}} = [0, 1] \times [1 - r, 1]$, $R_{\text{artwork}} = [0, 1] \times [0, 1 - r]$
with safe-area inset $R_{\text{obi,safe}} = [x_0 + b, x_1 - b] \times [y_0 + b, y_1 - b]$ and area measures $\mu(R_{\text{obi}}) = r$, $\mu(R_{\text{artwork}}) = 1 - r$ ($\mu(R_{\text{obi}}) + \mu(R_{\text{artwork}}) = 1$).

```text
function layout_sleeve_obi(W, H, obi_ratio, obi_axis, bleed_px):
  S = min(W, H)
  b = bleed_px / S
  if obi_axis == "vertical":
    R_obi = rect(0.0, 0.0, obi_ratio, 1.0)
    R_art = rect(obi_ratio, 0.0, 1.0 - obi_ratio, 1.0)
  else:
    R_obi = rect(0.0, 1.0 - obi_ratio, 1.0, obi_ratio)
    R_art = rect(0.0, 0.0, 1.0, 1.0 - obi_ratio)
  R_obi_safe = inset(R_obi, b)
  return (scale(R_obi_safe, S, S), scale(R_art, S, S))
```

## Grounded References & Standards
- **1:1 Square Packaging & Belly-Band Architecture**, modular separation of primary cover art and structured catalog metadata.
- **W3C CSS Writing Modes Level 3**, vertical-rl and horizontal-tb typographic alignment inside narrow obi strips.
