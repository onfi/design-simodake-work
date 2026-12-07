# Repository Agent Guidelines (`design-simodake-work`)

## 1. Research Storage Rule (`tmp/research/`)
- When researching external websites, design systems, award galleries, or third-party references, **always create `tmp/research/<topic>/`** (gitignored via `tmp/`) and save **one Markdown file per researched source** (`tmp/research/<topic>/<slug>.md`) plus a cross-source synthesis (`tmp/research/<topic>/summary.md`).
- Never invent or extrapolate unverified external facts—record only what was directly observed from primary/search sources.

## 2. Copyright & Trademark Hygiene
- Raw commercial brand names, company names, product names, and source URLs may be recorded inside `tmp/research/` for analysis, **never** inside committed files (`SKILL.md`, `README.md`, `references/**/*.md`).
- All committed reference files must use **generalized, neutral design terminology** (never "Brand-X style / 〇〇風").

## 3. Canonical Reference Format & Audit
- Every technique under `references/<phase>/<category>/<slug>/index.md` must contain:
  1. `# <Category>: <Title>`
  2. `` `@references/<phase>/<category>/<slug>(param=default, ...)` ``
  3. `## Intent & Definition`
  4. `## Parameters`
  5. `## Formula & Procedural Algorithm` (LaTeX `$...$` + ` ```text ` pseudocode)
  6. `## Grounded References & Standards`
- Every style under `references/02-rough-visual-competition/styles/<slug>/index.md` must additionally contain `## Layout Composition` directly after `## Parameters`: a three-row table (`Cut`, `Fill`, `Face Relations`) in the format defined in `references/02-rough-visual-competition/visual-direction-archetypes.md`. The backfill is in progress: a style still shown as `—` in that file's Master Selection Index is pending, and any style that is added or edited must gain the section and its index cells in the same change.
- Prescriptive cut ratios (where a cut falls, track fractions, band widths to build with) are never written in `## Layout Composition`; they belong to Phase 4. Measurements observed in a sample (area shares, angles, lightness differences, with the sample count) may be recorded there as evidence for a rule.
- **Forbidden**: Never include `css`, `html`, `js`, `ts`, `jsx`, `tsx`, `scss`, `vue`, or `svelte` fenced code blocks inside `references/**/*.md`.

## 4. Canonical Plane-Geometry Notation ($\Omega = [0, 1]^2$)
All layout, spatial-partition, and color-area specifications express element placement, ratios, similarity, angles, and area proportions on the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH)$):
- **Rectangular Region**: $R_{\text{id}} = [x_0, x_1] \times [y_0, y_1] \subset \Omega$
- **Similarity / Rigid Transform** (scale $\lambda$, rotation $\theta$, translation $\mathbf{t}$): $R'_{\text{id}} = \lambda \mathbf{R}(\theta)(R_{\text{id}} - \mathbf{c}) + \mathbf{c} + \mathbf{t}$
- **Polygonal / Wedge Region**: $P_{\text{id}} = \operatorname{conv}\{\mathbf{v}_1, \dots, \mathbf{v}_m\} \subset \Omega$
- **Polar / Radial Placement**: $\mathbf{p}_k = \mathbf{c} + r(\cos\theta_k, \sin\theta_k)$
- **Area Measure & Partition**: $\mu(R_i) = \iint_{R_i} dx\,dy$, with $\Omega = \bigsqcup_i R_i$ for color/zone area ratios (e.g. $0.60 / 0.30 / 0.10$)
- **Adjacency Coloring (default)**: $\dim(\partial R_i \cap \partial R_j) = 1 \implies c(R_i) \neq c(R_j)$. This is the default only; the `Face Relations` row of the selected style may override it (lightness step, or a shared ground separated by a visible edge).

## 5. Skill-First Verification & No Direct Sample Patching
- When a generated design sample reveals a flaw in layout, color, typography, or style logic, **always fix the skill (`SKILL.md`, `references/**/*.md`) first**, then verify the fix by **regenerating a new sample from scratch** using the updated skill.
- **Never patch or hand-edit a previously generated sample directly** to hide a skill defect—every verification sample must be freshly generated from the revised skill rules.

## 6. Reference Link Direction
Links between references (`@references/...` and Markdown links) follow one direction only:
- `00-aesthetics` and `00-layout-primitives` are foundations: any phase may link to them, and they link to no phase.
- Phase 2 (`02-rough-visual-competition`) links to Phase 3 and Phase 4 techniques.
- Phase 3 (`03-detailed-style-definition`) links to Phase 4, never to Phase 2.
- Phase 4 (`04-page-and-asset-production`) links to neither Phase 2 nor Phase 3.
- Phase 1 stays largely self-contained.
- A style owns the pairing of cut method and fill method and the relation rules between on-screen faces; Phase 3 owns coloring techniques; Phase 4 owns concrete ratios and the components that fill faces.
