# Typography: Dense Tabular & Numeric UI

`@references/03-detailed-style-definition/typography/dense-tabular-numeric-ui(tabular_nums=true, slashed_zero=true, row_density_px=28)`

## Intent & Definition
Precision numeric typography for financial ledgers, telemetry dashboards, trading terminals, and data tables. Enforces fixed-width tabular lining figures (`tnum`, `lnum`), disambiguated zeros (`zero`), and right-aligned decimal columns so live-updating values never jitter horizontally.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tabular_nums` | boolean | `true` / `false` | `true` | Equal-width digit advance for vertical column alignment |
| `slashed_zero` | boolean | `true` / `false` | `true` | Distinguishes `0` from uppercase `O` |
| `row_density_px` | pixels | $24 - 40$ | `28` | Compact table row height for high information density |

## Formula & Procedural Algorithm
For numeric column with $d_{\text{int}}$ integer digits, $d_{\text{frac}}$ fractional digits, and advance width $w_{\text{tab}}$:

$$W_{\text{col}} = (d_{\text{int}} + d_{\text{frac}} + 1) \cdot w_{\text{tab}} + 2 \cdot p_{\text{cell}}$$

```text
function format_tabular_cell(value, decimals = 2, font_px = 13):
  formatted = format_fixed(value, decimals)
  return {
    text: formatted,
    font_px: font_px,
    font_features: ["tnum", "lnum", "zero"],
    text_align: "right"
  }
```

## Grounded References & Standards
- **OpenType Specification**, Features `tnum` (Tabular Figures), `lnum` (Lining Figures), `zero` (Slashed Zero).
- **Edward Tufte (1983)**, *The Visual Display of Quantitative Information* (tabular alignment and data-ink density).
