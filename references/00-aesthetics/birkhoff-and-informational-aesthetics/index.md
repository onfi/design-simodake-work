# Birkhoff & Informational Aesthetics ($M = O/C$)

`@references/00-aesthetics/birkhoff-and-informational-aesthetics(target_order=0.80, max_complexity=0.45)`

## Intent & Definition
Quantifies visual beauty as the ratio of structural **Order** $O$ (symmetry, equilibrium, shared geometry) to **Complexity** $C$ (distinct elements, Shannon entropy, Kolmogorov description length). Use this principle across logos, layouts, and illustrations to eliminate clutter while preserving rich, compressible structure. Do not maximize $M$ by reducing a design to a trivial blank square ($C \to 0$).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `target_order` | ratio | $[0.60, 0.95]$ | `0.80` | Target structural order / compressibility |
| `max_complexity` | ratio | $[0.20, 0.65]$ | `0.45` | Upper bound on normalized element/entropy complexity |

## Formula & Procedural Algorithm
Birkhoff's aesthetic measure and Rigau–Feixas–Sbert informational reformulation:
$$M = \frac{O}{C}, \quad M_{\text{info}} = \frac{H_{\text{palette}} - K_{\text{image}}}{H_{\text{palette}}}$$

```text
function evaluate_informational_aesthetics(elements, palette_entropy):
  order = measure_symmetry_and_alignment(elements)
  complexity = measure_kolmogorov_proxy(elements)
  M = order / max(1e-6, complexity)
  return { M: M, order: order, complexity: complexity }
```

## Grounded References & Standards
- **George David Birkhoff (1933)**, *Aesthetic Measure* ($M = O / C$).
- **Jaume Rigau, Miquel Feixas & Mateu Sbert (2008, *IEEE CG&A*)**, *Informational Aesthetics Measures*.
