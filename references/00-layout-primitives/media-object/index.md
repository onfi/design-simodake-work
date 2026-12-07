# Media Object

`@references/00-layout-primitives/media-object(media_w=48px, gap=1rem, align=start)`

## Intent & Definition
Decoupled 2-part horizontal row pairing a fixed-size media/avatar/icon slot ($W_m$) on the leading edge with a fluid, non-wrapping text body ($W_{\text{body}}$) on the trailing edge. Use `Media Object` for comments, author bios, notification items, and feature list rows. Do not use `Media Object` when the media slot should stack above text on narrow containers (use `@references/00-layout-primitives/sidebar`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `media_w` | length (`px` / `rem`) | `24px`–`120px` | `48px` | Fixed width of the leading media slot |
| `gap` | length (`rem` / `px`) | `8px`–`24px` | `1rem` | Horizontal separation between media and text body |
| `align` | enum | `start \| center` | `start` | Vertical alignment of media relative to text body |

## Formula & Procedural Algorithm
Trailing text body width invariant:
$$W_{\text{body}} = \max(0,\ W_{\text{container}} - W_m - g)$$

```text
function layout_media_object(container_W, media_w, gap, media, body):
  body_w = max(0, container_W - media_w - gap)
  place(media, x = 0, y = 0, w = media_w)
  place(body, x = media_w + gap, y = 0, w = body_w)
```

## Grounded References & Standards
- **Nicole Sullivan (2009)**, *Object-Oriented CSS (OOCSS): The Media Object* (decoupled structure/skin 2-part row).
