# G7 21-Site Logo Design Workflow (7 Core + 7 Optional Steps)

Synthesized from **21 professional logo design guides across all G7 countries** (3 sources each from US, UK, Japan, Germany, France, Italy, and Canada).

## 1. Universal Core Workflow (Common Across All 21 G7 Sites)
1. **Discovery & Brand Core Brief**: Never open vector tools first. Define mission, target audience, USP, and 3–4 brand personality attributes.
2. **Competitive Audit & Visual Gap Mapping**: Audit direct/indirect competitors to avoid category clichés and locate whitespace.
3. **Word Association / Mind-Mapping $\rightarrow$ High-Volume Rough Sketching**: Generate broad metaphorical concepts and thumbnail sketches, pushing past obvious literal clichés.
4. **Monochrome-First Vectorization & Manual Kerning**: Draft the strongest 2–3 concepts in **pure black & white first**; adjust Bézier extrema, negative space, and manual typography kerning.
5. **Disciplined Color Application**: Apply $2$–$3$ core hues max; verify full-color, dark/reversed, and monochrome contrast.
6. **Contextual Mockups & Extreme Scale Stress-Testing**: Test on realistic touchpoints (headers, business cards, signage) and shrink to `16×16px` favicon / circular social avatar.
7. **Iterative Refinement, Multi-Lockup Package & Brand Guidelines**: Deliver primary, stacked, sub-mark/favicon, and monochrome variants alongside clear-space, minimum-size, and HEX/RGB/CMYK rules.

## 2. Optional & Situational Steps (Regional / Project-Dependent)
1. **Moodboard Pre-Alignment** *(US / UK / FR / IT)*: Align on textures, type feel, and palette direction before sketching.
2. **Brand Sprint / Multi-Stakeholder Workshop** *(US / CA)*: Run structured alignment when multiple decision-makers are involved.
3. **Trademark, Similarity & Font-License Clearance** *(JP / DE / CA CIPO)*: Check similar-mark collision and commercial font licensing before final lock-in.
4. **Custom Lettering & Kanji/Kana Optical Weight Balancing** *(JP / DE / IT)*: Modify existing typefaces or thin dense Kanji strokes (`黒みの均一化`) for bespoke wordmarks.
5. **Physical Print & Spot-Color Verification** *(DE Spot-Color / FR / IT / CA)*: Specify CMYK/Spot-Color values and test embroidery/packaging legibility.
6. **Process Storytelling Presentation** *(UK Pentagram / JP / FR)*: Present `Brief → Insight → Rejected Sketches → Final Solution` rather than raw isolated images.
7. **Responsive Multi-State SVG Simplification** *(US / UK / CA)*: Author adaptive lockups (`Full Lockup` $\rightarrow$ `32px Icon` $\rightarrow$ `16px Micro-Favicon`).

## 3. Quantitative Invariants & Procedural Workflow
$$N_{\text{colors}} \le 3, \quad N_{\text{proposals}} \in [2, 6], \quad S_{\text{favicon}} = 16\times16\text{ px}, \quad g_{\text{inner}}(16\text{ px}) \ge 1.5\text{ px}$$

```text
function run_g7_logo_workflow(brief, options):
  audit = competitive_visual_gap_audit(brief.competitors)
  if options.moodboard: align_moodboard(brief)
  if options.workshop: run_brand_sprint(brief)
  sketches = mind_map_and_sketch(brief, audit)
  mono_vectors = vectorize_monochrome_first(select_top(sketches, n = 3))
  if options.custom_cjk_type: balance_kanji_kana_weights(mono_vectors)
  colored = apply_palette(mono_vectors, max_hues = 3)
  stress_test_mockups_and_16px(colored)
  if options.trademark_check: verify_similarity_and_font_licenses(colored)
  return package_lockups_and_guidelines(colored)
```

## Grounded References & Standards (G7 × 3 Sites = 21 Sources)
- **US (3)**: US Design Studio & Brand Sprint Guides.
- **UK (3)**: *Logo Design Love* (David Airey), *Creative Bloq* (Logo Scalability & Versatility), *Pentagram London* (Strategic Storytelling).
- **JP (3)**: *note* (Designer Process Essays), *notdesignschool.jp / komari.co.jp* (7-Step Logo Manual), *Morisawa / Cocoda* (VI & Type).
- **DE (3)**: *webdesign-journal.de*, *davidbock.agency*, *buero15.com* (7-Schritt Logo-Prozess & Spot-Color).
- **FR (3)**: *32-decembre.fr*, *anfama-studio.fr*, *emilie-briosca.fr* (Brief, Moodboard, Charte Graphique).
- **IT (3)**: *grafigata.com*, *alessandropedrazzoli.com*, *biancolapisdesign.it* (6 Fasi & Regole d'Oro).
- **CA (3)**: *logodesigncanada.ca*, *looka.com*, *casamediahouse.com* (E-Commerce Favicon & CIPO Clearance).
