# Discovery Protocol, CoC Baselines, and Competitive Audit

Phase 1 follows **Convention over Configuration (CoC)**: apply self-evident quality baselines automatically, and keep user dialogue ultra-compact (**2–3 high-impact items per turn**), followed quickly by a visual preview.

---

## 1. Automatic Project State & Preview Server

- **State file**: Auto-create/load `.simodake-design/design-state.json` conforming to [design-state-schema.md](design-state-schema.md).
- **Preview directory**: `.simodake-design/preview/<session-summary-slug>/`.
- **HTTP server**: Auto-start (or reuse) a local HTTP server when Python/Node is available and provide the localhost URL.

---

## 2. CoC Default Baselines (Never Ask—Override Only on Request)

- **Web**: Mobile-first RWD, WCAG 2.2 AA & APCA ($|L^c| \ge 75$ body / $\ge 45$ UI), Core Web Vitals Good ($\text{LCP} \le 2.5\text{ s}$, $\text{INP} \le 200\text{ ms}$, $\text{CLS} \le 0.10$), keyboard nav, `reduced-motion` safety.
- **Print**: $3\text{ mm}$ bleed, $\ge 5\text{ mm}$ safe zone, $\ge 300\text{ ppi}$, CMYK $\text{TAC} \le 300\%$.

---

## 3. High-Signal Discovery Protocol (Max 2–3 Items Per Turn)

Do not dump all 6 dimensions in a long interrogation. Elicit only non-obvious decisions in short `2–3 item → preview → align` loops, explicitly stating each question's **downstream impact**:

1. **Core Objective & Primary Action** *(Impacts IA & Hero CTA)*: Why now, and what single action defines success?
2. **Target Audience & Pain** *(Impacts Copy & Tone)*: Who is it for, and what frustrates them today?
3. **Scope & Existing Assets** *(Impacts Page/Print count & Phase 4 Logo)*: Which pages/formats are in scope, and what assets already exist?

*(If the user delegates answers, synthesize them via [requirements-definition-techniques.md](requirements-definition-techniques.md) and show the visual Design Brief preview immediately.)*

---

## 4. Competitive & Category Cliché Audit

Map competitors across two strategic axes $\text{Position}_i = (x_i, y_i) \in [-1, +1]^2$ to identify whitespace. Any visual trope appearing in $> 50\%$ of competitors is flagged as a **Category Cliché**:
```text
function audit_cliches(competitors, threshold = 0.50):
  trope_counts = count_visual_tropes(competitors)
  cliches = [t for t, c in trope_counts.items() if c / len(competitors) > threshold]
  return { positions: map_2d(competitors), cliches_to_challenge: cliches }
```

## Grounded References & Standards
- **British Design Council**, *Double Diamond* (Discover $\rightarrow$ Define).
- **W3C**, *WCAG 2.2 AA* & **Core Web Vitals**, *Core Web Vitals* (CoC baselines).
- **ISO 216** & **ISO 12647-2** (Print CoC baselines).
