# Box

`@references/00-layout-primitives/box(padding=1.5rem, border_w=1px, radius_out=8px)`

## Intent & Definition
Atomic surface container that encapsulates uniform padding $p$, surface polarity (`surface`, `surface-container`), optional border stroke $b$, and concentric corner radius. Use `Box` as the foundational padded wrapper for cards, callouts, and panels. Do not use `Box` to enforce horizontal line-measure caps (compose with `@references/00-layout-primitives/center`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `padding` | length (`rem` / `px`) | $\ge 0$ (`8px`–`48px`) | `1.5rem` | Uniform inner padding on all four edges |
| `border_w` | length (`px`) | $\ge 0$ (`0`–`4px`) | `1px` | Optional hairline or brutalist border width |
| `radius_out` | length (`px`) | $\ge 0$ | `8px` | Outer corner radius; inner radius is derived concentrically |

## Formula & Procedural Algorithm
Concentric inner radius and inner content width:
$$r_{\text{in}} = \max(0,\ r_{\text{out}} - p), \quad W_{\text{inner}} = \max(0,\ W_{\text{outer}} - 2p - 2b)$$

```text
function layout_box(outer_w, p, border_w, radius_out, child):
  radius_in = max(0, radius_out - p)
  inner_x = p + border_w
  inner_y = p + border_w
  inner_w = max(0, outer_w - 2 * (p + border_w))
  place(child, x = inner_x, y = inner_y, max_w = inner_w, clip_radius = radius_in)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Box* (intrinsic padded surface primitive).
- **Tonal Surface Elevation Systems** — Surface role polarity and concentric corner-radius containment.
