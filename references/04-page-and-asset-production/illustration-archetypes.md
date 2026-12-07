# Illustration Style Archetypes (Index — 12 Techniques)

Select an illustration style aligned with Phase 2's Visual Style and **read its Tier-2 deep-dive file** under `illustrations/` before generating spot or hero artwork.

---

## Master Selection Index (12 Illustration Techniques)

| Family | Archetypes / Technique | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Line & Ink** | **Editorial Line Art & Hand-Drawn Ink** | Intellectual storytelling, blogs, organic human warmth | [illustrations/line-art-and-hand-drawn/index.md](illustrations/line-art-and-hand-drawn/index.md) |
| **Line & Ink** | **Monoline Technical Spot Icons** | Developer docs, feature grids, uniform-stroke callouts | [illustrations/monoline-technical-spot-icons/index.md](illustrations/monoline-technical-spot-icons/index.md) |
| **Line & Ink** | **Botanical Etching & Engraving** | Editorial publications, heritage packaging, scientific detail | [illustrations/botanical-etching-engraving/index.md](illustrations/botanical-etching-engraving/index.md) |
| **Geometric & Technical** | **30° Isometric Projection & Geometric Flat** | SaaS infrastructure, architectural diagrams, minimalist UI | [illustrations/isometric-and-geometric/index.md](illustrations/isometric-and-geometric/index.md) |
| **Geometric & Technical** | **Architectural Axonometric Cutaway** | Infrastructure teardowns, spatial systems, cross-sections | [illustrations/architectural-axonometric-cutaway/index.md](illustrations/architectural-axonometric-cutaway/index.md) |
| **Geometric & Technical** | **Low-Poly Faceted Geometry** | Abstract data landscapes, geometric terrain, hero backgrounds | [illustrations/low-poly-faceted-geometry/index.md](illustrations/low-poly-faceted-geometry/index.md) |
| **Character & Dimensional** | **Editorial Flat Vector Characters** | Onboarding, empty states, expressive narrative scenes | [illustrations/editorial-flat-vector-characters/index.md](illustrations/editorial-flat-vector-characters/index.md) |
| **Character & Dimensional** | **Clay 3D Soft-Rendered Objects** | Friendly product heroes, tactile UI metaphors, hardware concepts | [illustrations/clay-3d-soft-rendered-objects/index.md](illustrations/clay-3d-soft-rendered-objects/index.md) |
| **Print & Tactile** | **Stencil Overprint & Mixed-Media Collage** | Indie/creative brands, editorial zines, tactile contrast | [illustrations/stencil-print-and-collage/index.md](illustrations/stencil-print-and-collage/index.md) |
| **Print & Tactile** | **Cut-Paper Layered Diorama** | Storytelling banners, environmental depth, editorial covers | [illustrations/cut-paper-layered-diorama/index.md](illustrations/cut-paper-layered-diorama/index.md) |
| **Print & Tactile** | **Watercolor & Ink Wash Organic** | Wellness, culinary, cultural, human-centered editorial | [illustrations/watercolor-ink-wash-organic/index.md](illustrations/watercolor-ink-wash-organic/index.md) |
| **Retro & Bitmap** | **Pixel-Art Retro Sprites** | Developer tools, playful badges, nostalgic interactive UI | [illustrations/pixel-art-retro-sprites/index.md](illustrations/pixel-art-retro-sprites/index.md) |

---

## Grounded References & Standards
- **W3C**, *SVG 2* & *Filter Effects Module Level 1*.
- **ISO 5456-3**, *Axonometric / Isometric technical projection* ($30^\circ$).

## Procedural Illustration Style Selector
```text
function select_illustration_style(brand_archetype):
  if brand_archetype in {"Sage", "Ruler"}: return "Editorial_Line_Art"
  if brand_archetype == "Magician":         return "Isometric_30_Deg"
  if brand_archetype in {"Outlaw", "Jester"}: return "Stencil_Overprint_or_Collage"
  return "Geometric_Flat"
```
