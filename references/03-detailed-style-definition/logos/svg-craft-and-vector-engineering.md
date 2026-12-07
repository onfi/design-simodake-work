# SVG Craft & Vector Engineering (One-Shot Production Guide)

> **Usage Note**: SVG construction techniques are one-shot production craft guides used when drawing logos—they do **not** need to be recorded as `@references/<phase>/<category>/<technique>` state directives.

## 1. Geometric Grids & Golden Ratio ($\phi \approx 1.618$)
- Construct master logo marks on a square artboard ($512 \times 512$ or $1024 \times 1024$ `viewBox`) with snap-to-grid alignment to eliminate sub-pixel anti-aliasing blur.
- Derive nested/adjacent circle radii via Golden Ratio progression: $r_{k+1} = r_k / \phi$ ($\phi \approx 1.618$, e.g., $100 \rightarrow 61.8 \rightarrow 38.2$).

## 2. Bézier Extrema & Node Minimization
- Place curve anchor points strictly at **extrema** ($0^\circ, 90^\circ, 180^\circ, 270^\circ$ — 12, 3, 6, 9 o'clock) with horizontal/vertical handles locked to $0^\circ$ or $90^\circ$ to prevent inflection bumps.
- Minimize total anchor count $N_{\text{nodes}}$; use Boolean operations (Union, Subtract, Intersect, Exclude) and expand strokes to closed `<path>` outlines before final export.

## 3. Constructive Methods to Satisfy Aesthetic Criteria
Map each aesthetic gate in `00-aesthetics/` directly to a constructive SVG technique:
1. **Subtractive Carving First (No Auto-Shape Stacking)**: Never stack independent primitives or rely on translucent `opacity` overlaps. Carve negative space out of a primary form using `<mask>`, `<clipPath>`, `fill-rule="evenodd"`, or unified `<path>` contours.
2. **Sharp × Taut Tension Pairing (Visual Tension)**: Combine crisp vertices / razor-clean $45^\circ$–$90^\circ$ cuts ($25\%$–$40\%$ of perimeter) with taut $G^2$ curves ($60\%$–$75\%$ of perimeter) inside the same unified contour.
3. **3-Layer Proportional Rhythm (Berlyne–Wundt Sweet Spot $C^* \approx 0.55$)**: Structure the mark on a $\phi$ or $\sqrt{2}$ grid with 3 coordinated layers: (a) Primary Unified Mass, (b) Carved Negative-Space Counter/Slit ($\ge 1.5\text{ px}$ at `16px`), and (c) One Controlled Asymmetry ($\epsilon \in [0.02, 0.08]$).
4. **Shared-Contour Dual Meaning (Schmidhuber Compression Progress)**: Engineer a single shared contour where the negative-space cutout of Concept A simultaneously forms the recognizable silhouette of Concept B.
5. **Black-First Construction $\rightarrow$ Reject-and-Rebuild Gate**: Author strictly in pure `#000` + `#fff` negative space first; verify monochrome silhouette, `16×16px` gap floor, and Gaussian visual center of mass ($\pm 3\%$ of $(0.50W, 0.485H)$) before applying brand colors.

```text
function engineer_svg_logo(concept_a, concept_b, artboard = 512):
  mono_svg = carve_shared_contour_black_first(concept_a, concept_b, sharp_ratio = 0.30, eps = 0.04)
  clean_svg = place_nodes_at_extrema(snap_to_grid(mono_svg, artboard), lock_handles = [0, 90])
  if not passes_aesthetic_and_16px_gates(clean_svg):
    return REJECT_AND_REBUILD
  return apply_brand_palette(clean_svg, viewBox = [0, 0, artboard, artboard], strip_metadata = true)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`viewBox`, `<path>` geometry).
- **Paul Rand**, *Design, Form, and Chaos* (geometric clarity and scale invariance).
