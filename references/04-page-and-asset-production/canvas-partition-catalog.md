# Canvas Partition Catalog (48 Planar Cake-Cutting Patterns)

Catalog of **48 distinct boundary-to-boundary planar subdivision patterns** (8 cut families × 6 patterns) giving concrete cut ratios for each `cut_family` of `@references/00-aesthetics/canvas-partition-hierarchy` (`ortho`, `diag`, `wedge`, `polar`, `strip`, `curve`, `tess`, `nest`, in section order) on $\Omega = [0, 1]^2$. Every pattern slices $\Omega$ into one dominant face $F_{\text{main}}$ ($\mu \in [0.45, 0.72]$) and $k \in [2, 5]$ supporting faces $F_{1..k}$, with orthogonal cuts (`P01`–`P06`) as the default baseline.

---

## 1. Orthogonal Guillotine Cuts (`P01`–`P06` — Default Family)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P01` | **Golden Vertical Split** | $u=0.62$, plus $v=0.33, 0.67$ inside $u>0.62$ | $F_{\text{main}}+3$ | Horizontal cut $v=0.58$ + 3 bottom columns | Editorial, SaaS, Bento |
| `P02` | **Left-Rail Guillotine** | $u=0.32$, plus $v=0.50$ inside $u<0.32$ | $F_{\text{main}}+2$ | Top banner $v=0.28$ + $F_{\text{main}}$ below | Docs, dashboards, catalogs |
| `P03` | **Upper-Dominant T-Cut** | $v=0.64$, plus $u=0.33, 0.67$ inside $v>0.64$ | $F_{\text{main}}+3$ | $v=0.55$ + stacked bottom strips | Hero-first LPs, showcases |
| `P04` | **Crosshair Quad Cut** | $u=0.65$ and $v=0.62$ across $\Omega$ | $F_{\text{main}}+3$ | $v=0.58$ + $u=0.50$ bottom split | Swiss modular, grids |
| `P05` | **Stepped L-Corner Cut** | $u=0.70$, $v=0.68$ + inner $v=0.34$ on right | $F_{\text{main}}+4$ | $v=0.52$ + 2×2 lower quad | Asymmetric Bento, portfolios |
| `P06` | **3-Track Swiss Spine** | $u=0.58$, $u=0.79$, $v=0.50$ on rightmost | $F_{\text{main}}+3$ | $v=0.52$ + 3 horizontal tiers | Typography, archival |

## 2. Oblique & Diagonal Chords (`P07`–`P12`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P07` | **Single Steep Slash** | $(0.68,0)\to(0.32,1)$ + horizontal seam $v=0.72$ on left | $F_{\text{main}}+2$ | $(0,0.42)\to(1,0.22)$ upper slant | Avant-garde, modernists |
| `P08` | **Intersecting X-Slice** | $(0.68,0)\to(0.34,1)$ and $(0,0.24)\to(1,0.72)$ | $F_{\text{main}}+3$ | $(0,0.28)\to(1,0.68)$ and $(0.78,0)\to(0.22,1)$ | Constructivist, posters |
| `P09` | **Twin Parallel 45° Bands** | $(0.45,0)\to(0,0.45)$ and $(1,0.25)\to(0.25,1)$ | $F_{\text{main}}+2$ | $(0,0.22)\to(1,0.42)$ and $(0,0.72)\to(1,0.88)$ | Kinetic, brutalist, sports |
| `P10` | **Counter-Diagonal Z-Cut** | $(0.28,0)\to(0.72,1)$ + $(0,0.66)\to(0.52,0.52)$ on left | $F_{\text{main}}+3$ | $(0,0.30)\to(1,0.16)$ + $(0,0.78)\to(1,0.90)$ | Editorial drama, music |
| `P11` | **Corner Chamfered Split** | $(0.75,0)\to(1,0.35)$ and $(0,0.65)\to(0.35,1)$ | $F_{\text{main}}+2$ | Same corner chamfers scaled to $\alpha$ | Cyber, HUD, industrial |
| `P12` | **Asymmetric Diamond Slice** | 4 chords connecting edge mid-offsets $(0.4,0)-(1,0.45)-(0.55,1)-(0,0.5)$ | $F_{\text{main}}+4$ | Vertical diamond core + 4 corners | Galleries, lookbooks |

