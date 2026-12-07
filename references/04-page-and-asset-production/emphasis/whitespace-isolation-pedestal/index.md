# Emphasis: Whitespace Isolation Pedestal

`@references/04-page-and-asset-production/emphasis/whitespace-isolation-pedestal(isolation_ratio=2.0, min_margin_px=48)`

## Intent & Definition
Elevates a focal element—such as a hero headline, product artifact, or single CTA—by surrounding it with generous, uncluttered negative space rather than borders, shadows, or decorative frames.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `isolation_ratio` | multiplier | $1.5\text{–}3.0$ | `2.0` | Margin multiplier relative to sibling spacing |
| `min_margin_px` | `px` | $32\text{–}96$ | `48` | Minimum surrounding clearance on all sides |

## Formula & Procedural Algorithm
The isolation margin $M_{\text{iso}}$ scales from the base rhythm $M_{\text{base}}$ and is clamped by $M_{\text{min}}$:
$$M_{\text{iso}} = \max\!\left(M_{\text{min}},\; M_{\text{base}} \cdot r_{\text{iso}}\right)$$

```text
function apply_whitespace_pedestal(element, base_spacing, iso_ratio = 2.0, min_margin = 48):
  margin = max(min_margin, base_spacing * iso_ratio)
  set_margin(element, top = margin, bottom = margin)
  remove_borders_and_shadows(element)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Subtraction and generous whitespace).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (Proportional negative-space hierarchy).
