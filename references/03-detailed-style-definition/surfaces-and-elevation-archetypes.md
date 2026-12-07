# Surfaces & Elevation Archetypes
`@references/03-detailed-style-definition/surfaces-and-elevation-archetypes(...)`

## Overview
Surface and elevation archetypes define how interface planes separate from the canvas, convey depth, and express tactile materiality. Rather than treating depth as a single shadow property, these 22 techniques span flat structural hairlines, physically plausible ambient penumbras, optical refraction, extruded relief, analog print & film textures, OS chrome, and geometric nesting.

## Technique Index
1. [Flat Hairline Border System](./surfaces-and-elevation/flat-hairline-border-system/index.md) — Sub-pixel/logical-pixel strokes and low-delta luminance separation without drop shadows.
2. [Multi-Layer Ambient Shadow](./surfaces-and-elevation/multi-layer-ambient-shadow/index.md) — Stacked geometric shadow layers combining contact occlusion with soft penumbras.
3. [Hard Offset Brutalist Shadow](./surfaces-and-elevation/hard-offset-brutalist-shadow/index.md) — Zero-blur, full-opacity solid translations with tactile press collapse.
4. [Frosted Glassmorphism Surface](./surfaces-and-elevation/frosted-glassmorphism-surface/index.md) — Gaussian-blurred, saturation-boosted translucent backdrops with specular rim strokes.
5. [Liquid Glass Specular Refraction](./surfaces-and-elevation/liquid-glass-specular-refraction/index.md) — Edge-weighted optical refraction, Fresnel rim reflections, and directional catchlights.
6. [Claymorphic Inflated Surface](./surfaces-and-elevation/claymorphic-inflated-surface/index.md) — Pillowed 3D forms using opposing inner highlight/shadow pairs and tinted outer drops.
7. [Neumorphic Extruded Relief](./surfaces-and-elevation/neumorphic-extruded-relief/index.md) — Same-substrate bas-relief revealed by symmetric light and dark directional shadows.
8. [Paper Grain and Tactile Noise](./surfaces-and-elevation/paper-grain-and-tactile-noise/index.md) — High-frequency fBm micro-texture composited via soft-light to eliminate digital banding.
9. [Metallic Chrome Brushed Finish](./surfaces-and-elevation/metallic-chrome-brushed-finish/index.md) — Anisotropic directional streaks paired with multi-stop specular reflection bands.
10. [Neon Glow Border Emission](./surfaces-and-elevation/neon-glow-border-emission/index.md) — Self-luminous high-lightness core strokes surrounded by atmospheric bloom halos.
11. [Cutout Sticker Die-Cut Edge](./surfaces-and-elevation/cutout-sticker-die-cut-edge/index.md) — Morphologically dilated opaque perimeter contours with tight contact shadows.
12. [Concentric Corner Radius Nesting](./surfaces-and-elevation/concentric-corner-radius-nesting/index.md) — Parallel offset curvature ($R_{\text{in}} = \max(R_{\min}, R_{\text{out}} - p)$) for nested containers.
13. [High-Contrast Photocopier Grain](./surfaces-and-elevation/photocopy-xerox-high-contrast-grain/index.md) — Electrostatic toner binarization with stochastic speckle and drum streaks.
14. [Glossy Specular Bevel Surface](./surfaces-and-elevation/glossy-specular-bevel-aero-surface/index.md) — Backdrop-blurred translucent glass with an upper specular horizon and dual inner bevels.
15. [Silkscreen Rough Ink Bleed Surface](./surfaces-and-elevation/silkscreen-rough-ink-bleed-surface/index.md) — Domain-warped capillary ink wicking with subtle woven mesh density variation.
16. [Oxidized Sepia Weathered Patina](./surfaces-and-elevation/oxidized-sepia-weathered-patina/index.md) — Archival warm tonal shift with perimeter vignette darkening and foxing stains.
17. [Thick Structural Bar Rule Framing](./surfaces-and-elevation/thick-structural-bar-rule-framing/index.md) — Heavy $4\text{–}16\,\text{px}$ solid structural bars anchored to selected edges without shadows.
18. [Translucent Neon Overlay Strip](./surfaces-and-elevation/translucent-neon-overlay-strip/index.md) — High-chroma fluorescent tape ribbons composited over content via screen or multiply.
19. [Retro Beveled OS Window Chrome](./surfaces-and-elevation/retro-beveled-os-window-chrome/index.md) — Classic desktop OS stepped 3D bevel rings for outset and inset panel affordances.
20. [Multi-Plate Misregistered Overprint](./surfaces-and-elevation/multi-plate-misregistered-overprint/index.md) — Translated spot-color ink plates composited subtractively for chromatic edge fringes.
21. [Blind Emboss and Raw Pulp Stock](./surfaces-and-elevation/blind-emboss-and-raw-pulp-stock/index.md) — Uninked grazing-light heightfield relief pressed into fibrous cotton pulp paper.
22. [Scratched Celluloid Film Surface](./surfaces-and-elevation/scratched-celluloid-film-surface/index.md) — Vertical gate-weave emulsion scratches, dust specks, and silver-halide grain.
23. [Sliced-Face Fill & Edge Modes](./surfaces-and-elevation/sliced-face-fill-modes/index.md) — Interior fills (`void_canvas`, `solid_tonal`, `gradient_directed`, `photo_clip`, `pattern_hatch`) and selective edge strokes for polygon and arc-truncated faces.

