# Spatial Rhythm, Harmonic Scales, and Containment Math

Grounded in **Dual-Tier Enterprise Spacing**, **Swiss Modular Typography**, and **Le Corbusier's Modulor**. Disharmonious whitespace occurs when values leave the scale or violate containment hierarchy.

---

## 1. Spacing Progression Methodologies

### A. 4pt / 8pt Linear Sub-Grid (Industry UI Standard)
- **8pt Grid (Macro & Layout)**: $8, 16, 24, 32, 40, 48, 64, 80, 96\text{ px}$ — divides standard viewports ($375, 768, 1280, 1440$) cleanly and prevents sub-pixel blur.
- **4pt Sub-Grid (Micro & High-Density)**: $4, 8, 12, 16, 20, 24\text{ px}$ — used inside dense components (chips, table cells, icon-to-label gaps).

### B. Dual-Tier Component & Layout Scale
Separate **Component-Internal Spacing** from **Layout-Macro Spacing**:
$$S_{\text{UI}} = \{2,\ 4,\ 8,\ 12,\ 16,\ 24,\ 32,\ 48,\ 64,\ 96,\ 128\}\text{ px}$$
Never mix off-scale numbers (`18px`, `22px`, `28px`) alongside `24px`.

### C. Ratio-Based & Fibonacci Scales (Editorial / Macro Rhythm)
- **Geometric Modular Scale**: $s_n = s_0 \cdot r^n$ (e.g., $s_0 = 8\text{ px}$, $r = 1.5$ or $\phi \approx 1.618$) for dramatic landing-page and print-spread section leaps.
- **Fibonacci / Modulor Sequence**: $8, 13, 21, 34, 55, 89, 144\text{ px}$ (or snapped to nearest $4\text{ px}$ boundary: $8, 12, 20, 32, 56, 88, 144$) for natural organic proportions.

---

## 2. Hierarchical Containment Invariant (Inside $\le$ Outside)

Spacing must expand monotonically from micro-elements outward to page sections:

$$g_{\text{micro}} < g_{\text{intra}} \le p_{\text{container}} \le g_{\text{inter}} < p_{\text{section}}$$

| Tier | Token Range | Purpose |
| :--- | :--- | :--- |
| **Micro** ($g_{\text{micro}}$) | `4px - 8px` | Icon-to-label, badge padding |
| **Intra-Component** ($g_{\text{intra}}$) | `12px - 16px` | Heading-to-body, form label-to-field |
| **Container Padding** ($p_{\text{container}}$) | `24px - 32px` | Inner breathing room of cards/panels |
| **Inter-Component** ($g_{\text{inter}}$) | `24px - 32px` | Gap between sibling cards ($\ge p_{\text{container}}$) |
| **Section Cadence** ($p_{\text{section}}$) | `48px - 96px` | Macro separation between page bands |

---

## 3. Concentric Radius & Optical Leading Trim

- **Concentric Border Radius**: When nesting rounded container $B$ (padding $p$) inside outer container $A$ (radius $r_{\text{out}}$):
  $$r_{\text{in}} = \max(0,\ r_{\text{out}} - p)$$
- **Baseline Unit ($u_{\text{base}} \in \{4, 8\}\text{ px}$)**: Snap line-heights (`24px`, `32px`, `48px`) and vertical margins to integer multiples of $u_{\text{base}}$.
- **Optical Leading Compensation**: Because text boxes carry half-leading above ascenders and below descenders, optically tight containers balance best when vertical padding aligns to visual cap-height rather than raw box bounds.

## 4. Procedural Containment Validator
```text
function validate_containment(g_micro, g_intra, p_container, g_inter, p_section):
  allowed = {2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128}
  assert all(v in allowed for v in [g_micro, g_intra, p_container, g_inter, p_section])
  assert g_micro < g_intra <= p_container <= g_inter < p_section
```

