# design-simodake-work

A comprehensive, phase-gated **Web & Print Design** skill repository for AI agents (`npx skills` compatible).

- Companion site: https://design.simodake.work

## Installation

```bash
npx skills add onfi/design-simodake-work
```

---

## Concept & Design Philosophy

1. **Named & Parameterized Design Techniques (`@technique(params)`)**
   - Every design technique is given a globally unique name so design choices can be explicitly documented, parameterized, and reproduced:
     - **Directory-as-ID (`references/<...>/<technique>/index.md`)**: Each named technique maps 1:1 to a skill-root-relative directory whose main specification file is `index.md` (allowing direct path resolution and future co-location of visual examples, diagrams, or validation assets).
     - **Explicit Invocation Syntax (`@`) vs. Unnamed Prose**:
       - Named techniques are invoked with a leading `@` followed by the skill-root-relative directory path and optional parameters: `@references/02-rough-visual-competition/styles/neo-brutalism(border_px=3, shadow_offset=4)` (or `@references/02-rough-visual-competition/styles/neo-brutalism` for defaults). Using `@` avoids collisions with Markdown LaTeX math (`$...$`) and hex colors/headings (`#...`).
       - Techniques without an established name are written as plain prose without a leading `@` (optionally including inline formulas and parameters). High-reuse unnamed techniques can be promoted into a new `references/<...>/<technique>/index.md` directory.
     - **4-Part Canonical Technique Structure (`index.md`)**: Every technique combines prose, mathematics, and parameters in four standard sections:
       1. `## Intent & Definition` — Natural-language definition of what the technique achieves, when to select it, and how it behaves.
       2. `## Parameters` — Explicit input variables, types/units, valid ranges, and defaults.
       3. `## Formula & Procedural Algorithm` — Mathematical invariants (`$...$`) and language-agnostic procedural pseudocode (` ```text `).
       4. `## Grounded References & Standards` — Primary-source citations (papers, classic texts, W3C/ISO standards).
2. **Abstract $\rightarrow$ Concrete 5-Phase Funnel**
   - Design decisions move strictly from abstract intent to concrete production:
     1. **Phase 1: Concept (`コンセプト`)**: Verbalize purpose, audience, positioning, KPIs, and IA before any visual work.
     2. **Phase 2: Rough Visuals (`ラフビジュアル`)**: Diverge into 5–6 orthogonal rough visual directions (roughly half mainstream/approachable, 1–2 bold/edgy) for user selection.
     3. **Phase 3: Style (`スタイル`)**: Lock the site/publication-wide visual system (global shell, 6-role color, typography, spacing rhythm, tone/copy, logo & SVG craft, UI 8-state visuals, motion physics).
     4. **Phase 4: Page Design (`ページデザイン`)**: Compose individual pages/spreads and produce procedural vectors, DataViz, illustrations, photography, and print prepress assets, with optional PNG visual self-check.
     5. **Phase 5: Export (`Export`)**: Export the approved deliverables into the host repository's actual structure and tech stack.
3. **Pure Design Scope (Framework-Agnostic)**
   - Focuses strictly on design principles, mathematical invariants, and language-agnostic drawing pseudocode—excluding engineering/implementation plumbing (such as token-build pipelines or framework code).
4. **Convention over Configuration (CoC)**
   - Self-evident quality baselines (mobile-first RWD, WCAG 2.2 AA & APCA $|L^c| \ge 75$, Core Web Vitals Good, $3\text{ mm}$ print bleed, $300\text{ ppi}$, CMYK $\text{TAC} \le 300\%$) are applied automatically without bothering the user.
5. **Pure Visual Previews & Double-Click Annotations**
   - Previews are rendered as clean, distraction-free visuals served over a local HTTP server (`.simodake-design/preview/<session-slug>/`) with zero intrusive `<input>` boxes. Every page (including all child/sub pages) loads a shared `/__feedback-beacon.js`. Users double-click any element to leave a CSS-selector-tagged note (auto-saved on change without a submit button, with a Cancel button to retract and an outside-click miniature pin).
6. **2-Tier Primary-Source-Grounded Knowledge Base**
   - Tier-1 indexes summarize *when to choose* each archetype; Tier-2 deep-dive files provide constructive specifications grounded in peer-reviewed papers, classic texts, and W3C/ISO standards.
7. **Silent Internal Rubrics**
   - Quantitative phase-gate rubrics are evaluated silently by the agent to ensure quality before presenting previews—numeric scores are never dumped to the user unless requested.
8. **Separation of Concerns (`README.md` vs. `SKILL.md`)**
   - `README.md` documents the project's concept, philosophy, and architecture for humans. `SKILL.md` intentionally omits design philosophy and contains **strictly operational instructions and routing** for AI agents.

---

## 5-Phase Workflow (`references/`)

- **`00-aesthetics/`** *(Cross-Phase)* — Mathematical & cognitive foundations of beauty: Birkhoff & Rigau–Feixas–Sbert ($M = O/C$), Berlyne–Wundt complexity curve, Schmidhuber compression progress, Ngo 14 interface measures, $G^2$ curvature & Gaussian visual mass
- **`00-layout-primitives/`** *(Cross-Phase)* — Intrinsic inter-component composition primitives (*Every Layout*, *Intrinsic Web Design*, *OOCSS Media Object*): `Stack`, `Box`, `Center`, `Cluster`, `Sidebar`, `Switcher`, `Grid`, `Reel`, `Cover`, `Frame`, `Imposter`, `Icon`
1. **`01-inception-and-strategy/`** — Discovery (CoC baselines), requirements definition, Mark & Pearson Brand Archetypes (`brand-archetypes/`), Web/Print project archetypes, HEART/GSM KPIs, IA topology, Phase 1 rubric
2. **`02-rough-visual-competition/`** — 3–5 orthogonal rough Style Tiles across representative aesthetic styles (`styles/`), MCDM trade-off scoring, Phase 2 rubric
3. **`03-detailed-style-definition/`** — Global Shell, 4/8pt & Modulor spatial rhythm, Color Systems (`color-systems/`), Typography Systems (`typography/`), Tone & Copy (`tone-and-copy/`), Logo Archetypes (`logos/`), UI Components (`components/`), Motion Physics, Phase 3 rubric
4. **`04-page-and-asset-production/`** — Layout Archetypes (`layouts/`), Page Blueprints, Procedural Vectors & SVG Filters (`vectors/`), DataViz (`dataviz/`), Illustrations (`illustrations/`), Photography & PDF/X-4 Prepress (`photography/`), Phase 4 rubric
5. **`05-export/`** — Repository-adaptive final export protocol (`export-to-repository.md`)
