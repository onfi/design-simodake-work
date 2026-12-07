# Logo Ideation Matrix & Reduction Protocol (Tacit Knowledge Codified)

Streamlined for AI design execution (omitting Phase 1 discovery paperwork and agency delivery manuals): turns abstract brand intent into memorable, reduced monochrome silhouettes before coloring.

## 1. The 5-Step LLM Logo Ideation & Reduction Pipeline
1. **Flush First-Idea Clichés**: List the $5$–$10$ most obvious literal clichés for the domain (e.g., leaf+circuit for eco-tech, generic globe for global) and explicitly ban them before ideating.
2. **Concept Matrix & Forced Connection**: Build an $M \times N$ matrix crossing **Brand Attributes/Verbs ($X$-axis)** with **Concrete Visual Motifs/Tools/Nature/Letterforms ($Y$-axis)**. Generate $10$–$15$ unexpected intersections using **Visual Metaphor** and **Visual Pun** (double entendre).
3. **Postage-Stamp Monochrome Silhouette Filtering**: Evaluate candidates purely as tiny (`16–24px`) solid black-and-white silhouettes. Discard any concept that relies on color, gradients, or fine detail to read.
4. **Radical Reduction & Geometric Grid Lock (Bokhua Method)**: Iteratively ask *"What can be removed without losing the core metaphor?"* until zero redundant paths remain, then lock the reduced silhouette onto a geometric grid / $G^2$ curves (`00-aesthetics/`).
5. **Post-Form Coloring & Simultaneous Context Stress-Test**: Only *after* the monochrome silhouette is locked, apply the Phase 3 palette ($N_{\text{colors}} \le 3$) and render Light, Dark, Monochrome, `16×16px` Favicon, and Live Header lockups simultaneously.

## 2. Quantitative Invariants & Procedural Ideation Algorithm
$$N_{\text{ban}} \ge 5, \quad |X \times Y| \ge 12, \quad N_{\text{shortlist}} \in [5, 6], \quad \min N_{\text{paths}} \text{ s.t. } \Delta\text{meaning} = 0$$

```text
function ideate_and_reduce_logo(brand_verbs, visual_motifs, banned_cliches):
  assert len(banned_cliches) >= 5
  matrix = cross_product_metaphors(brand_verbs, visual_motifs)
  candidates = filter_out_cliches(matrix, banned_cliches)
  shortlist = select_monochrome_silhouettes(candidates, size_px = 20, count = 6)
  reduced = [radical_reduce_to_grid(s) for s in shortlist]
  return [stress_test_and_color(r, max_hues = 3) for r in reduced]
```

## 3. Minimal Image-Generator Prompt & Mechanical Randomness
- **Round 1 Prompt Template (Strictly Minimal)**:
  - `Black and white logo mark, no text. Motif: <1–2 words>.` (+ optional `<1–2 random nouns>`).
  - Never over-specify stroke weights, slit angles, artist names, or layout rules in Round 1.
- **Mechanical Random Noun Injection (True PRNG)**:
  $$P(k = 0) = 0.61, \quad P(k = 1) = 0.30, \quad P(k = 2) = 0.09$$
  Sample $k$ unrelated dictionary nouns via script (`random.choices([0, 1, 2], weights=[61, 30, 9])[0]`) for Forced Connection.
- **Round 2+ Iteration Rule**: Append only the user's explicit feedback/text onto the selected concept.
- **Polygon-Level SVG Decomposition & Recoloring**: When vectorizing a selected monochrome image, crop out any background card/shadow, trace with Potrace, separate narrow touching junctions so each semantic part becomes an independent `<path>` polygon (avoiding `<clipPath>` hacks), apply brand colors per `<path>`, and visually verify via headless PNG inspection.

## Grounded References & Standards
- **Allan Peters (2023)**, *Logos That Last* (Concept Matrix, Visual Metaphor, Forced Connection).
- **George Bokhua (2022)**, *Principles of Logo Design* (monochrome silhouette reduction & Swiss geometric grid locking).
- **Josef Müller-Brockmann** & **Wucius Wong**, geometric grid construction.
