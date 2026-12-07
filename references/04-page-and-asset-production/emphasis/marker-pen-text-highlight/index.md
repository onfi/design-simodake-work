# Emphasis: Marker Pen Text Highlight

`@references/04-page-and-asset-production/emphasis/marker-pen-text-highlight(height_ratio=0.45, skew_deg=-6, opacity=0.35)`

## Intent & Definition
Places a translucent, slightly skewed background swatch behind a key phrase in a headline or callout, evoking a physical highlighter stroke without altering line height or glyph metrics.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `height_ratio` | ratio | $0.30\text{–}0.85$ | `0.45` | Fraction of line box height covered by the stroke |
| `skew_deg` | degrees | $-12\text{–}0$ | `-6` | Horizontal shear angle for organic pen feel |
| `opacity` | alpha | $0.20\text{–}0.55$ | `0.35` | Translucent fill alpha to preserve text contrast |

## Formula & Procedural Algorithm
The highlight box sits at $z = -1$ relative to the text baseline, covering the lower portion of the x-height:
$$y_{\text{mark}} = y_{\text{base}} - h_{\text{line}} \cdot r_{\text{height}}, \quad \text{shear}_x = \tan(\theta_{\text{skew}})$$

```text
function draw_marker_highlight(text_bounds, height_ratio = 0.45, skew_deg = -6, alpha = 0.35):
  mark_h = text_bounds.h * height_ratio
  mark_y = text_bounds.y + text_bounds.h - mark_h
  draw_skewed_rect(text_bounds.x - 4, mark_y, text_bounds.w + 8, mark_h, skew_deg, alpha)
  assert apca_contrast(text_fg, composite(mark_bg, page_bg, alpha)) >= 75
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Selective typographic emphasis).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ over composited highlight tint).
