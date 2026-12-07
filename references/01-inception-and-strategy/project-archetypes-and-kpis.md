# Project Archetypes and KPIs (Web & Print)

Grounded in **Rodden, Hutchinson & Fu (Google, ACM CHI 2010)** for UX metrics and **ISO 216** for physical print formats.

---

## 1. Named Web & Digital Archetypes

| Archetype | Primary Objective | Above-the-Fold Ratio (`Copy:Visual:Action`) | Target Depth | Typical Primary KPI |
| :--- | :--- | :--- | :--- | :--- |
| **Conversion Landing Page (LP)** | Single-action conversion | `0.35 : 0.45 : 0.20` | 1–2 pages | CVR ($\text{Conversions} / \text{Sessions}$) |
| **SaaS Marketing Site** | Comprehension & trial/demo | `0.40 : 0.40 : 0.20` | 3–5 pages | Activation Rate, Sign-up CVR |
| **SaaS Web App / Dashboard** | High-frequency task execution | `0.20 : 0.50 : 0.30` | Multi-view | Task Completion Rate, Time-on-Task |
| **E-Commerce Storefront** | Discovery & checkout | `0.25 : 0.55 : 0.20` | 4–8 pages | Add-to-Cart, Checkout Completion, AOV |
| **Editorial / Publication** | Long-form reading & retention | `0.65 : 0.25 : 0.10` | 2–4 pages | Scroll Depth, Read Completion |
| **Portfolio / Showcase** | Authority & inquiry | `0.25 : 0.65 : 0.10` | 3–5 pages | Inquiry Rate, Case-Study Engagement |
| **Documentation / KB** | Zero-friction retrieval | `0.75 : 0.15 : 0.10` | 2–3 pages | Search Success, Time-to-First-Answer |

---

## 2. Named Print & Physical Archetypes (ISO 216)

**ISO 216** defines the A-series with constant aspect ratio $1 : \sqrt{2}$ (A4 trimmed $= 210 \times 297\text{ mm}$). Adding standard $3\text{ mm}$ guillotine bleed on all 4 edges expands A4 artwork to $216 \times 303\text{ mm}$:

| Archetype | Standard Format / Trim | Bleed / Resolution | Typical Density $\rho$ | Primary Success Signal |
| :--- | :--- | :--- | :--- | :--- |
| **Poster / Flyer** | ISO A3/A2/A1 ($1:\sqrt{2}$) | $3\text{ mm}$ bleed, $\ge 300\text{ ppi}$ | $0.25 - 0.45$ | $3\text{ m}$ readability, QR/URL scan rate |
| **Editorial Book / Magazine** | A4 ($210\times297\text{ mm}$), B5, or $2:3$ spread | $3 - 5\text{ mm}$ bleed, $\ge 300\text{ ppi}$ | $0.50 - 0.65$ | Reading comfort, spread continuity |
| **Brand Identity / Stationery** | Business card ($91\times55\text{ mm}$ / $85\times55\text{ mm}$), A4 | $3\text{ mm}$ bleed, Spot-Color/CMYK | $0.20 - 0.35$ | $10\text{ mm}$ mark legibility, monochrome parity |
| **Packaging / Label** | Custom dieline + fold creases | $3\text{ mm}$ bleed, TAC $\le 300\%$ | $0.35 - 0.55$ | Shelf salience, regulatory legibility |

---

## 3. HEART Framework & GSM Process (Rodden, Hutchinson & Fu, CHI 2010)

Map **Goals $\rightarrow$ Signals $\rightarrow$ Metrics (GSM)** across $2 - 3$ relevant HEART dimensions:
- **H**appiness: $\text{NPS} = \%\text{Promoters} - \%\text{Detractors}$, $\text{SUS} \in [0, 100]$
- **E**ngagement: $\text{Stickiness} = \text{DAU} / \text{MAU}$
- **A**doption: $\text{Activation} = N_{\text{activated}} / N_{\text{signed\_up}}$
- **R**etention: $R_d = N_{\text{active\_at\_d}} / N_{\text{cohort\_0}}$
- **T**ask Success: $\text{Success} = N_{\text{completed}} / N_{\text{attempted}}$, $T_{\text{task}}$

```text
function map_gsm(heart_goal, target_threshold):
  signal = derive_observable_signal(heart_goal)
  metric = define_ratio_or_latency(signal)
  return { goal: heart_goal, signal: signal, metric: metric, gate_target: target_threshold }
```

## Grounded References & Standards
- **Kerry Rodden, Hilary Hutchinson & Xin Fu (Google, ACM CHI 2010)**, *Measuring the User Experience on a Large Scale* (HEART & GSM).
- **ISO 216**, *Writing paper and certain classes of printed matter — Trimmed sizes* ($1:\sqrt{2}$, A4 $210\times 297\text{ mm}$).
