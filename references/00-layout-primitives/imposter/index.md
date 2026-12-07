# Imposter

`@references/00-layout-primitives/imposter(margin=16px, fixed=true)`

## Intent & Definition
Positions an overlay (modal dialog, lightbox, floating notice) centered at $(0.5\,W, 0.5\,H)$ over its container or viewport while clamping its dimensions to $(W - 2m,\ H - 2m)$ so it never clips off-screen. Use `Imposter` for centered overlays and modals. Do not use `Imposter` for inline badges or tooltips anchored to a trigger element.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `margin` | length (`px` / `rem`) | $\ge 16\text{ px}$ | `16px` | Minimum safe margin between overlay and container/viewport edges |
| `fixed` | boolean | `true \| false` | `true` | `true` for viewport-fixed overlay; `false` for parent-container relative |

## Formula & Procedural Algorithm
Clamped overlay dimensions and centered coordinates:
$$W_{\text{out}} = \min(W_{\text{overlay}},\ W_{\text{view}} - 2m), \quad H_{\text{out}} = \min(H_{\text{overlay}},\ H_{\text{view}} - 2m)$$

```text
function layout_imposter(view_W, view_H, overlay_W, overlay_H, margin):
  w = min(overlay_W, max(0, view_W - 2 * margin))
  h = min(overlay_H, max(0, view_H - 2 * margin))
  place_overlay(x = (view_W - w) / 2, y = (view_H - h) / 2, w = w, h = h)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Imposter* (bounded centered overlay).
- **W3C WAI-ARIA Authoring Practices Guide (APG)** — Dialog (Modal) viewport containment.
