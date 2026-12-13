# Phase 3 Divergence Protocol (4 Detailed Style Proposals)

After the user selects **1 Visual Style** in Phase 2, Phase 3 locks that style's `Cut` and `Face Relations` rules and diverges into **4 detailed style-sheet proposals** across the **4 finishing layers**, evaluated strictly **top-to-bottom** using the same **4 Selection Modes** defined in `../02-rough-visual-competition/multi-concept-divergence-protocol.md`.

---

## 1. Phase 3 Layer × Proposal Mode Matrix (Evaluated Top-to-Bottom)

Initial context locks `Style` (including its `Cut Family` and `Face Relations` invariants) from Phase 2. The 4 finishing layers resolve in top-to-bottom order so every `Curated` decision (`Mode 1`, `Mode 2` Family, `Mode 3` Item) accounts for all previously resolved layers:

| Order & Finishing Layer | Proposal 1 | Proposal 2 | Proposal 3 | Proposal 4 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 6-Role Color & Polarity** (8 Families × 6 / OKLCH) | `Mode 1` | `Mode 2` | `Mode 3` | `Mode 4` (Mode B OKLCH) |
| **2. Sliced-Face Fill & Edge** (5-Axis Matrix) | `Mode 1` | `Mode 2` | `Mode 3` | `Mode 4` |
| **3. Typography Scale & Pairing** (Class × Scale $r$) | `Mode 1` | `Mode 1` | `Mode 2` | `Mode 4` |
| **4. Logo & UI Surface Finish** (Logo × Relief/Motion) | `Mode 1` | `Mode 1` | `Mode 2` | `Mode 4` |

- **Host-Runtime Lottery Script**: Execute `node scripts/lottery.mjs --phase 3 --locked-style "<slug>"` (plus `--p3-color-family "<family>"` once curated) so lottery slots are drawn mechanically from the catalogs and curated slots explicitly return `"キュレーション"`.
- **Hard Guardrails (Non-Negotiable Across All 4 Proposals)**:
  - All 4 proposals must satisfy `phase-3-evaluation-rubric.md` (WCAG 2.2 AA & APCA $|L^c| \ge 75$ body / $\ge 45$ UI, 6-role color tokens, 8-state UI FSM, monochrome logo parity, `reduced-motion` fallback).
  - Exclude any palette in `shown_palettes` when drawing via `Mode 2`, `Mode 3`, or `Mode 4`.

```text
function resolve_phase3_proposals(locked_phase2_style, brief, shown_palettes):
  schedules = {
    1: [("Color", "Mode 1"), ("FaceFill", "Mode 1"), ("Typography", "Mode 1"), ("LogoUI", "Mode 1")],
    2: [("Color", "Mode 2"), ("FaceFill", "Mode 2"), ("Typography", "Mode 1"), ("LogoUI", "Mode 1")],
    3: [("Color", "Mode 3"), ("FaceFill", "Mode 3"), ("Typography", "Mode 2"), ("LogoUI", "Mode 2")],
    4: [("Color", "Mode 4"), ("FaceFill", "Mode 4"), ("Typography", "Mode 4"), ("LogoUI", "Mode 4")],
  }
  proposals = []
  for p in [1, 2, 3, 4]:
    ctx = resolve_layers_sequentially(schedules[p], brief, shown_palettes, initial_context = { Style: locked_phase2_style })
    assert verify_phase3_apca_and_fsm(ctx)
    proposals.append(ctx)
  return proposals
```

---

## 2. Per-Layer Selection Explanation (Chat Summary)

When presenting the 4 detailed style-sheet proposals in chat, **explicitly state the locked Phase 2 representative style** (and its family) governing the round, and **explain for every proposal and every one of the 4 finishing layers** (`1. 6-Role Color & Polarity`, `2. Sliced-Face Fill & Edge`, `3. Typography Scale & Pairing`, `4. Logo & UI Surface Finish`):
- **What was selected**: the specific palette/color system, fill/edge posture, typography pairing/scale, and logo/UI finish chosen for that proposal.
- **How it was selected**: whether it was curated from the brief/prior layers, family-curated + item-lottery, family-lottery + item-curated, or full lottery—and how it respects the locked Phase 2 representative style's `Cut` and `Face Relations` rules.
- **Why it fits**: the design rationale linking it to the locked Phase 2 representative style and the preceding layers in the top-to-bottom sequence, written in natural designer language rather than raw internal mode codes.

---

## 3. Grounded References & Standards
- **Samantha Warren (2012)**, *Style Tiles* (comparative design-system evaluation).
- **W3C**, *WCAG 2.2 AA* & **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ body / $\ge 45$ UI).