## 3. Wedge & Triangular Rays (`P13`–`P18`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P13` | **Left-Edge Fan (3 Rays)** | 3 rays from $(0, 0.50)$ exiting $(1, 0.15)$, $(1, 0.65)$, $(0.55, 1)$ | $F_{\text{main}}+3$ | 3 rays from $(0.50, 0)$ downward | Vorticist, futurist |
| `P14` | **Corner Apex Burst** | 3 rays from $(0, 0)$ exiting $(1, 0.35)$, $(1, 0.85)$, $(0.40, 1)$ | $F_{\text{main}}+3$ | 3 rays from $(0, 0)$ across $v$ | Dynamic posters, campaigns |
| `P15` | **Chevron V-Cut** | $(0, 0.32)\to(0.50, 0.68)\to(1, 0.32)$ + vertical $u=0.50$ below | $F_{\text{main}}+2$ | Inverted V-cut at $v=0.45$ | Tech launches, cinema |
| `P16` | **Zigzag Sawtooth** | 3-segment polyline $(0,0.60)\to(0.35,0.48)\to(0.68,0.64)\to(1,0.50)$ | $F_{\text{main}}+2$ | 2-segment zigzag across $v=0.55$ | Zines, punk, street |
| `P17` | **Pinched Hourglass** | $(0.20,0)\to(0.80,1)$ and $(0.80,0)\to(0.20,1)$ + $v=0.50$ | $F_{\text{main}}+3$ | Narrow waist at $v=0.45$ | Fashion, theatrical bills |
| `P18` | **Acute Piercing Triangle** | $L_1: (0.62,0)\to(0.38,1)$ + wedge rays from $(0,0.22)$ & $(0,0.58)$ to $L_1$ | $F_{\text{main}}+3$ | Vertical wedge piercing $v=0.48$ | Constructivist, agitation |

## 4. Polar, Radial & Concentric Cuts (`P19`–`P24`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P19` | **Core Circle + 4 Corner Sectors** | Circle $C_1(0.5,0.5, R=0.33)$ + 4 outer rays from $\partial C_1$ to corners | $F_{\text{main}}+4$ | Core $C_1$ + top/bottom + narrow flanks | Cyber, mandala, HUD |
| `P20` | **Off-Center Sunburst** | Circle $C_1(0.34,0.48, R=0.32)$ + 4 rays into right field | $F_{\text{main}}+4$ | $C_1(0.50,0.34)$ + 3 lower rays | Retro atomic, Japanese avant |
| `P21` | **Concentric 3-Ring Target** | Nested circles $R_1=0.36$, $R_2=0.48$ + 2 horizontal/vertical cuts in outer ring | $F_{\text{main}}+3$ | $R_1=0.34$ + top/bottom ring caps | Optical illusion, audio |
| `P22` | **Half-Disc Horizon Cut** | Semicircle centered at $(0.50, 1.0)$ with $R=0.45$ + 2 upper vertical cuts | $F_{\text{main}}+3$ | Semicircle at bottom + 2 top columns | Editorial, landscape, aero |
| `P23` | **Quadrant Quarter-Arc** | Quarter-circle centered at $(0, 0)$ with $R=0.72$ + outer radial ray | $F_{\text{main}}+2$ | Quarter-circle from top-left ($R=0.68$) | Bauhaus, modernist |
| `P24` | **Twin Tangent Discs** | Two tangent circles $C_1(0.38,0.50, R=0.30)$ & $C_2(0.78,0.50, R=0.16)$ | $F_{\text{main}}+3$ | Vertical stacked tangent discs | Minimalism, organic |

## 5. Perimeter Strips, Obi & Framing Bands (`P25`–`P30`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P25` | **Left Vertical Obi Band** | $u=0.22$ + horizontal cuts $v=0.33, 0.67$ inside $u<0.22$ | $F_{\text{main}}+3$ | Bottom horizontal obi $v=0.72$ + 3 cols | Lookbooks, record sleeves |
| `P26` | **Right Index Margin** | $u=0.74$ + 4 horizontal index cuts inside $u>0.74$ | $F_{\text{main}}+4$ | Bottom 2×2 index grid below $v=0.65$ | Marginalia, dossiers |
| `P27` | **Bottom Ticker Ribbon** | $v=0.78$ + 3 vertical cuts inside $v>0.78$ | $F_{\text{main}}+3$ | $v=0.74$ + 2×2 lower strip | Film titles, broadsheets |
| `P28` | **L-Shaped Perimeter Frame** | $u=0.18$ and $v=0.82$ framing top-right $F_{\text{main}}$ | $F_{\text{main}}+3$ | Top strip $v=0.16$ + bottom strip $v=0.82$ | Galleries, archival |
| `P29` | **Center-Gutter Book Spread** | $u=0.50$ + asymmetric marginalia cut $u=0.84$ | $F_{\text{main}}+2$ | Single-page scroll $v=0.62$ | Print monographs, essays |
| `P30` | **4-Side Specimen Mat** | Inset frame $[0.08,0.92]\times[0.10,0.88]$ with 4 mitered corner cuts | $F_{\text{main}}+4$ | $[0.06,0.94]\times[0.08,0.84]$ | Specimen plates, luxury |

