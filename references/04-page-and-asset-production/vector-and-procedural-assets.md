# Vector, Icon, and Procedural Asset Generation (Index + Format Guide)

Generate deterministic, infinitely scalable vector graphics, icons, generative textures, and filter pipelines. **Read the corresponding Tier-2 deep-dive file** under `vectors/` before authoring vector assets.

---

## 1. SVG vs. WebP/AVIF vs. PNG Decision Matrix

| Format | Core Technology | Use When | Do NOT Use When |
| :--- | :--- | :--- | :--- |
| **SVG** | Mathematical paths & filters | UI icons, logos, geometric illustrations, DataViz charts, animated/theme-reactive UI graphics | Complex photographs or dense painterly textures (path count & file size explode) |
| **WebP / AVIF** | Lossy/lossless raster compression | Photographs, hero banners, complex product imagery, gradients/textures (default web raster for CWV) | Sharp UI screenshots or icons needing infinite zoom |
| **PNG** | Lossless pixel grid | Detailed UI screenshots with crisp text, strict lossless pixel integrity, universal email fallbacks | Photos (far heavier than WebP/AVIF) or icons/logos (far heavier than SVG) |

---

## 2. Master Selection Index (16 Procedural & Vector Patterns)

| Family | Patterns Covered | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Bézier & Icon Keylines** | Affine transforms, $\kappa = 0.55228475$ arcs, $24\times 24$ keylines | Custom icons, geometric marks, optical centering | [vectors/bezier-and-icon-keylines/index.md](vectors/bezier-and-icon-keylines/index.md) |
| **Organic Waves & Blobs** | Sinusoidal dividers, Polar Fourier blobs, `pathLength=100` rings, RDP | Section transitions, organic backdrops, progress gauges | [vectors/organic-waves-and-blobs/index.md](vectors/organic-waves-and-blobs/index.md) |
| **Grids & Tessellations** | Dot/line/isometric grids, **Truchet tiles**, **Voronoi**, geometric halftones, diagrams | Technical backgrounds, architectural diagrams, mockup frames | [vectors/geometric-grids-and-tessellations/index.md](vectors/geometric-grids-and-tessellations/index.md) |
| **SVG Filter Pipelines** | **Perlin** `<feTurbulence>`, `<feColorMatrix>` duotone/threshold, `<feDisplacementMap>`, grain | Procedural paper/noise textures, duotone, organic distress | [vectors/svg-filter-pipelines/index.md](vectors/svg-filter-pipelines/index.md) |
| **Dot Matrix & Crosshair Backdrop** | Cartesian dot lattice with periodic `+` registration crosshairs | Technical canvases, dashboards, spatial alignment backdrops | [vectors/dot-matrix-and-crosshair-backdrop/index.md](vectors/dot-matrix-and-crosshair-backdrop/index.md) |
| **Blueprint Drafting Grid Overlay** | Dual-hierarchy minor/major orthogonal drafting grid | Engineering schematics, layout inspection, technical heroes | [vectors/blueprint-drafting-grid-overlay/index.md](vectors/blueprint-drafting-grid-overlay/index.md) |
| **Halftone Dot Gradient Pattern** | Rotated dot lattice with $\sqrt{t}$ area-modulated radii | Print-inspired tonal transitions, masked shapes, data shading | [vectors/halftone-dot-gradient-pattern/index.md](vectors/halftone-dot-gradient-pattern/index.md) |
| **Fractal Noise Paper Grain Filter** | Multi-octave `<feTurbulence>` desaturated alpha-blended grain | Tactile paper fiber and film grain over flat surfaces | [vectors/fractal-noise-paper-grain-filter/index.md](vectors/fractal-noise-paper-grain-filter/index.md) |
| **Isometric Wireframe Architecture** | $30^\circ$ orthographic axonometric projection | Modular 3D-like architectural blocks, layered stacks | [vectors/isometric-wireframe-architecture/index.md](vectors/isometric-wireframe-architecture/index.md) |
| **Technical System Diagram Nodes** | Bounded node containers with evenly spaced I/O port anchors | Architecture diagrams, state machines, pipeline graphs | [vectors/technical-system-diagram-nodes/index.md](vectors/technical-system-diagram-nodes/index.md) |
| **Organic Contour Topographic Lines** | Marching Squares iso-contours from 2D scalar fields | Editorial backdrops, terrain dividers, density maps | [vectors/organic-contour-topographic-lines/index.md](vectors/organic-contour-topographic-lines/index.md) |
| **Radial Sunburst & Concentric Rings** | Polar concentric circles with equiangular radial rays | Telemetry backdrops, focal hero halos, circular gauges | [vectors/radial-sunburst-and-concentric-rings/index.md](vectors/radial-sunburst-and-concentric-rings/index.md) |
| **Decorative Corner Brackets & Ticks** | Symmetric corner L-brackets and edge ruler tick marks | Framing technical cards, media viewports, callout panels | [vectors/decorative-corner-brackets-and-ticks/index.md](vectors/decorative-corner-brackets-and-ticks/index.md) |
| **Curved Connector Flow Arrows** | $C^1$-continuous cubic Bézier connectors with `<marker>` arrows | Linking diagram nodes, flowcharts, annotated callouts | [vectors/curved-connector-flow-arrows/index.md](vectors/curved-connector-flow-arrows/index.md) |
| **Custom Icon Optical Grid (24px)** | $24\times 24$ viewBox with $20\times 20$ live area and volume keylines | Authoring cohesive custom UI icon sets | [vectors/custom-icon-optical-grid-24px/index.md](vectors/custom-icon-optical-grid-24px/index.md) |
| **Generative Lissajous & Guilloché** | Coupled harmonic oscillators and polar rosette modulation | Ornamental borders, mathematical hero illustrations, motion paths | [vectors/generative-lissajous-and-guilloche/index.md](vectors/generative-lissajous-and-guilloche/index.md) |

---

## Grounded References & Standards
- **W3C**, *SVG 2* & *Filter Effects Module Level 1*.
- **Ken Perlin (1985)**, *An Image Synthesizer* (`fractalNoise` / `turbulence`).
- **Urs Ramer (1972)** & **David Douglas & Thomas Peucker (1973)**, *Polyline simplification*.
- **Optical Iconography Keyline Standards** & *web.dev* image format guidance.

## 3. Procedural Asset Format Selector
```text
function select_asset_format(is_vector_or_chart, is_photo, needs_lossless_ui):
  if is_vector_or_chart: return "SVG"
  if is_photo:           return "AVIF_or_WebP"
  if needs_lossless_ui:  return "PNG"
  return "WebP"
```
