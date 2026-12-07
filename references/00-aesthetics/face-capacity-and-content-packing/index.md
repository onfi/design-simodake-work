# Aesthetics: Face Capacity & Content Packing

`@references/00-aesthetics/face-capacity-and-content-packing(inset_px=12, min_target_px=44, body_px=15)`

## Intent & Definition
After slicing $\Omega = [0, 1]^2$ into faces $\{F_{\text{main}}, F_1, \dots, F_k\}$ via `@references/00-aesthetics/canvas-partition-hierarchy`, non-rectangular faces (triangles, wedges, annular sectors, narrow mobile flanks such as $F_2, F_4$ in $9:16$ polar cuts) have sharply constrained usable interiors. This specification mathematically derives each face's **inscribed capacity**, **edge-parallel strip capacity**, **character/line budget**, and **allowed UI/content roles** so a designing agent never forces overflowing paragraphs or clipped buttons into geometrically impossible faces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `inset_px` | pixels | $8\text{–}24$ | `12` | Safe-area inward margin $\operatorname{inset}(F_i, p)$ from cut boundaries $\partial F_i$ |
| `min_target_px` | pixels | $24\text{–}48$ | `44` | Minimum interactive touch/click box size (WCAG 2.2) |
| `body_px` | pixels | $13\text{–}18$ | `15` | Baseline body font size used to compute character and line capacity |

## Formula & Procedural Algorithm
Given a sliced face $F_i \subset \Omega = [0, 1]^2$ at physical viewport $(W, H)$ and normalized inset $p = \text{inset\_px} / \min(W, H)$, let $F_i^{\text{safe}} = \operatorname{inset}(F_i, p)$. Compute:
1. **Maximal Inscribed Axis-Aligned Rectangle** ($0^\circ$ UI/copy capacity):
   $$R_{\text{in}}(F_i) = \arg\max_{R \subset F_i^{\text{safe}}} \mu(R), \qquad (W_i, H_i) = \bigl(\Delta u \cdot W,\; \Delta v \cdot H\bigr)$$
2. **Longest-Edge Strip Capacity** (directional/parallel text capacity):
   $$L_{\parallel}(F_i) = \max_{e \in \partial F_i^{\text{safe}}} \|e\|_{W,H}, \qquad D_{\perp}(F_i) = \text{inscribed thickness normal to } e$$
3. **Character, Line & Control Budget** (with CJK advance $c_w = f$, Latin $c_w = 0.55f$, leading $\ell = 1.45f$):
   $$N_{\text{chars}}(F_i) = \left\lfloor \frac{W_i}{c_w} \right\rfloor, \quad N_{\text{lines}}(F_i) = \left\lfloor \frac{H_i}{\ell} \right\rfloor, \quad \text{can\_fit\_cta}(F_i) \iff (W_i \ge 88\text{px}) \land (H_i \ge 44\text{px})$$

```text
function compute_face_capacity(F_i, W, H, inset_px = 12, body_px = 15):
  p = inset_px / min(W, H)
  F_safe = inset_polygon(F_i, p)
  R_in = max_inscribed_axis_aligned_rect(F_safe)
  W_in, H_in = R_in.w * W, R_in.h * H
  max_chars = floor(W_in / body_px)
  max_lines = floor(H_in / (1.45 * body_px))
  budget = max_chars * max_lines

  if budget >= 60 and W_in >= 180 and H_in >= 88:
    tier = "Paragraph+CTA"
  elif W_in >= 88 and H_in >= 44 and budget >= 12:
    tier = "Compact-Label+CTA"
  elif max_lines >= 1 and max_chars >= 4:
    tier = "Micro-Badge"
  else:
    tier = "Edge-Parallel-or-Icon-Only"   // e.g. narrow 9:16 polar flank F2/F4

  return { W_in, H_in, max_chars, max_lines, budget, tier }
```

## Grounded References & Standards
- **Computational Geometry (Chazelle / Maximal Empty Rectangle)**: Inscribed rectangle extraction inside convex/non-convex polygons.
- **W3C WCAG 2.2 (SC 2.5.8 / 2.5.5)**: Minimum interactive target dimensions ($24\text{px}$ AA / $44\text{px}$ AAA).
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (measure, leading, and line-length legibility bounds).
