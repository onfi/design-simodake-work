# Logo Deep-Dive: Mascot & Responsive Lockups

`@references/03-detailed-style-definition/logos/mascot-and-responsive-lockups(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- Enforce exclusion margin $m \ge 0.5\,H_{\text{cap}}$ around all 4 edges at every breakpoint.
- Verify crisp silhouette at $20\text{ mm}$ print and $64\text{ px}$ web.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function render_logo(available_width_px):
  if available_width_px >= 120: return CombinationMark_Horizontal
  elif available_width_px >= 48: return StackedMark_or_Wordmark
  else: return Standalone_Pictorial_or_Lettermark  // 16px - 32px favicon
```

## Grounded References & Standards
- **W3C**, *SVG 2* responsive `viewBox` & media-adaptive mark simplification.
- **Paul Rand (1993)**, *Design, Form, and Chaos*.
