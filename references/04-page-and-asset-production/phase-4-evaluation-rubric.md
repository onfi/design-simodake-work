# Phase 4 Evaluation Rubric: Page & Asset Production Gate

**Internal Self-Check Only**: Evaluate silently before release. **Gate Pass Threshold: $\ge 10 / 12$** with zero `0`s on CWV / Print Preflight (`P4-3`) or Licensing (`P4-5`).

| ID | Criterion | Quantitative / Verifiable Check | 0 (Fail) | 1 (Partial) | 2 (Pass) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P4-1** | Layouts, Emphasis & UI Recipes | Per-page layout (`layouts/*/index.md`), concrete `ui-recipes/*/index.md`, controlled `emphasis/*/index.md` (no competing highlights) | Ad-hoc / cluttered | Partial recipe fit | Clean layout + emphasis + recipes |
| **P4-2** | Copy Sizing, Line Breaks & PURE | Slot char budgets + *bunsetsu* (BudouX/JLREQ) wrapping; PURE $\max s_i \le 2$; KLM & Nielsen's 10 | Stranded particles / Red PURE | Minor wrap issues | Clean *bunsetsu* + zero Red PURE |
| **P4-3** | CWV / Print (Critical) | **Web**: $\text{LCP} \le 2.5\text{ s}$, $\text{INP} \le 200\text{ ms}$, $\text{CLS} \le 0.10$ (5s window, 1s gap). **Print**: PDF/X-4, $300\text{ ppi}$, $3\text{ mm}$ bleed, $\text{TAC} \le 300\%$ | Poor tier / Preflight fail | Needs improvement | All Good tier / Preflight clean |
| **P4-4** | Vector, SVG vs. Raster & DataViz | Proper SVG vs. WebP/PNG choice, $\kappa=0.55228475$, RDP, Cleveland–McGill + Tufte + ColorBrewer + Cohort matrix | Wrong format / 3D chart | Unoptimized paths | Optimal format + high data-ink |
| **P4-5** | Media, Licensing & Assets (Critical) | External stock license & releases confirmed with user; Favicons + OGP (`1200×630`) + scrim $|L^c| \ge 75$ | Unlicensed external stock | Missing OGP/favicon | Licensed + OGP/favicon + scrim |
| **P4-6** | Usability, Telemetry & A/B Rigor | Target **SUS** $\ge 68$ / **UMUX-Lite** ($\widehat{\text{SUS}} \approx 0.65 \cdot \text{UMUX-Lite} + 22.9$); funnel/PII-safe events; **Kohavi SRM $\chi^2$** ($p > 0.001$) | No benchmark/tracking | Missing SRM / power | Full benchmarks + Kohavi rigor |

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* & **Google**, *BudouX* / **W3C**, *JLREQ*.
- **Christian Rohrer & Jeff Sauro**, *PURE* & **Card, Moran & Newell (1980)**, *KLM/GOMS*.
- **Core Web Vitals**, *Core Web Vitals* & **ISO 15930-7** (`PDF/X-4`).
- **John Brooke (1996)**, *SUS*, **James R. Lewis et al. (2013)**, *UMUX-Lite*, & **Ron Kohavi et al. (2020)**, *Trustworthy Online Controlled Experiments* (SRM $\chi^2$).

## Procedural Gate, CLS Window & SRM Check
```text
function check_srm_chi_square(n_control, n_variant, expected_ratio = 0.5):
  total = n_control + n_variant
  exp_c = total * expected_ratio; exp_v = total * (1 - expected_ratio)
  chi2 = ((n_control - exp_c)**2 / exp_c) + ((n_variant - exp_v)**2 / exp_v)
  assert chi2 < 10.83   // p > 0.001 (no Sample Ratio Mismatch)
```
