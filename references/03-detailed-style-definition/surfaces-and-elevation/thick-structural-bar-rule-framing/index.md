# Surface & Elevation: Thick Structural Bar Rule Framing
`@references/03-detailed-style-definition/surfaces-and-elevation/thick-structural-bar-rule-framing(...)`

## Intent & Definition
Thick structural bar rule framing establishes bold, architectural separation between content zones using heavy solid rules ($4\text{–}16\text{ px}$) rather than drop shadows or thin hairlines. By anchoring only selected edges (such as top-only or top-and-bottom), it creates strong typographic rhythm without enclosing elements in heavy boxes.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Bar Thickness | $w_{\text{bar}}$ | $4 - 16\,\text{px}$ | Stroke weight of the structural rule |
| Clearance Ratio | $k_{\text{pad}}$ | $2.5 - 4.0$ | Multiplier for inner padding relative to $w_{\text{bar}}$ |
| Edge Mask | $E_{\text{active}}$ | `top` / `top-bottom` / `left` | Active edges receiving the heavy rule |
| Luminance Delta | $\Delta L^*$ | $45 - 90$ | Perceptual contrast between bar and canvas |

## Formula & Procedural Algorithm
The structural bar width $w_{\text{bar}}$ is coupled to the base layout unit $u_{\text{base}}$ and enforces proportional breathing room $p_{\text{inner}}$ so typography never crowds the heavy stroke:
$$w_{\text{bar}} = \text{clamp}\left(\text{round}(k_w \cdot u_{\text{base}}),\, 4,\, 16\right)$$
$$p_{\text{inner}} \ge k_{\text{pad}} \cdot w_{\text{bar}}, \quad \text{CR}(C_{\text{bar}}, C_{\text{canvas}}) \ge 3.0$$

```text
function compute_structural_bar_frame(u_base, k_w, k_pad, active_edges):
    w_bar = clamp(round(k_w * u_base), 4, 16)
    p_inner = ceil(k_pad * w_bar)
    borders = { top: 0, right: 0, bottom: 0, left: 0 }
    for edge in active_edges:
        borders[edge] = w_bar
    return { border_widths: borders, padding_adjacent: p_inner, shadow: "none" }
```

## Grounded References & Standards
- International Typographic Style (modular grid rules and asymmetric structural bars).
- W3C CSS Box Model & Borders (`border-top-width`, `border-block-start`).
- WCAG 2.2 Non-text Contrast SC 1.4.11 ($\ge 3:1$ contrast ratio for active UI/structural boundaries).
