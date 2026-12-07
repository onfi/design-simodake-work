# Image Sourcing, Licensing, Web Assets & LLM Generation (Index)

Photography/illustration shooting is out of scope for Web Design. Focus on **using user-provided local assets**, **verifying external stock licenses with the user**, **generating bespoke visuals via LLM (`image-generator`)**, and **delivering Favicons, OGP, and Print Prepress specs**. **Read the corresponding Tier-2 deep-dive file** under `media/`.

---

## Master Selection Index

| Focus | Scope | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Local Assets, Favicons, OGP & Prepress** | Focal crop $(f_x, f_y)$, scrim APCA, DPR `AVIF`/`WebP`/`PNG`, Favicons, OGP `1200×630`, PDF/X-4 | Preparing user-provided images, site metadata icons, or print exports | [media/local-assets-and-web-formats/index.md](media/local-assets-and-web-formats/index.md) |
| **External Stock Licensing & User Check** | CC0, CC-BY, NC/ND, Commercial vs. Editorial, Model/Property Releases | Sourcing any external stock image/icon (requires user confirmation) | [media/external-licensing-and-user-check/index.md](media/external-licensing-and-user-check/index.md) |
| **LLM Image Generation Specs** | Structured `image-generator` art-direction brief, palette anchors, negative-space zones | Generating custom hero visuals, spot textures, or concept imagery | [media/llm-image-generation-specs/index.md](media/llm-image-generation-specs/index.md) |
| **Editorial Aspect Ratio Framing** | $4:3$, $3:2$, $16:9$ ratios, focal-point $(f_x, f_y)$ anchoring, bleed mode | Enforcing disciplined photographic proportions across responsive grids | [media/editorial-aspect-ratio-framing/index.md](media/editorial-aspect-ratio-framing/index.md) |
| **Duotone & Tritone Photo Grade** | Luminance mapping to 2–3 ink stops, contrast boost | Unifying disparate photography under a cohesive editorial palette | [media/duotone-and-tritone-photo-grade/index.md](media/duotone-and-tritone-photo-grade/index.md) |
| **Halftone & Dithered Bitmap** | Floyd–Steinberg, Bayer $4\times 4$, circular halftone dot screens | Tactile 1-bit printmaking, zine, or low-bandwidth bitmap treatments | [media/halftone-and-dithered-bitmap-treatment/index.md](media/halftone-and-dithered-bitmap-treatment/index.md) |
| **Ambient Looping Hero Video** | Silent loop, poster fallback, APCA scrim, `prefers-reduced-motion` | Adding atmospheric background motion to hero sections safely | [media/ambient-looping-hero-video/index.md](media/ambient-looping-hero-video/index.md) |
| **Scroll-Scrubbed Video Sequence** | Scroll-bound timeline, `GOP=1` keyframes, exponential smoothing | User-paced product reveals or architectural walkthroughs | [media/scroll-scrubbed-video-sequence/index.md](media/scroll-scrubbed-video-sequence/index.md) |
| **Cutout Subject Transparent Overlap** | Alpha-channeled cutouts, container bleed, safe text inset | Breaking rigid card boundaries with editorial depth | [media/cutout-subject-transparent-overlap/index.md](media/cutout-subject-transparent-overlap/index.md) |
| **Arch & Organic Mask Cropping** | Vector `arch`, `pill`, `squircle`, and organic silhouettes | Softening rectangular grids with classical or organic framing | [media/arch-and-organic-mask-cropping/index.md](media/arch-and-organic-mask-cropping/index.md) |
| **Instant Print & Contact Sheet Frames** | Asymmetric chin margins, rotational scatter, contact-sheet strips | Analog-inspired photographic framing with caption space | [media/instant-print-and-contact-sheet-frames/index.md](media/instant-print-and-contact-sheet-frames/index.md) |
| **Device Mockup Studio Framing** | Neutral desktop/tablet/handset bezels, concentric radii, studio shadows | Grounding UI captures in clean, unbranded hardware enclosures | [media/device-mockup-studio-framing/index.md](media/device-mockup-studio-framing/index.md) |
| **Split-Curtain Before/After Media** | Aligned dual-state overlay, draggable/keyboard `slider` divider | Direct pixel-for-pixel comparison of two visual states | [media/split-curtain-before-after-media/index.md](media/split-curtain-before-after-media/index.md) |
| **Blur-Up LQIP Progressive Reveal** | Micro-thumbnail placeholder, Gaussian blur, $\text{CLS}=0$ aspect lock | Eliminating layout shift and blank boxes during image load | [media/blur-up-lqip-progressive-reveal/index.md](media/blur-up-lqip-progressive-reveal/index.md) |
| **Art-Directed Responsive Crop** | Breakpoint-specific `<picture>` crops ($16:9$, $4:3$, $4:5$), `AVIF`/`WebP` | Serving compositionally intentional crops per viewport | [media/art-directed-responsive-crop/index.md](media/art-directed-responsive-crop/index.md) |
| **Cinematic Vignette & Film Grain** | Radial $\cos^4$ edge falloff, monochrome luminance grain | Drawing focus to frame center and removing digital banding | [media/cinematic-vignette-and-film-grain/index.md](media/cinematic-vignette-and-film-grain/index.md) |

---

## Grounded References & Standards
- **Creative Commons** (`CC0`, `CC-BY`, `NC`, `ND`) & **Unsplash License**.
- **ISO 15930-7** (`PDF/X-4`), **Japan Color 2001 Coated**, **ISO 12647-2** ($\text{TAC} \le 300\%$).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ text-over-scrim).

## Procedural Media Routing
```text
function route_media_source(has_user_asset, needs_bespoke, use_external_stock):
  if has_user_asset:     return "local-assets-and-web-formats.md"
  if use_external_stock: return "external-licensing-and-user-check.md"   // Must ask user
  if needs_bespoke:      return "llm-image-generation-specs.md"
```
