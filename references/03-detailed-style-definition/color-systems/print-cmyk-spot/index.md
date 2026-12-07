# Color System: Print CMYK & Spot-Color

`@references/03-detailed-style-definition/color-systems/print-cmyk-spot(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Rich Black**: Use $(60, 40, 40, 100)$ ($\text{TAC} = 240\%$) for large dark solids.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function validate_cmyk_fill(C, M, Y, K, is_small_text):
  tac = C + M + Y + K
  assert tac <= 300   // ISO 12647-2 coated limit
  if is_small_text:
    assert (C, M, Y, K) == (0, 0, 0, 100)   // Pure black with overprint
  return true
```

## Grounded References & Standards
- **ISO 12647-2**, *Graphic technology — Process control for the production of half-tone colour separations, proof and production prints* ($\text{TAC} \le 300\%$).
- **ISO 15930-7**, *PDF/X-4* (`OutputIntents` & ICC color management).
- **Japan Color 2001 Coated**, standard CMYK offset profile.
