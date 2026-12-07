# Per-Page Layout Archetypes (Master Index — 20 Patterns)

Select the optimal layout archetype **per page or print spread** using Phase 2's global shell, color system, and typography. **Read the corresponding Tier-2 deep-dive file** under `layouts/` before composing the page.

---

## Foundational Layout Families (4 Core)

| Family | Archetypes | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Orthogonal & Modular** | **Bento Grid, Swiss Modular, Van de Graaf, Holy Grail, Masonry** | Feature showcases, portfolios, books/spreads, SaaS apps, galleries | [layouts/orthogonal-modular-grids/index.md](layouts/orthogonal-modular-grids/index.md) |
| **Product-Native** | **Dense Product Hero, Data-Table as Interface, Split-Screen** | Developer tools, API/financial platforms, dual-choice LPs | [layouts/product-native-devtools/index.md](layouts/product-native-devtools/index.md) |
| **Expressive & Spatial** | **Broken Grid, Asymmetric, Diagonal, Full-Bleed, Layered Overlap** | Creative agencies, luxury/fashion, kinetic campaigns | [layouts/expressive-spatial-layered/index.md](layouts/expressive-spatial-layered/index.md) |
| **Temporal & Scan-Path** | **Scrollytelling, Z-Pattern, F-Pattern** | Interactive tutorials, minimalist LPs/flyers, editorial feeds | [layouts/temporal-and-scan-path/index.md](layouts/temporal-and-scan-path/index.md) |

---

## Page & Band Layout Techniques (16 Patterns)

| Technique | Category | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Full-Bleed Editorial Hero** | Hero | Edge-to-edge photography/atmosphere with scrim-backed display type | [layouts/full-bleed-editorial-hero/index.md](layouts/full-bleed-editorial-hero/index.md) |
| **Split-Screen Sticky Hero** | Hero | Dual-column hero pairing a pinned visual pane with scrollable copy | [layouts/split-screen-sticky-hero/index.md](layouts/split-screen-sticky-hero/index.md) |
| **Centered Product Showcase Hero** | Hero | Symmetrical value proposition stacked above a framed product stage | [layouts/centered-product-showcase-hero/index.md](layouts/centered-product-showcase-hero/index.md) |
| **Kinetic Type Poster Hero** | Hero | Oversized display letterforms with tight tracking and scroll motion | [layouts/kinetic-type-poster-hero/index.md](layouts/kinetic-type-poster-hero/index.md) |
| **Bento Asymmetric Feature Grid** | Feature Band | Heterogeneous card spans (2x1, 1x2, 2x2) in an orthogonal grid | [layouts/bento-asymmetric-feature-grid/index.md](layouts/bento-asymmetric-feature-grid/index.md) |
| **Sticky Scrollytelling Chapter** | Narrative | Pinned visual stage updating statefully as text chapters scroll | [layouts/sticky-scrollytelling-chapter/index.md](layouts/sticky-scrollytelling-chapter/index.md) |
| **Horizontal Scroll Gallery Band** | Media Strip | Lateral media strip with scroll-snap detents | [layouts/horizontal-scroll-gallery-band/index.md](layouts/horizontal-scroll-gallery-band/index.md) |
| **Editorial Longform Article Rail** | Editorial | 66ch reading measure flanked by a narrow marginalia rail | [layouts/editorial-longform-article-rail/index.md](layouts/editorial-longform-article-rail/index.md) |
| **Case Study Hover Index List** | Portfolio | Dense tabular project index with hover/focus visual previews | [layouts/case-study-hover-index-list/index.md](layouts/case-study-hover-index-list/index.md) |
| **Masonry Portfolio Wall** | Portfolio | Variable-height multi-column wall packing heterogeneous artworks | [layouts/masonry-portfolio-wall/index.md](layouts/masonry-portfolio-wall/index.md) |
| **SaaS App Shell Three-Pane** | Application | Fixed nav rail, fluid canvas, and collapsible inspector pane | [layouts/saas-app-shell-three-pane/index.md](layouts/saas-app-shell-three-pane/index.md) |
| **Documentation Three-Column Layout** | Reference | Left nav tree, centered prose column, sticky right on-page TOC | [layouts/documentation-three-column-layout/index.md](layouts/documentation-three-column-layout/index.md) |
| **Ecommerce PDP Split Gallery** | Commerce | Multi-angle media gallery paired with a sticky purchase buy-box | [layouts/ecommerce-pdp-split-gallery/index.md](layouts/ecommerce-pdp-split-gallery/index.md) |
| **Changelog and Roadmap Timeline** | Chronology | Vertical spine anchoring dated release badges and release notes | [layouts/changelog-and-roadmap-timeline/index.md](layouts/changelog-and-roadmap-timeline/index.md) |
| **Archival Catalog Table Layout** | Data | High-density monospace-aligned table with sticky column headers | [layouts/archival-catalog-table-layout/index.md](layouts/archival-catalog-table-layout/index.md) |
| **Editorial Colophon Mega-Footer** | Footer | Multi-column closing band with colophon statement and nav groups | [layouts/editorial-colophon-mega-footer/index.md](layouts/editorial-colophon-mega-footer/index.md) |

---

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Jan Tschichold**, *The Form of the Book* (Van de Graaf Canon).
- **ISO 216**, A-series proportional geometry ($1:\sqrt{2}$).

## Layout Skeleton Divergence Protocol (Phase 2)
Never render 4 Phase 2 proposals using the same vertical stack (`Hero -> 2 Cards -> 5 Steps`). Use [layout-skeleton-catalog.md](layout-skeleton-catalog.md) to mix **Mode A (32-Skeleton Family Catalog)** and **Mode B (Random-Seed Mathematical Layout Synthesis)** across proposals:
- **Split / Sticky Hero** (`split-screen-sticky-hero`)
- **Asymmetric Bento / Grid** (`bento-asymmetric-feature-grid`)
- **Editorial Rail / Catalog** (`archival-catalog-table-layout` / `editorial-longform-article-rail`)
- **Scrollytelling / Horizontal** (`sticky-scrollytelling-chapter` / `horizontal-scroll-gallery-band`)
- **Workspace / Three-Pane** (`saas-app-shell-three-pane` / `documentation-three-column-layout`)

```text
function assign_distinct_layout_skeletons(k = 4):
  families = ["Split/Sticky", "Bento/Grid", "Editorial/Catalog", "Scrollytelling/Horizontal", "Workspace/Three-Pane"]
  return host_runtime_sample_without_replacement(families, k)
```

## Procedural Layout Selector
```text
function select_page_layout(page_type, media_weight):
  if page_type == "dashboard": return "Holy_Grail"
  if page_type == "tutorial":  return "Scrollytelling"
  if media_weight >= 0.65:     return "Full_Bleed_Cinematic"
  return "Bento_Grid"
```
