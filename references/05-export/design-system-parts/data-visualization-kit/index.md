# Design System Part: Data Visualization Kit

`@references/05-export/design-system-parts/data-visualization-kit(cvd_safe=true, max_series=6)`

## Intent & Definition
- Specialized optional module documenting colorblind-safe categorical chart palettes, axis/gridline ink rules, `tabular-nums` KPI readouts, and tooltip anatomy for data-dense products.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cvd_safe` | boolean | `true`, `false` | `true` | Enforce color-vision-deficiency safe separation |
| `max_series` | count | $3$–$8$ | `6` | Maximum simultaneous categorical series |

## Formula & Procedural Algorithm
Adjacent categorical series maintain perceptual separation $\Delta E_{\text{OK}} \ge 0.12$ under simulated deuteranopia:
$$\Delta E_{\text{OK}}(C_i, C_j) \ge 0.12 \quad \forall i \neq j \in [1, N_{\text{series}}]$$

```text
function render_dataviz_kit(palette, chart_specs):
  emit_section(data_ds_section = "dataviz", aria_label = "Data Visualization Kit")
  emit_cvd_palette_strip(palette)
  emit_chart_specimens(chart_specs, tabular_nums = true)
```

## Grounded References & Standards
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception*.
- **Edward Tufte (1983)**, *The Visual Display of Quantitative Information*.