## Unified Elevation & Surface Composition Model
A surface's perceived elevation $z$ and material response $M$ can be composed by combining geometric framing ($R_{\text{in}}$), boundary contrast ($\Delta L^*$), and optical/shadow layers:
$$C_{\text{surface}} = \text{Composite}\left(B_{\text{backdrop}},\, S_{\text{outer}}(z),\, F_{\text{material}},\, S_{\text{inner}}\right)$$

```text
function select_surface_archetype(elevation_z, material_mode, contrast_mode):
    if elevation_z == 0 and contrast_mode == "hairline":
        return "flat-hairline-border-system"
    if material_mode == "translucent_blur":
        return "frosted-glassmorphism-surface"
    if material_mode == "refractive_lens":
        return "liquid-glass-specular-refraction"
    if contrast_mode == "brutalist":
        return "hard-offset-brutalist-shadow"
    return "multi-layer-ambient-shadow"
```

## Containment Posture & Weighted Lottery (70% Frameless / 30% Framed)

To cure AI "Box-itis" (wrapping every section in card borders), Phase 2 proposals draw a **Containment Posture** with a `70%` frameless bias:
- **Frameless / Open (`70%`)**:
  - `Open Canvas / Whitespace Only` (`30%`): Gestalt proximity separation ($d_{\text{inter}} \ge 2.5 \cdot d_{\text{intra}}$), zero borders or cards.
  - `Full-Bleed Tonal Bands` (`20%`): Full-viewport background lightness shifts ($\Delta L \in [0.03, 0.06]$), zero inner card borders.
  - `Single-Edge Open Hairline` (`20%`): $1\text{ px}$ top or left structural rule only; remaining 3 edges stay open.
- **Framed (`30%`)**:
  - `Selective Hero Framing` (`15%`): Frame at most 1 focal interactive element (e.g., terminal/CTA); all other sections stay frameless.
  - `Modular Card / Pane Grid` (`15%`): Deliberate card/pane containment when style-appropriate.

```text
function draw_containment_posture():
  pool = [
    ("Open_Canvas", 30), ("Full_Bleed_Bands", 20), ("Single_Edge_Hairline", 20),
    ("Selective_Hero_Frame", 15), ("Modular_Card_Grid", 15)
  ]
  return host_runtime_weighted_choice(pool)
```

## Grounded References & Standards
- W3C CSS Backgrounds and Borders Module Level 3 (`box-shadow`, `border-radius`).
- W3C Filter Effects Module Level 2 (`backdrop-filter`) and SVG Filter Effects (`feTurbulence`, `feMorphology`, `feDisplacementMap`).
- WCAG 2.2 Contrast (Minimum) SC 1.4.3 and Non-text Contrast SC 1.4.11 for surface and boundary legibility.