## 6. Curved, Wave & Organic Cuts (`P31`–`P36`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P31` | **S-Curve Ribbon Cut** | Cubic Bézier $(0.62,0)\to(0.38,1)$ + horizontal $v=0.70$ on right | $F_{\text{main}}+2$ | Horizontal S-wave at $v=0.56$ | Art Nouveau, psychedelic |
| `P32` | **Single Arch Portal** | Vertical sides $u=0.20, 0.80$ capped by top semicircle arch | $F_{\text{main}}+3$ | Centered arch portal + bottom strip | Editorial, classical |
| `P33` | **Horizon Wave Undulation** | Sine wave $v = 0.62 + 0.06\sin(2\pi u)$ + 2 vertical lower cuts | $F_{\text{main}}+3$ | Sine wave at $v=0.55$ + 2 lower slots | Wabi-sabi, botanical, aero |
| `P34` | **Hyperbolic Corner Sweep** | Quarter-ellipse arc from $(0.78,0)$ to $(0,0.84)$ + 2 corner cuts | $F_{\text{main}}+3$ | Arc from $(0.85,0)$ to $(0,0.62)$ | Aero, soft UI, fluid |
| `P35` | **Ripple Concentric Arcs** | 2 off-center arcs from $(1,1)$ at $R_1=0.55, R_2=0.82$ | $F_{\text{main}}+2$ | Arcs from bottom-right $(1,1)$ | Audio, motion-first |
| `P36` | **Organic Pebble Silhouette** | Superellipse/blob contour ($\mu=0.58$) + outer 3-quadrant cuts | $F_{\text{main}}+3$ | Centered pebble + top/bottom bands | Claymorphism, organic |

## 7. Tessellation, Star & Polygonal Nets (`P37`–`P42`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P37` | **Voronoi 4-Seed Split** | 4 weighted Voronoi seeds with primary seed weight $2.5\times$ | $F_{\text{main}}+3$ | 4 seeds stacked vertically | Generative, glitch, collage |
| `P38` | **Triangulated Isometric Net** | $60^\circ / -60^\circ$ lattice with merged 4-triangle $F_{\text{main}}$ | $F_{\text{main}}+4$ | Vertical isometric diamond + 3 facets | Geometric illusion, 3D |
| `P39` | **Hexagonal Honeycomb Core** | Central hexagon $F_{\text{main}}$ + 4 adjacent outer facet cuts | $F_{\text{main}}+4$ | Central hex + top/bottom facets | Science, telemetry, gaming |
| `P40` | **Octagonal Aperture** | 4 corner bevel cuts isolating central octagon $F_{\text{main}}$ | $F_{\text{main}}+4$ | Corner bevels scaled to $\alpha$ | Industrial, mecha, HUD |
| `P41` | **Pinwheel Spiral Cut** | 4 offset orthogonal rays spiraling around central square $F_{\text{main}}$ | $F_{\text{main}}+4$ | Central rect + 4 pinwheel blades | Dutch design, concrete poetry |
| `P42` | **Delaunay 5-Cell Fold** | 5-vertex Delaunay triangulation with 1 merged dominant pair | $F_{\text{main}}+3$ | Vertical 4-triangle fold | Low-poly, avant-garde |

## 8. Nested, Offset & Layered Cuts (`P43`–`P48`)
| ID | Pattern Name | Boundary-to-Boundary Cuts $\Gamma$ on $\Omega=[0,1]^2$ | Faces | Portrait ($\alpha < 0.85$) Adaptation | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P43` | **Floating Offset Frame** | Outer canvas + offset inner frame $[0.08,0.72]\times[0.12,0.88]$ + right rail | $F_{\text{main}}+3$ | Offset inner frame $[0.06,0.94]\times[0.08,0.66]$ | Suprematist, gallery |
| `P44` | **Cascading Step Terraces** | 3 descending stepped cuts $(u_i, v_i)$ creating overlapping terraces | $F_{\text{main}}+3$ | Vertical stacked terraces | New wave, Basel, editorial |
| `P45` | **Split-Window Desktop** | Outer desktop + 2 offset window cuts (primary $60\%$ + secondary $25\%$) | $F_{\text{main}}+2$ | Primary window top + dock bar bottom | Vaporwave, Y2K, OS retro |
| `P46` | **Perspective Vanishing Stage** | 4 rays from vanishing point $(0.50, 0.42)$ to corners + horizon $v=0.42$ | $F_{\text{main}}+4$ | Vanishing point $(0.50, 0.36)$ + horizon | Surrealist, spatial 3D |
| `P47` | **Torn-Strip Collage** | 3 slightly tilted ($|\theta| \le 6^\circ$) full-width horizontal tear cuts | $F_{\text{main}}+3$ | 3 tilted full-width tear cuts | Dada, punk, zine |
| `P48` | **Checker-Alternating Parity** | $3\times 2$ grid where $2\times 2$ merged block forms $F_{\text{main}}$ + 2 parity cells | $F_{\text{main}}+2$ | $2\times 3$ with $2\times 2$ merged top | Pop-art, optical, risograph |

---

## Selection & Lottery Pseudocode
```text
function draw_partition_pattern(cut_families = ["ortho"], exclude_ids = []):
  // cut_families is supplied by the caller; each family owns six consecutive IDs
  pool = [p for p in P01..P48 if family_of(p) in cut_families and p not in exclude_ids]
  return host_runtime_choice(pool)
```

## Grounded References & Standards
- **Computational Geometry (Planar Arrangements)**: Line, ray, circle, and Voronoi subdivisions on $\Omega = [0,1]^2$.
- **O'Donovan, Agarwala, & Hertzmann (2014)**, *Learning Layouts for Single-Page Graphic Designs* (focal dominance and balance).
- **W3C CSS Grid, SVG `clipPath`, & Media Queries**, aspect-ratio-adaptive layout restructuring across $16:9$, $4:3$, and $9:16$.
