# Concept Scoring and Trade-Off Matrix

Present the 3–5 global directions to the user alongside an objective **Weighted Multi-Criteria Decision Matrix (MCDM)**.

---

## 1. Weighted Scoring Formula

For concept $C_k$ across $m$ criteria with weights $w_j$ ($\sum_{j=1}^m w_j = 1.0$) and scores $s_{k,j} \in [1, 5]$:

$$S(C_k) = \sum_{j=1}^{m} w_j \cdot s_{k,j}$$

| Criterion $j$ | Default Weight $w_j$ | What It Measures |
| :--- | :--- | :--- |
| **KPI & Brand Fit** | $0.30$ | Alignment with Phase 1 UVP, Brand Archetype, and primary KPI |
| **Cognitive & Motor Ease** | $0.25$ | Low Hick/Fitts friction, scannability, visual rhythm |
| **Brand Distinctiveness** | $0.20$ | Differentiation from category clichés; memorability |
| **Accessibility & Gamut Safety** | $0.15$ | APCA $|L^c| \ge 75$, CVD resilience, print/screen parity |
| **System Scalability** | $0.10$ | Ease of tokenizing into Phase 3 Design System & multi-page reuse |

---

## 2. Presentation & Pareto Frontier Algorithm
```text
function rank_concepts(concepts, weights):
  for c in concepts:
    c.score = sum(weights[j] * c.ratings[j] for j in range(len(weights)))
  pareto = [c for c in concepts if not any(dominates(other, c) for other in concepts)]
  return sort_desc(concepts, key=score), pareto
```
1. Present the `?variant=` preview URLs and comparison summary in chat.
2. Highlight **Pareto-optimal trade-offs** and provide a clear recommendation.
3. Wait for explicit user selection (or hybrid synthesis) before entering Phase 3.

## Grounded References & Standards
- **Saaty (1980)** / **Multi-Criteria Decision Making (MCDM)** weighted sum model.
- **Vilfredo Pareto**, *Pareto optimality* for multi-objective trade-offs.
