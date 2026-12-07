# Spacing & Grid: Luxury & Generous Whitespace

`@references/03-detailed-style-definition/spacing-and-grid-systems/luxury-generous-whitespace(...)`

## Intent & Definition
A low-density spatial architecture that uses expansive negative space as an active structural element. By elevating section padding, outer margins, and inter-element gaps well above standard UI minimums, the layout slows reading cadence, isolates focal artifacts, and communicates editorial calm, authority, and high perceived value.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Whitespace Ratio** | $R_{\text{empty}}$ | $0.45 - 0.65$ | Target fraction of viewport left unoccupied |
| **Section Vertical Cadence** | $p_{\text{section}}$ | $96\text{ px} - 192\text{ px}$ | Expansive separation between major narrative bands |
| **Content Measure** | $W_{\text{text}}$ | $45\text{ ch} - 60\text{ ch}$ | Narrow, focused line length surrounded by margin |
| **Micro-to-Macro Multiplier** | $k_{\text{scale}}$ | $3\times - 6\times$ | Ratio of section padding to intra-component gap |

## Formula & Procedural Algorithm

Target empty-space ratio $R_{\text{empty}}$ over total canvas area $A_{\text{canvas}}$ and occupied bounding-box area $\sum A_i$:
$$R_{\text{empty}} = 1 - \frac{\sum_{i=1}^{n} A_i}{A_{\text{canvas}}} \ge 0.45$$

```text
function compute_luxury_section_padding(viewport_h, min_pad, max_pad):
  target = viewport_h * 0.14
  snapped = round(target / 8) * 8
  return clamp(snapped, min_pad, max_pad)
```

## Grounded References & Standards
- **Editorial Negative Space**: Classical book-margin canons and gallery-wall isolation principles.
- **Visual Breathing Room**: Cognitive load reduction through low-density figure-ground separation.
