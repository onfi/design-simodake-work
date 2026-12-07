# Image-to-Polygon SVG Logo Workflow (End-to-End Production Guide)

> **Usage Note**: This is the proven end-to-end production workflow for creating publication-grade SVG logos—combining `image-generator` form exploration with Potrace vectorization and polygon-level `<path>` decomposition.

## 1. The 6-Stage Pipeline
1. **Minimal Prompt + Mechanical Randomness (Round 1)**:
   - Use the strictly minimal prompt: `Minimal flat black and white logo mark on pure white background, no text. Motif: <1–2 words>.` (+ optional `<1–2 random nouns>`).
   - Sample random noun count $k \in \{0, 1, 2\}$ via true PRNG ($P(k=0)=0.61,\ P(k=1)=0.30,\ P(k=2)=0.09$) from an unrelated dictionary noun pool. Never add micro-instructions in Round 1.
2. **Visual Selection Before Vectorization**:
   - Present the generated monochrome images directly (Light, Dark inverted, 16px preview). Let the user select or iterate with explicit text before vectorizing.
3. **Clean Crop & Narrow Junction Separation**:
   - Crop strictly inside any generated card/paper border or shadow so zero frame artifacts enter the trace.
   - If two distinct semantic parts (e.g., fruit vs. calyx/leaf) touch at a narrow junction, paint a clean white separation cut across that junction before tracing so each part becomes an independent connected component.
4. **Potrace Vectorization & Polygon-Level `<path>` Decomposition**:
   - Trace the clean monochrome raster with Potrace (`turdSize`, `optTolerance`).
   - Split the `d` attribute into subpaths (`M ... Z`), group inner holes with their enclosing contour (`fill-rule="evenodd"`), and emit independent semantic `<path id="...">` elements (**never use `<clipPath>` hacks** for multi-color logo coloring).
5. **Semantic Post-Form Coloring (Light & Dark Variants)**:
   - Assign exact Phase 3 brand palette colors per semantic `<path>`, producing both Light (`logo.svg` / `favicon.svg`) and Dark (`logo-dark.svg`) SVGs.
6. **Headless PNG Visual Verification**:
   - Render the preview HTML via headless Chrome to PNG and inspect visually to confirm clean part boundaries, zero color bleed, and 16px legibility.

## 2. Quantitative Invariants & Procedural Pipeline
$$P(k = 0) = 0.61,\quad P(k = 1) = 0.30,\quad P(k = 2) = 0.09,\quad N_{\text{clipPath\_hacks}} = 0$$

```text
function image_to_polygon_svg(motif, noun_pool, palette_light, palette_dark):
  k = prng_sample([0, 1, 2], weights = [61, 30, 9])
  prompt = build_minimal_prompt(motif, random_sample(noun_pool, k))
  raw_img = await_user_selection(generate_monochrome_candidates(prompt))
  cropped = crop_inside_card_shadow(raw_img)
  separated = separate_narrow_semantic_junctions(cropped)
  subpaths = potrace_split_subpaths(separated)
  groups = classify_semantic_polygons(subpaths)
  svg_light = emit_multi_path_svg(groups, palette_light)
  svg_dark = emit_multi_path_svg(groups, palette_dark)
  assert verify_headless_png(svg_light, svg_dark)
  return { svg_light, svg_dark }
```

## Grounded References & Standards
- **Allan Peters (2023)**, *Logos That Last* (Forced Connection & visual metaphor).
- **Peter Selinger**, *Potrace* (polygon-to-Bézier vectorization algorithm).
- **W3C**, *SVG 2 Specification* (`<path>`, `fill-rule="evenodd"`, `viewBox`).
