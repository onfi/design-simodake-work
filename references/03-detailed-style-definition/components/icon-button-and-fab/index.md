# Component: Icon Button and Floating Action Button

`@references/03-detailed-style-definition/components/icon-button-and-fab(hitbox_dp=44, icon_px=20, elevation_level=2)`

## Intent & Definition
- Compact square or circular action triggers for toolbars, card headers, and primary mobile canvas actions (FAB).
- Separates the visual icon glyph ($16$–$24\text{ px}$) from the invisible touch hitbox ($\ge 44\times 44\text{ dp}$) and mandates an accessible label or tooltip.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hitbox_dp` | dp | $44$–$56$ | `44` | Minimum square touch target dimension |
| `icon_px` | px | $16$–$28$ | `20` | Inner SVG glyph bounding box size |
| `elevation_level` | integer | $0$–$4$ | `2` | Shadow tier (0 for toolbar icon, 2–4 for FAB) |

## Formula & Procedural Algorithm
Hitbox padding $P_{\text{pad}}$ centers the glyph inside the motor-safe target:
$$P_{\text{pad}} = \frac{D_{\text{hitbox}} - D_{\text{icon}}}{2}, \quad A_{\text{hit}} = D_{\text{hitbox}}^2 \ge 1936\text{ dp}^2$$

```text
function render_icon_button(glyph, aria_label, hitbox = 44, icon_size = 20):
  assert len(aria_label) > 0
  pad = (hitbox - icon_size) / 2
  draw_touch_target(w = hitbox, h = hitbox, padding = pad)
  draw_centered_svg(glyph, size = icon_size)
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.5.5 Target Size* & *SC 4.1.2 Name, Role, Value*.
- **Paul Fitts (1954)**, *The Information Capacity of the Human Motor System* (Fitts's Law).
