# Design Reference Library Roadmap (350-Technique Target)

This roadmap tracks the expansion of `references/` from **109** to **350** parameterized `@references/<phase>/<category>/<technique>` techniques, ensuring full coverage across Phase 0 foundations, Phase 2 visual styles (48), Phase 3 style definition axes (108), and Phase 4 page/asset production parts (154).

All techniques use generalized, copyright- and trademark-free terminology, canonical 4-section structure (`Intent & Definition`, `Parameters`, `Formula & Procedural Algorithm`, `Grounded References & Standards`), LaTeX math, `text` pseudocode, and zero framework implementation code.

## Quantitative Target Table

| Phase / Category | Baseline | Target | Delta | Notes |
| :--- | ---: | ---: | ---: | :--- |
| `00-aesthetics/` | 5 | 8 | +3 | Gestalt grouping, perceptual color harmony, kinematic motion |
| `00-layout-primitives/` | 16 | 20 | +4 | Vertical flow, aspect-ratio lock, scroll-snap track, subgrid shelf |
| `01-inception-and-strategy/brand-archetypes/` | 12 | 12 | 0 | Complete 12-archetype set |
| `02-rough-visual-competition/styles/` | 26 | 48 | +22 | Award-grounded generalized visual directions |
| **Phase 3 (`03-detailed-style-definition/`)** | **25** | **108** | **+83** | |
| ├ `color-systems/` | 6 | 20 | +14 | Perceptual ramps, semantic tokens, traditional/cultural & high-contrast systems |
| ├ `typography/` | 6 | 20 | +14 | Vertical CJK, optical balance, variable axes, display & tabular systems |
| ├ `spacing-and-grid-systems/` | 0 | 12 | +12 | Spatial scales, modular grids, fluid clamp & subgrid alignment |
| ├ `surfaces-and-elevation/` | 0 | 12 | +12 | Hairlines, ambient/hard shadows, glass, clay, tactile grain & concentric radii |
| ├ `components/` | 5 | 24 | +19 | Granular interactive controls, navigation, overlays & data tables |
| ├ `logos/` | 4 | 10 | +6 | Monograms, negative space, crests, generative & optical wordmarks |
| └ `tone-and-copy/` | 4 | 10 | +6 | Hero formulas, CTA microcopy, empty states, onboarding & voice axes |
| **Phase 4 (`04-page-and-asset-production/`)** | **25** | **154** | **+129** | |
| ├ `layouts/` | 4 | 20 | +16 | Hero archetypes, bento, scrollytelling, app shells, docs & mega-footers |
| ├ `ui-recipes/` | 4 | 40 | +36 | Social proof, pricing, comparison, FAQ, wizards, dashboards & commerce |
| ├ `emphasis/` | 3 | 16 | +13 | Badges, ribbons, highlights, spotlights, callouts & stat reveals |
| ├ `motion-and-interaction/` | 0 | 20 | +20 | Parallax, scroll-scrub, view transitions, springs & reduced-motion fallbacks |
| ├ `vectors/` | 4 | 16 | +12 | Backdrops, drafting grids, noise filters, diagrams & optical icon grids |
| ├ `dataviz/` | 4 | 14 | +10 | KPI cards, sparklines, bars, area, gauges, heatmaps, radar & sankey |
| ├ `illustrations/` | 3 | 12 | +9 | Flat vector, monoline, etching, 3D clay, low-poly, cut-paper & axonometric |
| └ `media/` | 3 | 16 | +13 | Aspect framing, duotone, halftone, hero video, masks & responsive crops |
| **Total** | **109** | **350** | **+241** | Verified via `audit_repo.py` (`errors=0`) |

## Milestones (Completed: 350 / 350)

1. **M1 (`109 -> 128`)**: Create `ROADMAP.md`, sync 8 Phase 2 styles into `visual-direction-archetypes.md`, expand `components/` (`5 -> 24`).
2. **M2 (`128 -> 192`)**: Expand Phase 3 style definition axes (`color-systems`, `typography`, `spacing-and-grid-systems`, `surfaces-and-elevation`, `logos`, `tone-and-copy`) to `108`.
3. **M3 (`192 -> 321`)**: Expand Phase 4 page & asset production (`layouts`, `ui-recipes`, `emphasis`, `motion-and-interaction`, `vectors`, `dataviz`, `illustrations`, `media`) to `154`.
4. **M4 (`321 -> 343`)**: Expand Phase 2 visual styles (`26 -> 48`) with generalized, copyright-safe naming and Phase 3/4 companion links.
5. **M5 (`343 -> 350`)**: Complete Phase 0 (`00-aesthetics` +3, `00-layout-primitives` +4), sync `README.md`, run full audit (`technique_index=350, errors=0`), and push.
