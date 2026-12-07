# Media Deep-Dive: External Stock Licensing & User Confirmation

`@references/04-page-and-asset-production/media/external-licensing-and-user-check(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition
- Zero external stock assets may be embedded without explicit user confirmation of commercial/editorial scope ($P_{\text{cleared}} = 1.0$).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function check_stock_license(license, is_commercial, has_release):
  if license in {"CC-NC", "CC-ND"} and is_commercial: return "REJECT"
  if license == "Editorial" and is_commercial:        return "REJECT"
  if not has_release:                                 return "ASK_USER_CONFIRMATION"
  return "CLEARED"
```

## Grounded References & Standards
- **Creative Commons** (`CC0`, `CC-BY`, `NC`, `ND` legal deeds).
- **Unsplash License** & commercial/editorial release standards.
