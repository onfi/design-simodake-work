# Spacing & Grid: High-Density Dashboard Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/high-density-dashboard-grid(...)`

## Intent & Definition
A compact, information-rich spatial system engineered for analytical consoles, data tables, and operational monitoring views. It compresses macro margins and gutters to maximize above-the-fold data visibility while preserving crisp $4\text{ px}$ micro-separations and strict tabular alignment so dense metrics remain scannable without visual crowding.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Micro Cell Padding** | $p_{\text{cell}}$ | $4\text{ px} - 8\text{ px}$ (vertical), $8\text{ px} - 12\text{ px}$ (horizontal) | Compact breathing room inside data cells |
| **Panel Gutter** | $G_{\text{panel}}$ | $8\text{ px} - 16\text{ px}$ | Tight separation between adjacent widget cards |
| **Panel Inner Padding** | $p_{\text{panel}}$ | $12\text{ px} - 16\text{ px}$ | Internal inset for chart and KPI containers |
| **Row Height** | $H_{\text{row}}$ | $28\text{ px} - 36\text{ px}$ | Fixed vertical cadence for high-density tables |

## Formula & Procedural Algorithm

Information density ratio $\rho_{\text{info}}$ for a viewport of height $H_{\text{vp}}$ and header overhead $H_{\text{chrome}}$:
$$N_{\text{visible\_rows}} = \left\lfloor \frac{H_{\text{vp}} - H_{\text{chrome}} - 2p_{\text{panel}}}{H_{\text{row}}} \right\rfloor$$

```text
function layout_dense_grid(viewport_w, min_tile_w, panel_gutter):
  cols = max(1, floor((viewport_w + panel_gutter) / (min_tile_w + panel_gutter)))
  tile_w = (viewport_w - (cols - 1) * panel_gutter) / cols
  return { cols: cols, tile_w: tile_w, gutter: panel_gutter }
```

## Grounded References & Standards
- **High-Density Operational Interfaces**: Compact 4pt sub-grid discipline for telemetry, financial, and analytical tooling.
- **Tabular Scannability**: Fixed-height row cadence and aligned numeric columns.
