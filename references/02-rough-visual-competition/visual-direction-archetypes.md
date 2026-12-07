# Visual Direction Archetypes (Master Index & Selection Guide)

Select **3–5 orthogonal directions** across **distinct aesthetic families** in a single round using the **Progressive Randomness Ramp** (Proposal 1 = 100% LLM-curated $\rightarrow$ Proposals 2–5 progressively drawn via host-runtime lottery, never repeating `shownStyles`), then **read the dedicated Tier-2 deep-dive file** under `styles/*/index.md` for each chosen direction before generating previews.

---

## 8D Parametric Style Vector & Progressive Randomness Selection
$$\vec{V} = (\text{Whitespace},\ \text{Radius},\ \text{Border},\ \text{ShadowBlur},\ \text{Chroma},\ \text{TypeRatio},\ \text{MediaWeight},\ \text{MotionIntensity})$$

```text
function select_ph2_progressive(families_8, shown_styles, n_proposals = 4):
  // Proposal 1: 100% LLM-curated to Phase 1 brief
  F1 = agent_select_best_family(phase1_brief)
  S1 = agent_select_best_fit(F1.styles - shown_styles)
  chosen = [S1]

  // Proposals 2..n_proposals: progressively increase mechanical lottery across remaining families
  remaining_families = families_8 - {F1}
  for k in 2..n_proposals:
    F_k = host_runtime_lottery(remaining_families, count = 1)
    remaining_families = remaining_families - {F_k}
    S_k = host_runtime_lottery(F_k.styles - shown_styles, count = 1) if k >= 3 else agent_select_best_fit(F_k.styles - shown_styles)
    chosen.append(S_k)
  return chosen
```

---

## Master Selection Index