## Grounded References & Standards
- **Dual-Tier 4/8pt Spatial Scale** (component vs. layout spacing tokens).
- **Le Corbusier**, *The Modulor* & **Fibonacci** organic spatial progressions.

---

## 5. Spacing & Grid Systems Catalog

- [4pt / 8pt Spatial Scale](spacing-and-grid-systems/four-eight-point-spatial-scale/index.md)
- [12-Column Swiss Modular Grid](spacing-and-grid-systems/twelve-column-swiss-modular/index.md)
- [Asymmetric Golden & Silver Ratio Grid](spacing-and-grid-systems/asymmetric-golden-silver-grid/index.md)
- [High-Density Dashboard Grid](spacing-and-grid-systems/high-density-dashboard-grid/index.md)
- [Luxury & Generous Whitespace](spacing-and-grid-systems/luxury-generous-whitespace/index.md)
- [Fluid Clamp Spacing Tokens](spacing-and-grid-systems/fluid-clamp-spacing-tokens/index.md)
- [Container-Query Adaptive Grid](spacing-and-grid-systems/container-query-adaptive-grid/index.md)
- [Vertical Baseline Rhythm](spacing-and-grid-systems/vertical-baseline-rhythm/index.md)
- [Editorial Multi-Column Flow](spacing-and-grid-systems/editorial-multi-column-flow/index.md)
- [Subgrid Card Alignment](spacing-and-grid-systems/subgrid-card-alignment/index.md)
- [Full-Bleed Breakout Container](spacing-and-grid-systems/full-bleed-breakout-container/index.md)
- [Optical Margin & Inset Compensation](spacing-and-grid-systems/optical-margin-and-inset-compensation/index.md)
- [Plane Geometry Dynamic Symmetry](spacing-and-grid-systems/plane-geometry-dynamic-symmetry/index.md)
- [Fibonacci Spiral Partition](spacing-and-grid-systems/fibonacci-spiral-partition/index.md)
- [Polar & Radial Orbit Layout](spacing-and-grid-systems/polar-radial-orbit-layout/index.md)
- [Diagonal-Axis Constructivist Grid](spacing-and-grid-systems/diagonal-axis-constructivist-grid/index.md)
- [Mandala Radial Concentric Grid](spacing-and-grid-systems/mandala-radial-concentric-grid/index.md)
- [Hyper-Dense Annotated Margin Grid](spacing-and-grid-systems/hyper-dense-annotated-margin-grid/index.md)
- [Neoplastic Orthogonal Partition Grid](spacing-and-grid-systems/neoplastic-orthogonal-partition-grid/index.md)
- [Vorticist Acute Wedge Grid](spacing-and-grid-systems/vorticist-acute-wedge-grid/index.md)
- [Symmetric Perspective Horizon Grid](spacing-and-grid-systems/symmetric-perspective-horizon-grid/index.md)
- [Broken Deconstructed Overlap Grid](spacing-and-grid-systems/broken-deconstructed-overlap-grid/index.md)
- [Square Jacket Band Partition Grid](spacing-and-grid-systems/square-jacket-band-partition-grid/index.md)
- [Specimen Index Callout Grid](spacing-and-grid-systems/specimen-index-callout-grid/index.md)
- [Continuous Folio Data Layer Grid](spacing-and-grid-systems/continuous-folio-data-layer-grid/index.md)

---

## 6. Spatial Density Tier Weighted Lottery (Phase 2)

- **Airy / Generous (`40%`)**: $W_{\text{space}} \in [0.45, 0.62]$, section gap $\ge 96\text{ px}$.
- **Balanced (`40%`)**: $W_{\text{space}} \in [0.32, 0.44]$, section gap $64$–$80\text{ px}$.
- **High-Density (`20%`)**: $W_{\text{space}} \in [0.20, 0.31]$, section gap $32$–$48\text{ px}$.

```text
function draw_spatial_density():
  return host_runtime_weighted_choice([("Airy", 40), ("Balanced", 40), ("High_Density", 20)])
```
