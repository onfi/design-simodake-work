# Layout Skeleton Catalog & Random-Seed Mathematical Synthesis

Prevent identical vertical-stack layouts across proposals by combining **Mode A (32-Skeleton Family Catalog)** and **Mode B (Random-Seed Mathematical Layout Synthesis)** during Phase 2 rough competition and Phase 4 page composition.

---

## 1. Two Complementary Layout Divergence Modes

- **Mode A — Family-Grouped Layout Catalog (Curated / Drawn)**: Select intentionally or draw mechanically (`shuf` / PowerShell `Get-Random` / Python / Node) from the 8 structural families × 4 skeletons below, excluding previously shown skeletons.
- **Mode B — Random-Seed Mathematical & Plane-Geometry Layout Synthesis**: Mechanically draw a plane-geometry system (**Dynamic Symmetry Armature**, **Fibonacci Spiral Partition**, **Polar/Radial Orbit**, **Oblique Diagonal Shear**, or **Van de Graaf $2:3:4:6$ Canon**) and synthesize explicit $\Omega = [0,1]^2$ region sets $R_i = [x_0, x_1]\times[y_0, y_1]$, similarity transforms $\lambda \mathbf{R}(\theta)\mathbf{p}+\mathbf{t}$, and area measures $\mu(R_i)$ with whitespace $\mu(R_{\text{empty}}) \in [0.25, 0.58]$. Validate against **Birkhoff Order/Complexity** ($M = O/C$) and **Ngo 14 Interface Measures** ($\ge 0.75$).
- **Flexible Phase 2 Mixing**: Mix Mode A and Mode B across proposals so no two candidates share the same page skeleton.
- **Cut-Family Filter**: When the caller names cut families, draw in Mode A only from skeletons whose `Cut Family` cell lists at least one of them. Mode A is mostly `ortho`, `strip`, and `nest`; for `diag`, `wedge`, `polar`, `curve`, or `tess`, or when the filter leaves no unshown skeleton, use Mode B or draw a pattern of that family from [canvas-partition-catalog.md](canvas-partition-catalog.md).

```text
function synthesize_math_layout(viewport_w):
  ratio = host_runtime_choice([1.618, 1.414, 1.333, 1.500]) // Golden, Silver, Fourth, Fifth
  axis = host_runtime_choice(["asymmetric_split", "offset_rail", "modular_matrix", "banded_alternating"])
  ws_target = host_runtime_uniform(0.28, 0.56)
  tracks = compute_harmonic_tracks(viewport_w, ratio, ws_target)
  assert ngo_composite_harmony(tracks) >= 0.75
  return { axis, ratio, tracks }
```

---

## 2. 32-Skeleton Catalog (8 Balanced Families × 4 Skeletons)

