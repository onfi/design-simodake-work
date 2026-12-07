# Media: Instant Print and Contact Sheet Frames

`@references/04-page-and-asset-production/media/instant-print-and-contact-sheet-frames(frame_mode="instant-print", border_top_px=14, border_bottom_px=44, tilt_deg=-1.8)`

## Intent & Definition
Presents photographs inside tactile analog-inspired borders—either asymmetric instant-print margins (wider bottom chin for handwritten-style captions) or darkroom contact-sheet strips with frame numbers and sprocket perforations.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `frame_mode` | enum | `"instant-print"`, `"contact-sheet"` | `"instant-print"` | Single asymmetric card or multi-frame film strip |
| `border_top_px` | pixels | $8$–$24$ | `14` | Top and side paper margin width |
| `border_bottom_px` | pixels | $24$–$64$ | `44` | Weighted bottom chin margin for captioning |
| `tilt_deg` | degrees | $-5.0$–$+5.0$ | `-1.8` | Subtle rotational scatter angle for physical tactility |

## Formula & Procedural Algorithm
Total outer frame dimensions $(W_{\text{frame}}, H_{\text{frame}})$ for an inner image of size $(W_i, H_i)$ with side/top border $b_s$ and bottom chin $b_b$:
$$W_{\text{frame}} = W_i + 2\,b_s, \qquad H_{\text{frame}} = H_i + b_s + b_b$$
Caption baseline sits centered inside the bottom chin at $y_{\text{cap}} = H_i + b_s + 0.55\,b_b$.

```text
function layout_instant_frame(img_w, img_h, border_side, border_bottom, tilt_deg):
  frame_w = img_w + 2 * border_side
  frame_h = img_h + border_side + border_bottom
  caption_y = img_h + border_side + (border_bottom * 0.55)
  return (frame_w, frame_h, caption_y, tilt_deg)
```

## Grounded References & Standards
- **ISO 1007 / 35mm Film Perforation Geometry** (frame pitch and sprocket spacing for contact sheets).
- **W3C CSS Transforms Module Level 1** (2D rotation around center origin).
