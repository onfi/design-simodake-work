# Media Deep-Dive: LLM Image Generation Specs (`image-generator`)

`@references/04-page-and-asset-production/media/llm-image-generation-specs(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition
When bespoke hero visuals, spot illustrations, or textures are needed without external stock, author a structured brief for `image-generator`:

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function compose_ai_image_brief(subject, style, palette, polarity, copy_zone, ratio):
  return f"{subject}, {style}, palette {palette}, {polarity} lighting, clean {copy_zone} for text, aspect {ratio}"
```

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ text-over-generated-image).
- **Core Web Vitals**, *Core Web Vitals* (`aspect_ratio` reservation, `AVIF`/`WebP` delivery).
