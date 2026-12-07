# Phase 3 Evaluation Rubric: Detailed Style Definition Gate

**Internal Self-Check Only**: Evaluate silently before presenting Phase 3 detailed style specs. **Gate Pass Threshold: $\ge 10 / 12$** with zero `0`s on Contrast (`P3-2`) or Accessibility (`P3-5`).

| ID | Criterion | Quantitative / Verifiable Check | 0 (Fail) | 1 (Partial) | 2 (Pass) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P3-1** | Global Shell & Rhythm | Named Header/Footer (or Print Master Page) + $g_{\text{intra}} \le p_{\text{container}} \le g_{\text{inter}}$ on 4/8pt scale | Off-scale / cramped | Partial harmonic scale | Strict harmonic scale + Shell |
| **P3-2** | Contrast & 6-Role Color (Critical) | 50–950 ramp + 6 roles; WCAG $\text{CR} \ge 4.5:1$ / $3.0:1$ AND APCA $|L^c| \ge 75$ (body) / $\ge 45$ (UI) | Below AA floor | Passes WCAG, weak APCA | Passes WCAG AA/AAA & APCA |
| **P3-3** | Typography & Copy | Tier-2 `typography/` + `tone-and-copy/` loaded; measure $45-75\text{ ch}$ (CJK $30-40$); $\text{FKGL} \le 8.0$ | Arbitrary sizes | Missing CJK/measure | Full scale + copy invariants |
| **P3-4** | Logo & Brand Mark | Monochrome parity + $16\text{ px}/6\text{ mm}$ floor + clearspace & responsive lockup rules | Fails small scale | Color-dependent | Full monochrome + lockups |
| **P3-5** | UI States & WCAG 2.2 (Critical) | All 8 FSM states defined, `:focus-visible`, target size $\ge 24\text{ px}$ (rec $44\text{ dp}$), ARIA APG | Blocking violations | 5–7 states defined | All 8 states + POUR/APG pass |
| **P3-6** | Motion & Safety | Damped spring $\zeta \in [0.65, 1.0]$ + emphasized curves + `reduced-motion` opacity fallback | Linear/janky motion | Missing fallback | Physics + `reduced-motion` spec |

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* & **Andrew Somers / Myndex**, *APCA* ($L^c$).
- **W3C**, *WCAG 2.2* (POUR, SC 2.5.8 Target Size) & *WAI-ARIA APG*.
- **W3C**, *JLREQ* & **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
- **Fluid Interface Motion Principles** & **Emphasized Easing Standards**.

## Procedural Gate Check
```text
function evaluate_phase_3_gate(scores):
  assert len(scores) == 6 and all(0 <= s <= 2 for s in scores.values())
  if scores["P3-2"] == 0 or scores["P3-5"] == 0: return "FAIL_CRITICAL"
  return "PASS" if sum(scores.values()) >= 10 else "REVISE"
```
