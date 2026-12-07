# Phase 1 Evaluation Rubric: Inception & Strategy Gate

**Internal Self-Check Only**: Evaluate silently before presenting the visual Design Brief. **Gate Pass Threshold: $\ge 10 / 12$** with zero `0`s on Discovery (`P1-1`) or User Sign-Off (`P1-6`).

| ID | Criterion | Quantitative / Verifiable Check | 0 (Fail) | 1 (Partial) | 2 (Pass) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P1-1** | Discovery & State | All Discovery dimensions resolved + `.simodake-design/design-state.json` initialized | Unverified assumptions | Partial dimensions | All resolved + state active |
| **P1-2** | Brand & Competition | UVP + Mark & Pearson Archetype + Competitive Cliché audit completed | No positioning | Archetype without audit | UVP + Archetype + Cliché map |
| **P1-3** | Project Archetype & KPI | Named Web/Print archetype + 1 Primary KPI + $\ge 1$ Guardrail via HEART/GSM | No metrics | Vague goals | Archetype + formulas + bounds |
| **P1-4** | IA Breadth & Depth | Top-level nav $n \le 7$; critical nodes depth $d \le 3$ (or Print spread hierarchy) | $n > 9$ or $d > 4$ | $n \in \{8,9\}$ or $d=4$ | $n \le 7$ and $d \le 3$ |
| **P1-5** | Cognitive & Motor Bounds | Groups chunked $\le 4\pm1$ (Cowan); Fitts Shannon $\text{ID}$ & latency budget defined | Unchunked | Qualitative only | Chunked $\le 5$ + explicit bounds |
| **P1-6** | User Brief Sign-Off | Visual Design Brief presented and approved by user before Phase 2 | Auto-advanced | Ambiguous feedback | Explicit user approval |

## Procedural Gate Check
```text
function evaluate_phase_1_gate(scores):
  assert len(scores) == 6 and all(0 <= s <= 2 for s in scores.values())
  if scores["P1-1"] == 0 or scores["P1-6"] == 0: return "FAIL_CRITICAL"
  return "PASS" if sum(scores.values()) >= 10 else "REVISE"
```

## Grounded References & Standards
- **Kerry Rodden, Hilary Hutchinson & Xin Fu (ACM CHI 2010)**, *HEART & GSM*.
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw*.
- **I. Scott MacKenzie (1992)**, *Fitts's Law* & **Nelson Cowan (2001)**, *Magical Number 4*.