| Family | Archetype | When to Choose | $\vec{V}$ Summary (`WS / Rad / Chroma / Media / Motion`) | Deep-Dive Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Minimal & Editorial** | **Minimalism** | High-trust B2B, luxury utility, zero-noise clarity | `0.55 / 4px / 0.04 / 0.25 / 0.15` | [styles/minimalism](styles/minimalism/index.md) |
| **Minimal & Editorial** | **Editorial / Magazine** | Long-form storytelling, luxury commerce, Web+Print brands | `0.45 / 2px / 0.08 / 0.45 / 0.20` | [styles/editorial-magazine](styles/editorial-magazine/index.md) |
| **Minimal & Editorial** | **Japanese Editorial Grid** | Calm functional restraint, structured Japanese editorial grids | `0.52 / 2px / 0.05 / 0.35 / 0.15` | [styles/japanese-editorial-grid](styles/japanese-editorial-grid/index.md) |
| **Minimal & Editorial** | **Wabi-Sabi Organic Minimal** | Asymmetric natural balance, muted mineral tones, calm negative space | `0.56 / 4px / 0.05 / 0.45 / 0.15` | [styles/wabi-sabi-organic-minimal](styles/wabi-sabi-organic-minimal/index.md) |
| **Minimal & Editorial** | **Monochrome High Contrast** | Editorial manifestos, architecture, stark black-and-white | `0.48 / 0px / 0.00 / 0.35 / 0.15` | [styles/monochrome-high-contrast](styles/monochrome-high-contrast/index.md) |
| **Minimal & Editorial** | **Luxury Fashion Lookbook** | High-whitespace serif + full-bleed editorial photography | `0.55 / 0px / 0.04 / 0.80 / 0.20` | [styles/luxury-fashion-lookbook](styles/luxury-fashion-lookbook/index.md) |
| **Structural & Grid** | **Swiss (International)** | Architecture, dev specs, objective mathematical precision | `0.45 / 0px / 0.22 / 0.20 / 0.10` | [styles/swiss-international](styles/swiss-international/index.md) |
| **Structural & Grid** | **Bento Modular** | Feature-dense SaaS showcases, modular product overviews | `0.25 / 20px / 0.12 / 0.45 / 0.35` | [styles/bento-modular](styles/bento-modular/index.md) |
| **Structural & Grid** | **Corporate / Enterprise** | B2B portals, fintech, high-density admin reliability | `0.35 / 8px / 0.12 / 0.25 / 0.20` | [styles/corporate-enterprise](styles/corporate-enterprise/index.md) |
| **Structural & Grid** | **Archival Index** | Cultural institutions, design studios, research catalogs | `0.42 / 0px / 0.05 / 0.40 / 0.15` | [styles/archival-index](styles/archival-index/index.md) |
| **Structural & Grid** | **Newspaper Broadsheet Grid** | Multi-column rules, drop caps, classic masthead hierarchy | `0.24 / 0px / 0.06 / 0.40 / 0.10` | [styles/newspaper-broadsheet-grid](styles/newspaper-broadsheet-grid/index.md) |
| **Structural & Grid** | **Academic Scientific Monograph** | Margin-annotated monograph, dense typographic precision | `0.44 / 0px / 0.06 / 0.25 / 0.05` | [styles/academic-scientific-monograph](styles/academic-scientific-monograph/index.md) |
| **Tactile & Craft** | **Neumorphism / Soft UI** | Tactile hardware-like controls, extruded relief surfaces | `0.36 / 18px / 0.06 / 0.20 / 0.25` | [styles/neumorphism-soft-ui](styles/neumorphism-soft-ui/index.md) |
| **Tactile & Craft** | **Organic / Claymorphic** | Wellness, education, friendly consumer AI onboarding | `0.38 / 24px / 0.12 / 0.40 / 0.45` | [styles/organic-claymorphic](styles/organic-claymorphic/index.md) |
| **Tactile & Craft** | **Tactile Material Realism** | Physical paper, linen, ink, and craft-forward surfaces | `0.34 / 4px / 0.10 / 0.50 / 0.20` | [styles/tactile-material-realism](styles/tactile-material-realism/index.md) |
| **Tactile & Craft** | **Industrial Hardware Tactile** | Tactile rotary/switch metaphors, precision grids, utility palette | `0.30 / 6px / 0.20 / 0.25 / 0.35` | [styles/industrial-hardware-tactile](styles/industrial-hardware-tactile/index.md) |
| **Tactile & Craft** | **Warm Craft Artisan Shop** | Linen/paper textures, serif warmth, tactile product framing | `0.40 / 4px / 0.10 / 0.65 / 0.15` | [styles/warm-craft-artisan-shop](styles/warm-craft-artisan-shop/index.md) |
| **Tactile & Craft** | **Hand-Drawn / Collage** | Indie creators, zines, tactile anti-corporate craft | `0.25 / 2px / 0.18 / 0.65 / 0.35` | [styles/hand-drawn-collage](styles/hand-drawn-collage/index.md) |
| **Atmospheric & Light** | **Glassmorphism** | Layered overlays over vivid gradients, futuristic UI | `0.38 / 16px / 0.16 / 0.35 / 0.35` | [styles/glassmorphism](styles/glassmorphism/index.md) |
| **Atmospheric & Light** | **Liquid Glass Refraction** | Specular translucent panes, spatial depth layering | `0.40 / 22px / 0.14 / 0.30 / 0.45` | [styles/liquid-glass-refraction](styles/liquid-glass-refraction/index.md) |
| **Atmospheric & Light** | **Aurora / Mesh Gradient** | AI/creative SaaS needing calm futuristic depth without 3D | `0.40 / 14px / 0.19 / 0.15 / 0.55` | [styles/aurora-mesh-gradient](styles/aurora-mesh-gradient/index.md) |
| **Atmospheric & Light** | **Spatial Floating Panes** | Floating translucent depth panes, specular edges, optical layering | `0.42 / 24px / 0.12 / 0.35 / 0.45` | [styles/spatial-floating-panes](styles/spatial-floating-panes/index.md) |
| **Atmospheric & Light** | **Dark Luxury Obsidian** | Deep obsidian surfaces, hairline metallic accents, restrained glow | `0.48 / 4px / 0.08 / 0.40 / 0.25` | [styles/dark-luxury-obsidian](styles/dark-luxury-obsidian/index.md) |
| **Atmospheric & Light** | **Solarpunk Biophilic Tech** | Botanical greens, sunlit warmth, clean sustainable tech | `0.42 / 16px / 0.16 / 0.45 / 0.35` | [styles/solarpunk-biophilic-tech](styles/solarpunk-biophilic-tech/index.md) |
| **Graphic & Print** | **Duotone Graphic** | Unifying mixed imagery into a bold 2-pole graphic identity | `0.35 / 4px / 0.22 / 0.55 / 0.25` | [styles/duotone-graphic](styles/duotone-graphic/index.md) |
| **Graphic & Print** | **Bauhaus Primary Geometry** | Primary colors, geometric blocks, diagonal constructivist rhythm | `0.34 / 0px / 0.28 / 0.25 / 0.30` | [styles/bauhaus-primary-geometry](styles/bauhaus-primary-geometry/index.md) |
| **Graphic & Print** | **Art Deco Gilded Symmetry** | Symmetrical linework, metallic gold accents, stepped geometry | `0.40 / 0px / 0.18 / 0.30 / 0.20` | [styles/art-deco-gilded-symmetry](styles/art-deco-gilded-symmetry/index.md) |
| **Graphic & Print** | **Mid-Century Modern Atomic** | Warm vintage palette, organic boomerang and starburst geometry | `0.36 / 12px / 0.20 / 0.40 / 0.30` | [styles/mid-century-modern-atomic](styles/mid-century-modern-atomic/index.md) |
| **Graphic & Print** | **Stencil Overprint Indie Zine** | Halftone overprint, spot inks, tactile paper grain | `0.26 / 2px / 0.24 / 0.55 / 0.25` | [styles/stencil-overprint-indie-zine](styles/stencil-overprint-indie-zine/index.md) |
| **Graphic & Print** | **Pop-Art Comic Halftone** | Bold ink outlines, halftone dots, high-energy graphic panels | `0.20 / 0px / 0.28 / 0.60 / 0.45` | [styles/pop-art-comic-halftone](styles/pop-art-comic-halftone/index.md) |
| **Technical & Data** | **Cyberpunk / Terminal** | Security, CLIs, AI infra, dark-mode-first power tools | `0.30 / 4px / 0.24 / 0.30 / 0.55` | [styles/cyberpunk-terminal](styles/cyberpunk-terminal/index.md) |
| **Technical & Data** | **Blueprint CAD Schematic** | Technical drafting lines, cyan/indigo grid, callout annotations | `0.38 / 0px / 0.14 / 0.30 / 0.20` | [styles/blueprint-cad-schematic](styles/blueprint-cad-schematic/index.md) |
| **Technical & Data** | **Developer CLI Docs Minimal** | Precision dark/light technical documentation and developer tools | `0.42 / 6px / 0.10 / 0.20 / 0.20` | [styles/developer-cli-docs-minimal](styles/developer-cli-docs-minimal/index.md) |
| **Technical & Data** | **Futuristic HUD Telemetry** | Data-dense cockpit overlays, fine reticles, live telemetry aesthetics | `0.26 / 2px / 0.22 / 0.30 / 0.60` | [styles/futuristic-hud-telemetry](styles/futuristic-hud-telemetry/index.md) |
| **Technical & Data** | **Retro / Y2K / Pixel** | Games, nostalgia campaigns, creative retro-computing tools | `0.25 / 2px / 0.20 / 0.45 / 0.40` | [styles/retro-y2k-pixel](styles/retro-y2k-pixel/index.md) |
| **Technical & Data** | **Vaporwave Synth Horizon** | Chrome gradients, perspective grids, retro-futuristic neon | `0.28 / 4px / 0.26 / 0.45 / 0.60` | [styles/vaporwave-synth-horizon](styles/vaporwave-synth-horizon/index.md) |
| **Expressive & Culture** | **Neo-Brutalism** | Disruptive indie tools, bold expressive counter-culture | `0.28 / 2px / 0.25 / 0.30 / 0.40` | [styles/neo-brutalism](styles/neo-brutalism/index.md) |
| **Expressive & Culture** | **Maximalism** | Music, youth culture, dense expressive personality | `0.15 / 8px / 0.24 / 0.70 / 0.60` | [styles/maximalism-mixed-media](styles/maximalism-mixed-media/index.md) |
| **Expressive & Culture** | **Anti-Design / Experimental** | Avant-garde portfolios, music festivals, convention-breaking | `0.18 / 0px / 0.26 / 0.60 / 0.70` | [styles/anti-design-experimental](styles/anti-design-experimental/index.md) |
| **Expressive & Culture** | **Wa-Modern / Tategaki** | Japanese cultural brands, hospitality, vertical editorial | `0.46 / 2px / 0.08 / 0.45 / 0.20` | [styles/wa-modern-tategaki](styles/wa-modern-tategaki/index.md) |
| **Expressive & Culture** | **Playful Gamified Pop** | Chunky rounded controls, vivid saturated accents, bouncy springs | `0.28 / 20px / 0.26 / 0.40 / 0.65` | [styles/playful-gamified-pop](styles/playful-gamified-pop/index.md) |
| **Expressive & Culture** | **Illustration-Led** | Conceptual explainers, onboarding, story-driven SaaS | `0.40 / 12px / 0.16 / 0.55 / 0.40` | [styles/illustration-led](styles/illustration-led/index.md) |
| **Motion, Media & Spatial** | **Kinetic / Motion-Led** | Interactive tutorials, agencies, physics-driven showcases | `0.35 / 8px / 0.18 / 0.25 / 0.90` | [styles/kinetic-motion](styles/kinetic-motion/index.md) |
| **Motion, Media & Spatial** | **Kinetic Poster Typography** | Oversized kinetic display poster web compositions | `0.30 / 0px / 0.18 / 0.20 / 0.85` | [styles/kinetic-poster-typography](styles/kinetic-poster-typography/index.md) |
| **Motion, Media & Spatial** | **Scrollytelling / Cinematic** | Long-form interactive narratives, flagship product stories | `0.38 / 6px / 0.14 / 0.70 / 0.80` | [styles/scrollytelling-cinematic](styles/scrollytelling-cinematic/index.md) |
| **Motion, Media & Spatial** | **3D / WebGL Spatial** | Flagship launches, interactive volumetric centerpieces | `0.35 / 12px / 0.16 / 0.65 / 0.75` | [styles/3d-webgl-spatial](styles/3d-webgl-spatial/index.md) |
| **Motion, Media & Spatial** | **Interactive Canvas Generative** | Procedural shader/canvas background as living hero artwork | `0.38 / 8px / 0.18 / 0.20 / 0.85` | [styles/interactive-canvas-generative](styles/interactive-canvas-generative/index.md) |
| **Motion, Media & Spatial** | **Photography-Led** | Hospitality, hardware, fashion, human-centric authenticity | `0.35 / 2px / 0.10 / 0.75 / 0.25` | [styles/photography-led](styles/photography-led/index.md) |

---

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Samantha Warren (2012)**, *Style Tiles* (divergent visual direction alignment).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* & **Andrew Somers / Myndex**, *APCA* ($L^c$).
