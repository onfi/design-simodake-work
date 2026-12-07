# Surface & Elevation: Cutout Sticker Die-Cut Edge
`@references/03-detailed-style-definition/surfaces-and-elevation/cutout-sticker-die-cut-edge(...)`

## Intent & Definition
Cutout sticker die-cut edge wraps irregular or geometric foreground artwork in a uniform, opaque white (or high-contrast) perimeter contour, paired with a tight, slightly offset drop shadow. It evokes physical die-cut vinyl stickers resting on a flat surface.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Die-Cut Margin | $w_{\text{die}}$ | $4 - 12\,\text{px}$ | Uniform outward dilation of silhouette |
| Contour Color | $C_{\text{die}}$ | `#FFFFFF` (or high-L*) | Opaque paper/vinyl backing color |
| Corner Join | $J_{\text{type}}$ | `round` | Smooth outer contour without sharp spikes |
| Contact Shadow Blur | $\sigma_c$ | $3 - 8\,\text{px}$ | Tight shadow grounding the sticker |

## Formula & Procedural Algorithm
Given the foreground alpha mask $A(x, y) \in [0, 1]$, the die-cut backing mask $M_{\text{die}}$ is computed via morphological dilation by radius $w_{\text{die}}$:
$$M_{\text{die}}(x, y) = \max_{\|(u, v)\| \le w_{\text{die}}} A(x - u, y - v)$$
The final composite layers the contact shadow, the dilated contour $C_{\text{die}} \cdot M_{\text{die}}$, and the original artwork.

```text
function generate_die_cut_sticker(alpha_mask, w_die, die_color, shadow_offset, shadow_blur):
    dilated_mask = morphological_dilate(alpha_mask, radius=w_die)
    contour_layer = composite_color(die_color, dilated_mask)
    shadow_layer = gaussian_blur(translate(dilated_mask, shadow_offset), shadow_blur)
    return stack([shadow_layer, contour_layer, original_artwork])
```

## Grounded References & Standards
- Mathematical Morphology: Euclidean disk dilation of 2D alpha silhouettes.
- W3C SVG Filter Effects (`feMorphology` with `operator="dilate"` and `feDropShadow`).
- Physical die-cut vinyl and kiss-cut print bleed/margin standards.
