# Ngo 14 Interface Aesthetics Measures

`@references/00-aesthetics/ngo-interface-aesthetics-14-measures(min_composite=0.75, symmetry_weight=0.50)`

## Intent & Definition
Evaluates screen and graphic compositions using Ngo, Teo & Byrne's 14 mathematical measures: **Balance, Equilibrium, Symmetry, Sequence, Cohesion, Unity, Proportion, Simplicity, Density, Regularity, Economy, Homogeneity, Rhythm, and Order & Complexity**. Use this across Phase 3 and Phase 4 to audit layout harmony objectively before presenting previews.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_composite` | ratio | $[0.65, 0.95]$ | `0.75` | Minimum acceptable mean across active aesthetic measures |
| `symmetry_weight` | ratio | $[0.00, 1.00]$ | `0.50` | Weighting for axial symmetry vs. dynamic asymmetric balance |

## Formula & Procedural Algorithm
Balance ($BM$) across vertical/horizontal quadrants with optical weights $w_i = a_i \cdot d_i$, **O'Donovan visual mass balance** ($\mathbf{C}_{\text{mass}}$), and **Harrington multiplicative aesthetic score** ($Q = \prod m_i^{w_i}$ so any single collapsed measure penalizes the whole):
$$BM = 1 - \frac{|BM_{\text{vert}}| + |BM_{\text{horiz}}|}{2} \in [0, 1], \quad \mathbf{C}_{\text{mass}} = \frac{\sum_i I_i \mathbf{c}_i}{\sum_i I_i}, \quad Q = \prod_{i=1}^{n} (m_i)^{w_i}$$

```text
function compute_ngo_balance(elements, canvas_W, canvas_H):
  w_left = sum(e.weight * abs(e.cx - canvas_W / 2) for e in elements if e.cx < canvas_W / 2)
  w_right = sum(e.weight * abs(e.cx - canvas_W / 2) for e in elements if e.cx >= canvas_W / 2)
  bm_v = abs(w_left - w_right) / max(w_left, w_right, 1e-6)
  return 1.0 - bm_v
```

## Grounded References & Standards
- **David Chek Ling Ngo, Lian-Seng Teo & John G. Byrne (2003, *Information Sciences*)**, *Modelling Interface Aesthetics* (14 mathematical measures).
- **Steven J. Harrington et al. (2004)**, *Aesthetic Measures for Automated Document Layout* (non-linear multiplicative quality $Q$).
- **Peter O'Donovan, Aseem Agarwala, & Aaron Hertzmann (2014)**, *Learning Layouts for Single-Page Graphic Designs* (visual mass balance & layout energy).
