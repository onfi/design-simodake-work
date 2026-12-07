# Spacing & Grid: Continuous Folio Data Layer Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/continuous-folio-data-layer-grid(rail_w=56px, header_h=48px, spread_gap=96px)`

## Intent & Definition
A dual-strata layout architecture for long-form digital folios and multi-spread narratives that separates a **persistent telemetry/navigation data layer** (fixed folio header, section progress rail, live coordinate readout) from a **continuous scrolling content layer** flowing across spread boundaries. The persistent data layer acts as a constant spatial anchor while editorial modules vary freely underneath.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Folio Header Height** | $H_{\text{folio}}$ | $40\text{ px} - 64\text{ px}$ | Fixed top running-head and section-index bar |
| **Coordinate Rail Width** | $W_{\text{rail}}$ | $48\text{ px} - 72\text{ px}$ | Persistent vertical progress/telemetry strip |
| **Spread Cadence Gap** | $G_{\text{spread}}$ | $80\text{ px} - 128\text{ px}$ | Vertical separation between consecutive folio chapters |
| **Safe Content Inset** | $P_{\text{safe}}$ | $24\text{ px} - 48\text{ px}$ | Clearance between persistent data layer and scrolling prose |

## Formula & Procedural Algorithm

Active content viewport $(x_{\text{body}}, y_{\text{body}}, W_{\text{body}}, H_{\text{body}})$ inside viewport $W \times H$:
$$W_{\text{body}} = W - W_{\text{rail}} - 2P_{\text{safe}}, \qquad H_{\text{body}} = H - H_{\text{folio}}$$

Normalized folio progress $p \in [0, 1]$ at scroll offset $y_{\text{scroll}}$ across total document height $H_{\text{doc}}$:
$$p = \text{clamp}\!\left(\frac{y_{\text{scroll}}}{H_{\text{doc}} - H},\ 0,\ 1\right)$$

```text
function compute_continuous_folio_grid(view_w, view_h, folio_h, rail_w, safe_pad, doc_h, scroll_y):
  body_x = rail_w + safe_pad
  body_w = view_w - rail_w - (2 * safe_pad)
  progress = clamp(scroll_y / max(1.0, doc_h - view_h), 0.0, 1.0)
  return {
    data_layer: {
      header: { x: 0, y: 0, w: view_w, h: folio_h },
      rail:   { x: 0, y: folio_h, w: rail_w, h: view_h - folio_h },
      progress: progress
    },
    content_layer: { x: body_x, y: folio_h, w: body_w, visible_h: view_h - folio_h }
  }
```

## Grounded References & Standards
- **Continuous-Scroll Digital Folio Architecture**: Running folio headers and persistent chapter-progress rails across multi-spread documents.
- **Two-Layer HUD / Content Separation**: Non-colliding safe-zone insets isolating fixed telemetry from scrolling editorial flow.
