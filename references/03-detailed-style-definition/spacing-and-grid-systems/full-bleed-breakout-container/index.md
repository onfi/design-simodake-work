# Spacing & Grid: Full-Bleed Breakout Container

`@references/03-detailed-style-definition/spacing-and-grid-systems/full-bleed-breakout-container(...)`

## Intent & Definition
A multi-track horizontal framing system that centers standard prose within a comfortable reading measure while allowing designated media, callouts, or hero bands to break out to a wider content track or span the full $100\%$ viewport width—without breaking document flow or requiring negative-margin hacks.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Prose Max Width** | $W_{\text{prose}}$ | $65\text{ ch} - 75\text{ ch}$ ($\approx 640\text{ px} - 760\text{ px}$) | Centered narrow track for body text |
| **Popout / Wide Width** | $W_{\text{wide}}$ | $960\text{ px} - 1200\text{ px}$ | Extended track for tables, diagrams, and galleries |
| **Outer Gutter** | $G_{\text{edge}}$ | $16\text{ px} - 48\text{ px}$ | Minimum viewport-edge padding on narrow screens |
| **Full-Bleed Span** | $W_{\text{bleed}}$ | $100\%$ viewport width | Edge-to-edge track for immersive bands |

## Formula & Procedural Algorithm

Symmetric track decomposition for viewport width $W_{\text{vp}}$:
$$W_{\text{center}} = \min(W_{\text{prose}},\ W_{\text{vp}} - 2G_{\text{edge}})$$
$$W_{\text{side}} = \frac{W_{\text{vp}} - W_{\text{center}}}{2}$$

```text
function compute_breakout_tracks(viewport_w, prose_max, wide_max, edge_gutter):
  center_w = min(prose_max, viewport_w - 2 * edge_gutter)
  wide_w = min(wide_max, viewport_w - 2 * edge_gutter)
  popout_wing = max(0, (wide_w - center_w) / 2)
  bleed_wing = max(0, (viewport_w - wide_w) / 2)
  return { bleed_wing: bleed_wing, popout_wing: popout_wing, center_w: center_w }
```

## Grounded References & Standards
- **Named Track Layout Architecture**: Symmetric multi-tier centering with intentional edge-to-edge breakouts.
- **Measure Preservation**: Protecting prose readability inside full-width editorial canvases.
