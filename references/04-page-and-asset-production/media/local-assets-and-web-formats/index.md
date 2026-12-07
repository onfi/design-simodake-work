# Media Deep-Dive: Local Assets, Favicons, OGP & Print Prepress

`@references/04-page-and-asset-production/media/local-assets-and-web-formats(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function preflight_print_asset(w_px, w_in, scale, tac, has_bleed_3mm):
  ppi_eff = w_px / (w_in * scale)
  assert ppi_eff >= 300 and tac <= 300 and has_bleed_3mm
```

## Grounded References & Standards
- **ISO 15930-7** (`PDF/X-4`), **Japan Color 2001 Coated**, **ISO 12647-2** ($\text{TAC} \le 300\%$).
- **Open Graph Protocol** (`1200×630`) & **Andrew Somers / Myndex**, *APCA*.
