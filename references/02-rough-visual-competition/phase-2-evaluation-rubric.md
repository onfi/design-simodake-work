# Phase 2 Evaluation Rubric: Rough Visual Competition Gate

**Internal Self-Check Only**: Evaluate silently before presenting Phase 2 rough concepts. **Gate Pass Threshold: $\ge 8 / 10$** with zero `0`s on Orthogonality (`P2-2`) or User Selection (`P2-5`).

| ID | Criterion | Quantitative / Verifiable Check | 0 (Fail) | 1 (Partial) | 2 (Pass) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P2-1** | Concept Count | $3 \le N_{\text{concepts}} \le 5$ rough visual concepts generated | $< 3$ or $> 5$ | 3 concepts, low variety | $3-5$ complete rough previews |
| **P2-2** | Cross-Family Orthogonality | Progressive Randomness Ramp (Proposal 1 = 100% brief-curated $\rightarrow$ Proposals 2–5 progressively drawn via host runtime across $\ge 3$ families) + `shownStyles` exclusion (`styles/*/index.md` loaded) | Color-only variants or repeated defaults | 2 families only or no lottery | Progressive ramp + mechanical lottery |
| **P2-3** | Rough Visual & Skeleton Fidelity | Each concept conveys mood, palette, type feel, $\vec{V}_k$, **and** faithfully renders its drawn `layouts/<slug>` or `canvas-partition-catalog` cut topology (zero collapse onto uniform top-title + bottom-card stacks) | Subjective prose only or $\ge 2$ proposals share a uniform vertical card stack | Partial parameters or 1 skeleton mismatch | Distinct visual + faithful cut/skeleton topology per proposal |
| **P2-4** | Trade-Off Matrix | Weighted MCDM score $S(C_k)$ computed across all candidates | No scoring | Unweighted pros/cons | Full weighted matrix + rec |
| **P2-5** | User Selection Lock | User has selected 1 rough direction (or explicit hybrid) before Phase 3 | Agent self-selected | Ambiguous feedback | Explicit user selection |

## Grounded References & Standards
- **Samantha Warren (2012)**, *Style Tiles* (divergent visual direction alignment).
- **British Design Council**, *Double Diamond* (Develop $\rightarrow$ Converge).

## Procedural Gate Check
```text
function evaluate_phase_2_gate(scores):
  assert len(scores) == 5 and all(0 <= s <= 2 for s in scores.values())
  if scores["P2-2"] == 0 or scores["P2-5"] == 0: return "FAIL_CRITICAL"
  return "PASS" if sum(scores.values()) >= 8 else "REVISE"
```
