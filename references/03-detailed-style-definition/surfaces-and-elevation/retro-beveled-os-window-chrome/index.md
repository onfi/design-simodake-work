# Surface & Elevation: Retro Beveled OS Window Chrome
`@references/03-detailed-style-definition/surfaces-and-elevation/retro-beveled-os-window-chrome(...)`

## Intent & Definition
Retro beveled OS window chrome recreates classic desktop operating system UI containers using crisp, zero-blur stepped 3D borders. By pairing high-lightness top/left edges with deep-shadow bottom/right edges across 1–2 pixel concentric rings, it establishes unmistakable outset (raised) and inset (sunken) affordances over opaque neutral chrome.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Bevel Depth | $N_{\text{ring}}$ | $1 - 2\,\text{px}$ | Number of concentric stepped border rings |
| Chrome Surface | $L_{\text{base}}$ | $70\% - 82\%$ | Neutral grey/slate opaque panel lightness |
| Highlight Polarity | $L_{\text{hi}}$ | $94\% - 100\%$ | Lightness of lit top/left bevel edges |
| Shadow Polarity | $L_{\text{sh}}$ | $15\% - 35\%$ | Lightness of shaded bottom/right bevel edges |

## Formula & Procedural Algorithm
For an outset control of ring depth $N_{\text{ring}}$, each concentric pixel ring $k \in \{1, \dots, N_{\text{ring}}\}$ assigns directional lightness according to edge orientation $e \in \{\text{top}, \text{left}, \text{bottom}, \text{right}\}$ (and swaps polarity for inset wells):
$$L_{\text{edge}}(e, k, p) = \begin{cases} L_{\text{hi}, k} & \text{if } (e \in \{\text{top}, \text{left}\} \land p = \text{outset}) \lor (e \in \{\text{bottom}, \text{right}\} \land p = \text{inset}) \\ L_{\text{sh}, k} & \text{otherwise} \end{cases}$$

```text
function build_retro_bevel_chrome(polarity, n_ring, l_base):
    hi_colors = [hsl(0, 0.0, 1.00), hsl(0, 0.0, 0.88)]
    sh_colors = [hsl(0, 0.0, 0.18), hsl(0, 0.0, 0.45)]
    rings = []
    for k in range(0, n_ring):
        top_left = hi_colors[k] if polarity == "outset" else sh_colors[k]
        bot_right = sh_colors[k] if polarity == "outset" else hi_colors[k]
        rings.append({ top: top_left, left: top_left, bottom: bot_right, right: bot_right })
    return { background: hsl(0, 0.0, l_base), bevel_rings: rings }
```

## Grounded References & Standards
- Classic Desktop WIMP (Windows, Icons, Menus, Pointer) 3D chamfered bevel conventions.
- W3C CSS Backgrounds and Borders Module Level 3 (`border-style: outset / inset` and multi-layer `box-shadow` with `0px` blur).
- WCAG 2.2 Non-text Contrast SC 1.4.11: Maintain clear outer shadow separation against light desktop backdrops.
