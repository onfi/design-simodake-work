# Phase 5: Design System Construction (Default) & Repository Export

Grounded in a cross-sector synthesis of 20 public design systems, Phase 5 **defaults** to building a **scale-adaptive, multi-page HTML Design System** that serves both **human reviewers** (live visual previews, Do/Don't rules, attached Phase 3 comp) and **AI agents / LLMs** (`data-ds-*` and `aria-*` semantic markers, embedded JSON tokens, and copy-ready `<code>` snippets). Direct repository export remains available as an **optional** mode ([export-to-repository.md](export-to-repository.md)).

---

## 1. Cross-Sector GCD Core & Recommended Optional Modules

### GCD Core ($\ge 18/20$ prevalence)
1. **Overview & Principles** (`overview-and-principles`) — System identity, design principles, setup quickstart, and scale-adaptive navigation.
2. **Foundations & Tokens** (`foundations-and-tokens`) — Primitive vs. Semantic vs. Component tokens (6-role OKLCH color, type scale, 4/8pt spacing, elevation, motion) + embedded JSON.
3. **Components** (`component-spec-and-snippet`) — Live preview, anatomy, 8-state FSM, Do/Don't rules, and `<code>` snippet.
4. **Patterns & Layouts** (`patterns-and-recipes`) — Multi-component flows, navigation hierarchies, and page templates.
5. **Accessibility Hub** (`accessibility-hub`) — WCAG 2.2 AA / APCA $|L^c| \ge 75$, keyboard traversal, ARIA contracts, `reduced-motion`.
6. **Phase 3 Comp Attachment** (`phase3-comp-attachment`) — Attached Phase 3 style comp (`comp.html`) for side-by-side visual reference.

### Recommended & Specialized Optional Modules ($4$–$11/20$ prevalence)
- **Content & UX Writing** (`content-and-ux-writing`) — Voice/tone posture, microcopy, error & empty-state phrasing.
- **Iconography & Media Kit** (`iconography-and-media-kit`) — Icon optical grid, illustration rules, aspect ratios.
- **Multi-Theme & Locale** (`multi-theme-and-locale`) — Light/dark polarity tokens, CJK/LTR writing modes, localization.
- **Governance & Changelog** (`governance-and-changelog`) — Maturity status, versioning, migration notes.
- **Data Visualization Kit** (`data-visualization-kit`) — Chart colorblind-safe palettes, axes, and KPI card specs.
- **LLM Semantic HTML Markers** (`llm-semantic-html-markers`) — `data-ds-*`, `aria-*`, and `<script type="application/json" data-ds-tokens>` contract.

---

## 2. Scale-Adaptive Multi-Page HTML & Output Destination

- **Output Destination**: Ask the user where to write the design system; if unspecified, default to `.simodake-design/design-system/<session-slug>/`.
- **Scale Adaptation**:
  - **Compact / LP** ($N_{\text{comp}} \le 6$): `index.html` + `comp.html`.
  - **Standard Site / App**: `index.html`, `foundations.html`, `components.html`, `patterns.html`, `comp.html`.
  - **Enterprise / Multi-Product**: Add `accessibility.html`, `content.html`, `media.html`, `changelog.html`.
- **Code Snippets (`<pre><code data-ds-snippet="..." data-ds-format="...">`)**: Default to self-contained HTML with inline `<style>` inside `<code>`; adapt automatically to the host repository's stack (JSX, SFC, class CSS, Sass/SCSS, utility classes) when present.

```text
function build_phase5_design_system(state, repo_root, user_out_dir = null):
  out_dir = user_out_dir or (".simodake-design/design-system/" + state.sessionSlug)
  stack = detect_host_stack(repo_root) // default: "inline-style-html"
  pages = select_pages_by_scale(state.components_count)
  for page in pages:
    emit_html_with_ds_markers(out_dir / page, stack, attach_phase3_comp = true)
  return out_dir
```

---

## 3. Design System Parts Index

| Part | Prevalence Tier | Deep-Dive Reference |
| :--- | :--- | :--- |
| **Overview & Principles** | GCD Core | [overview-and-principles](design-system-parts/overview-and-principles/index.md) |
| **Foundations & Tokens** | GCD Core | [foundations-and-tokens](design-system-parts/foundations-and-tokens/index.md) |
| **Component Spec & Snippet** | GCD Core | [component-spec-and-snippet](design-system-parts/component-spec-and-snippet/index.md) |
| **Patterns & Recipes** | GCD Core | [patterns-and-recipes](design-system-parts/patterns-and-recipes/index.md) |
| **Accessibility Hub** | GCD Core | [accessibility-hub](design-system-parts/accessibility-hub/index.md) |
| **Phase 3 Comp Attachment** | Core Comp | [phase3-comp-attachment](design-system-parts/phase3-comp-attachment/index.md) |
| **Content & UX Writing** | Recommended Optional | [content-and-ux-writing](design-system-parts/content-and-ux-writing/index.md) |
| **Iconography & Media Kit** | Recommended Optional | [iconography-and-media-kit](design-system-parts/iconography-and-media-kit/index.md) |
| **Multi-Theme & Locale** | Recommended Optional | [multi-theme-and-locale](design-system-parts/multi-theme-and-locale/index.md) |
| **Governance & Changelog** | Recommended Optional | [governance-and-changelog](design-system-parts/governance-and-changelog/index.md) |
| **Data Visualization Kit** | Specialized Optional | [data-visualization-kit](design-system-parts/data-visualization-kit/index.md) |
| **LLM Semantic HTML Markers** | AI Reuse Contract | [llm-semantic-html-markers](design-system-parts/llm-semantic-html-markers/index.md) |

---

## Grounded References & Standards
- **W3C**, *Design Tokens Format Module*, *HTML Living Standard*, & *WAI-ARIA 1.2*.
- **W3C**, *WCAG 2.2* & **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ body).