| Family | Skeleton Name | Primary Structure | Companion Reference | Cut Family |
| :--- | :--- | :--- | :--- | :--- |
| **Hero-Centric & Showcase** | Full-Bleed Editorial Hero | Edge-to-edge visual + anchored display title + scroll cue | [layouts/full-bleed-editorial-hero](layouts/full-bleed-editorial-hero/index.md) | `ortho`, `nest` |
| **Hero-Centric & Showcase** | Split-Screen Sticky Hero | 50/50 or $\phi$ sticky visual column + scrolling narrative column | [layouts/split-screen-sticky-hero](layouts/split-screen-sticky-hero/index.md) | `ortho` |
| **Hero-Centric & Showcase** | Centered Product Showcase | Symmetrical focal stage + command/action bar + proof strip | [layouts/centered-product-showcase-hero](layouts/centered-product-showcase-hero/index.md) | `ortho` |
| **Hero-Centric & Showcase** | Kinetic Type Poster Hero | Oversized typographic poster frame + floating metadata ticks | [layouts/kinetic-type-poster-hero](layouts/kinetic-type-poster-hero/index.md) | `ortho`, `diag` |
| **Modular & Bento Grids** | Asymmetric Bento Grid | Mixed `2×2`, `2×1`, `1×1` cells with concentric radii | [layouts/bento-asymmetric-feature-grid](layouts/bento-asymmetric-feature-grid/index.md) | `ortho`, `nest` |
| **Modular & Bento Grids** | Swiss 12-Column Modular | Exposed orthogonal 12-col tracks + crisp hairline rules | [layouts/orthogonal-modular-grids](layouts/orthogonal-modular-grids/index.md) | `ortho` |
| **Modular & Bento Grids** | Masonry Portfolio Wall | Variable-height staggered gallery columns | [layouts/masonry-portfolio-wall](layouts/masonry-portfolio-wall/index.md) | `ortho` |
| **Modular & Bento Grids** | Subgrid Aligned Card Shelf | Multi-card row with locked horizontal baseline tracks | [../00-layout-primitives/subgrid-aligned-shelf](../00-layout-primitives/subgrid-aligned-shelf/index.md) | `ortho` |
| **Editorial & Longform** | Editorial Longform Rail | Left/right margin rail + 65ch prose column + pull quotes | [layouts/editorial-longform-article-rail](layouts/editorial-longform-article-rail/index.md) | `strip`, `ortho` |
| **Editorial & Longform** | Newspaper Broadsheet Grid | Multi-column rules + drop caps + masthead hierarchy | [layouts/newspaper-broadsheet-column-grid](layouts/newspaper-broadsheet-column-grid/index.md) | `ortho` |
| **Editorial & Longform** | Vertical Tategaki Spread | `vertical-rl` Japanese index rail + horizontal body | [../00-layout-primitives/tategaki-vertical-flow](../00-layout-primitives/tategaki-vertical-flow/index.md) | `strip`, `ortho` |
| **Editorial & Longform** | Editorial Colophon Mega-Footer | Oversized typographic footer + multi-column colophon | [layouts/editorial-colophon-mega-footer](layouts/editorial-colophon-mega-footer/index.md) | `ortho` |
| **Catalog & Index** | Archival Catalog Table | Fixed metadata rail + hairline-separated index rows | [layouts/archival-catalog-table-layout](layouts/archival-catalog-table-layout/index.md) | `strip`, `ortho` |
| **Catalog & Index** | Case Study Hover Index | Full-width list rows revealing preview media on hover | [layouts/case-study-hover-index-list](layouts/case-study-hover-index-list/index.md) | `ortho` |
| **Catalog & Index** | Changelog & Roadmap Timeline | Chronological spine + dated release cards | [layouts/changelog-and-roadmap-timeline](layouts/changelog-and-roadmap-timeline/index.md) | `strip` |
| **Catalog & Index** | Filterable Directory Grid | Sticky filter toolbar + responsive RAM card matrix | [ui-recipes/filterable-gallery-toolbar](ui-recipes/filterable-gallery-toolbar/index.md) | `ortho` |
| **Narrative & Scroll** | Sticky Scrollytelling Chapter | Pinned visual stage + advancing narrative beats | [layouts/sticky-scrollytelling-chapter](layouts/sticky-scrollytelling-chapter/index.md) | `ortho` |
| **Narrative & Scroll** | Horizontal Scroll Gallery Band | Vertical-to-horizontal track for sequential exhibits | [layouts/horizontal-scroll-gallery-band](layouts/horizontal-scroll-gallery-band/index.md) | `strip` |
| **Narrative & Scroll** | Temporal Scan-Path Zigzag | Alternating left/right visual-text rhythm | [layouts/temporal-and-scan-path](layouts/temporal-and-scan-path/index.md) | `ortho` |
| **Narrative & Scroll** | Scroll-Snap Full-Viewport Deck | Discrete viewport-locked chapters with snap points | [../00-layout-primitives/scroll-snap-track](../00-layout-primitives/scroll-snap-track/index.md) | `ortho` |
| **Workspace & App Shells** | Three-Pane App Shell | Collapsible nav rail + main canvas + inspector pane | [layouts/saas-app-shell-three-pane](layouts/saas-app-shell-three-pane/index.md) | `strip`, `ortho` |
| **Workspace & App Shells** | Documentation Three-Column | Left tree nav + center prose + right sticky TOC | [layouts/documentation-three-column-layout](layouts/documentation-three-column-layout/index.md) | `strip`, `ortho` |
| **Workspace & App Shells** | Product-Native DevTools Shell | Dense tabular workspace + command bar + status strip | [layouts/product-native-devtools](layouts/product-native-devtools/index.md) | `ortho` |
| **Workspace & App Shells** | Holy Grail Responsive Shell | Header + fluid 3-col body + anchored footer | [../00-layout-primitives/holy-grail](../00-layout-primitives/holy-grail/index.md) | `ortho` |
| **Commerce & Conversion** | E-Commerce PDP Split Gallery | Sticky product media stack + purchase/spec column | [layouts/ecommerce-pdp-split-gallery](layouts/ecommerce-pdp-split-gallery/index.md) | `ortho` |
| **Commerce & Conversion** | Pricing & Comparison Matrix | Tier cards + billing toggle + grouped feature table | [ui-recipes/pricing-tier-cards-with-toggle](ui-recipes/pricing-tier-cards-with-toggle/index.md) | `ortho` |
| **Commerce & Conversion** | Checkout Order Summary Split | Single-column form + sticky order summary rail | [ui-recipes/checkout-order-summary-split](ui-recipes/checkout-order-summary-split/index.md) | `strip`, `ortho` |
| **Commerce & Conversion** | High-Contrast Closer Band | Isolated CTA pedestal + social proof metrics | [ui-recipes/cta-band-high-contrast-closer](ui-recipes/cta-band-high-contrast-closer/index.md) | `ortho` |
| **Experimental & Spatial** | Expressive Spatial Layered | Overlapping z-depth panes + radial focal anchors | [layouts/expressive-spatial-layered](layouts/expressive-spatial-layered/index.md) | `nest`, `ortho` |
| **Experimental & Spatial** | Comic Panel Asymmetric Gutter | Bold ink-bordered asymmetric panels + caption tags | [layouts/comic-panel-asymmetric-gutter](layouts/comic-panel-asymmetric-gutter/index.md) | `ortho`, `diag` |
| **Experimental & Spatial** | Multi-Window Desktop Canvas | Overlapping beveled/floating frames on desktop field | [layouts/multi-window-desktop-canvas](layouts/multi-window-desktop-canvas/index.md) | `nest` |
| **Experimental & Spatial** | Full-Bleed Interactive Canvas | Living generative canvas + minimal floating HUD | [layouts/full-bleed-interactive-canvas](layouts/full-bleed-interactive-canvas/index.md) | `nest` |

---

## 3. Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Jan Tschichold**, *The Form of the Book* (Van de Graaf Canon).
- **David C. T. Ngo et al. (2003)**, *Modelling Interface Aesthetics* (14 interface measures).
- **George D. Birkhoff (1933)**, *Aesthetic Measure* ($M = O / C$).
