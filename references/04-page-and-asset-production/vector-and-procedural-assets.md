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

## 2. Master Selection Index (32 Procedural & Vector Patterns)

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
| **Constructivist Wedge and Circle** | Piercing diagonal wedge, circular disc, and orthogonal bar | Editorial hero marks, poster-inspired callouts, bold anchors | [vectors/constructivist-wedge-and-circle/index.md](vectors/constructivist-wedge-and-circle/index.md) |
| **Vorticist Razor Diagonal Rays** | Convergent off-center fan of tapered angular shards | Kinetic hero backdrops, split-screen transitions, dynamic frames | [vectors/vorticist-razor-diagonal-rays/index.md](vectors/vorticist-razor-diagonal-rays/index.md) |
| **Postmodern Geometric Squiggle & Confetti** | Seamless toroidal tile of sinusoidal squiggles and primitive confetti | Playful card textures, high-energy badges, patterned backdrops | [vectors/memphis-squiggle-confetti-pattern/index.md](vectors/memphis-squiggle-confetti-pattern/index.md) |
| **Wireframe 3D Mesh Horizon** | Pinhole-projected 3D ground grid with heightfield modulation | Spatial depth stages, digital topography, retro-futurist vistas | [vectors/wireframe-3d-mesh-horizon/index.md](vectors/wireframe-3d-mesh-horizon/index.md) |
| **Organic Whiplash Border Frame** | Quadrant-mirrored $C^1$ cubic Bézier whiplash corner tendrils | Editorial covers, decorative plaques, botanical frame borders | [vectors/psychedelic-art-nouveau-frame/index.md](vectors/psychedelic-art-nouveau-frame/index.md) |
| **Barcode and Warning Hazard Stripes** | Rotated periodic hazard pattern and deterministic 1D barcode strip | Technical metadata, caution boundaries, packaging motifs | [vectors/barcode-and-warning-hazard-stripes/index.md](vectors/barcode-and-warning-hazard-stripes/index.md) |
| **Thick Geometric Rule Dividers** | Compound heavy/hairline rules, chamfered ends, central medallions | Editorial sectioning, typographic hierarchy, structural dividers | [vectors/thick-geometric-rule-dividers/index.md](vectors/thick-geometric-rule-dividers/index.md) |
| **Halftone Radial Starburst** | Alternating polar starburst polygon with decaying halftone dot rings | Callout badges, promotional seals, energetic focal accents | [vectors/halftone-radial-starburst-burst/index.md](vectors/halftone-radial-starburst-burst/index.md) |
| **Optical Illusion Tessellation Tile** | Boundary-fixed sinusoidal lattice warp with parity inversion | Kinetic backgrounds, optical art covers, geometric surfaces | [vectors/optical-illusion-tessellation-tile/index.md](vectors/optical-illusion-tessellation-tile/index.md) |
| **Rubber Stamp and Seal Motif** | Serrated perimeter ring, concentric borders, curved `<textPath>` | Authenticity badges, archival labels, approval seals | [vectors/rubber-stamp-and-seal-motif/index.md](vectors/rubber-stamp-and-seal-motif/index.md) |
| **Liquid Metal Star Ornament** | High-kurtosis concave Bézier astroid with specular lighting | Metallic sparkle accents, editorial stickers, chrome emblems | [vectors/acid-chrome-tribal-star-ornament/index.md](vectors/acid-chrome-tribal-star-ornament/index.md) |
| **Classic Desktop OS 16px Pixel Icon** | RLE-merged $16\times 16$ crisp-edge matrix with 1px bevel shading | Nostalgic bitmap UI icons, crisp pixel badges at any DPI | [vectors/retro-os-pixel-icon-16px/index.md](vectors/retro-os-pixel-icon-16px/index.md) |
| **Liquid Blob Organic Container** | Polar Fourier silhouette with closed Catmull-Rom Bézier splines | Fluid media masks, portrait frames, ambient organic shapes | [vectors/liquid-blob-organic-container/index.md](vectors/liquid-blob-organic-container/index.md) |
| **Dotted Leader & Calligraphic Arrow** | Arc-length-spaced dotted curve with tangent-aligned barbed tip | UI callout annotations, diagram pointers, feature labels | [vectors/dotted-leader-and-calligraphic-arrow/index.md](vectors/dotted-leader-and-calligraphic-arrow/index.md) |
| **Classic Column and Arch Silhouette** | Semicircular arch, capital molding, and fluted entasis column | Institutional headers, architectural framing, editorial plates | [vectors/classic-column-and-arch-silhouette/index.md](vectors/classic-column-and-arch-silhouette/index.md) |
| **Glossy Water Droplet Orb** | Clipped refractive base, specular highlight crescent, caustic rim | Tactile UI orbs, luminous badges, glass/water droplet motifs | [vectors/glossy-aero-water-droplet-orb/index.md](vectors/glossy-aero-water-droplet-orb/index.md) |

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
