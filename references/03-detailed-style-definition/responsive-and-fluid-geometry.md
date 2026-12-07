# Responsive, Fluid, and Print Geometry

Structural geometry must adapt cleanly across digital viewports and physical print formats.

---

## 1. Digital Breakpoint Intervals (Content-Driven)

Define intervals $I_k = [w_{\min}, w_{\max})$ where layout topology changes:

| Tier | Interval (px) | Typical Columns $C$ | Navigation Topology |
| :--- | :--- | :--- | :--- |
| **Base (Mobile)** | $[320, 640)$ | $1 - 4$ | Bottom bar or drawer |
| **Small / Large Mobile** | $[640, 768)$ | $4 - 6$ | Compact top bar / drawer |
| **Tablet (`md`)** | $[768, 1024)$ | $8$ | Collapsible rail or top nav |
| **Desktop (`lg`)** | $[1024, 1280)$ | $12$ | Expanded horizontal/sidebar nav |
| **Wide (`xl`+)** | $[1280, \infty)$ | $12$ (capped container $W_{\max} \in [1120, 1440]$) | Full multi-panel workspace |

- **Dynamic Viewport Invariant**: Use dynamic viewport height ($100\text{ dvh}$ / $\text{svh}$) rather than static $100\text{ vh}$ to prevent mobile browser chrome clipping.

---

## 2. Fluid Interpolation Math (Zoom-Safe)

To interpolate a property $y$ linearly between $(w_0, y_0)$ and $(w_1, y_1)$:

$$m = \frac{y_1 - y_0}{w_1 - w_0}, \quad b = y_0 - m \cdot w_0$$

$$y(w) = \text{clamp}\big(y_0,\ b_{\text{rem}} + (100 \cdot m)\text{ vw},\ y_1\big)$$

- **Zoom Invariant**: Express the intercept $b$ in root-relative units (`rem`), never pure `vw`, so user browser zoom ($200\%$) scales typography proportionally.

---

## 3. Container-Relative Geometry & Input Modality

- **Container Queries**: Adapt components to parent container width $W_{\text{parent}}$, not global viewport width $W_{\text{view}}$.
- **Pointer & Thumb-Zone Ergonomics**: Separate `hover: hover` (fine pointer) from `pointer: coarse` (touch); keep primary mobile actions inside the lower thumb-arc ($y \ge 0.65\,H_{\text{view}}$) with hitbox $\ge 44 \times 44\text{ dp}$.

---

## 4. Print Trim, Bleed, and Safe-Zone Geometry

For physical print deliverables (ISO A-series $1:\sqrt{2}$, US Letter):
- **Trim Box**: Final cut dimensions $(W_{\text{trim}}, H_{\text{trim}})$.
- **Bleed Box**: $(W_{\text{trim}} + 2\beta,\ H_{\text{trim}} + 2\beta)$ where standard bleed $\beta = 3\text{ mm}$ ($0.125\text{ in}$).
- **Safe Zone**: Inset by $m_{\text{safe}} \ge 5\text{ mm}$ inside the trim box; no text or critical vector marks may cross outside the safe zone.

## 5. Procedural Fluid Clamp Calculator
```text
function compute_fluid_clamp(w0, y0_px, w1, y1_px, root_px = 16):
  m = (y1_px - y0_px) / (w1 - w0)
  b_rem = (y0_px - m * w0) / root_px
  vw_coeff = round(100 * m, 3)
  return f"clamp({y0_px/root_px}rem, {round(b_rem, 3)}rem + {vw_coeff}vw, {y1_px/root_px}rem)"
```

## Grounded References & Standards
- **Utopia.fyi**, Fluid responsive type & space `clamp(rem + vw)` interpolation.
- **ISO 216**, Print trim, $3\text{ mm}$ bleed, and $\ge 5\text{ mm}$ safe-zone geometry.
- **W3C**, *CSS Media Queries Level 5* (`hover`, `pointer`) & `dvh` viewport units.
