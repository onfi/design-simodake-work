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
$$S = \min(W, H), \quad T_{\text{obi}} = r_{\text{obi}} \cdot S, \quad A_{\text{artwork}} = S^2 - T_{\text{obi}} \cdot S$$

```text
function layout_sleeve_obi(S, obi_ratio, obi_axis, bleed_px):
  band_t = obi_ratio * S
  sleeve = rect(0, 0, S, S)
  if obi_axis == "vertical":
    obi = rect(x=0, y=0, w=band_t, h=S)
    artwork = rect(x=band_t, y=0, w=S - band_t, h=S)
  else:
    obi = rect(x=0, y=S - band_t, w=S, h=band_t)
    artwork = rect(x=0, y=0, w=S, h=S - band_t)
  return (sleeve, inset(obi, bleed_px), artwork)
```

## Grounded References & Standards
- **1:1 Square Packaging & Belly-Band Architecture**, modular separation of primary cover art and structured catalog metadata.
- **W3C CSS Writing Modes Level 3**, vertical-rl and horizontal-tb typographic alignment inside narrow obi strips.
