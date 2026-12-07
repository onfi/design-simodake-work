# Repository Agent Guidelines (`design-simodake-work`)

## 1. Research Storage Rule (`tmp/research/`)
- When researching external websites, design systems, award galleries, or third-party references, **always create `tmp/research/<topic>/`** (gitignored via `tmp/`) and save **one Markdown file per researched source** (`tmp/research/<topic>/<slug>.md`) plus a cross-source synthesis (`tmp/research/<topic>/summary.md`).
- Never invent or extrapolate unverified external facts—record only what was directly observed from primary/search sources.

## 2. Copyright & Trademark Hygiene
- Raw commercial brand names, company names, product names, and source URLs may be recorded inside `tmp/research/` for analysis, **never** inside committed files (`SKILL.md`, `README.md`, `ROADMAP.md`, `references/**/*.md`).
- All committed reference files must use **generalized, neutral design terminology** (never "Brand-X style / 〇〇風").

## 3. Canonical Reference Format & Audit
- Every technique under `references/<phase>/<category>/<slug>/index.md` must contain:
  1. `# <Category>: <Title>`
  2. `` `@references/<phase>/<category>/<slug>(param=default, ...)` ``
  3. `## Intent & Definition`
  4. `## Parameters`
  5. `## Formula & Procedural Algorithm` (LaTeX `$...$` + ` ```text ` pseudocode)
  6. `## Grounded References & Standards`
- **Forbidden**: Never include `css`, `html`, `js`, `ts`, `jsx`, `tsx`, `scss`, `vue`, or `svelte` fenced code blocks inside `references/**/*.md`.
