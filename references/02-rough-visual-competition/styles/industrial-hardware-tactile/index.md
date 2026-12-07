# Style Deep-Dive: Industrial Hardware Tactile

`@references/02-rough-visual-competition/styles/industrial-hardware-tactile(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 6px, Border: 1.5px bevel, Shadow: 0px 4px 8px physical, Chroma: 0.16, TypeRatio: 1.250, Media: 0.30, Motion: 0.30)`
- Physical hardware-inspired interface language featuring anodized aluminum or matte polycarbonate surfaces, recessed LCD/OLED readouts, knurled rotary controls, tactile mechanical switches, and safety-orange or amber status indicators.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/neumorphic-extruded-relief`, `@references/03-detailed-style-definition/typography/technical-developer-mono`, `@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `75` | Minimum luminance contrast for engraved labels and LED readouts |
| `radius_scale` | multiplier | $0.5$–$1.5$ | `1.0` | Corner radius multiplier (machined chassis favors `6px`) |

## Formula & Procedural Algorithm
Physical key-travel depression $\Delta y$ and dual-bevel highlight/shadow balance:
$$y_{\text{pressed}} = y_0 + 2\text{ px}, \quad \text{Bevel}_{\text{top}} = +12\%\ L, \quad \text{Bevel}_{\text{bottom}} = -18\%\ L$$

```text
function render_tactile_switch(w, h, is_pressed, radius_scale = 1.0):
  r = 6 * radius_scale
  offset_y = 2 if is_pressed else 0
  draw_recessed_well(w, h, radius = r, fill = oklch(0.22, 0.01, 250))
  draw_keycap(w - 4, h - 4, y = offset_y, radius = r - 1,
              top_bevel = oklch(0.45, 0.01, 250), bottom_bevel = oklch(0.18, 0.01, 250))
```

## Grounded References & Standards
- **IEC / ISO Hardware Control Ergonomics**, *Tactile Feedback, Detents & Status Indicators*.
- **Dieter Rams / Industrial Design Principles**, *Honest Materials & Functional Clarity*.
