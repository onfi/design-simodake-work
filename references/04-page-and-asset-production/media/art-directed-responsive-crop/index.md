# Media: Art-Directed Responsive Crop

`@references/04-page-and-asset-production/media/art-directed-responsive-crop(desktop_ratio=1.778, tablet_ratio=1.333, mobile_ratio=0.8, format_order="avif,webp,jpg")`

## Intent & Definition
Serves distinct, compositionally intentional crops per viewport breakpoint—such as a wide $16:9$ landscape vista on desktop, $4:3$ on tablet, and a tight $4:5$ portrait crop on mobile—rather than mechanically shrinking a single wide image into an unreadable strip.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `desktop_ratio` | float ($w/h$) | $1.2$–$2.4$ | `1.778` | Aspect ratio for wide viewports ($\ge 1024\,\text{px}$) |
| `tablet_ratio` | float ($w/h$) | $0.9$–$1.6$ | `1.333` | Aspect ratio for medium viewports ($640$–$1023\,\text{px}$) |
| `mobile_ratio` | float ($w/h$) | $0.6$–$1.2$ | `0.8` | Aspect ratio for narrow viewports ($< 640\,\text{px}$) |
| `format_order` | comma list | `avif`, `webp`, `jpg`, `png` | `"avif,webp,jpg"` | Progressive MIME negotiation priority |

## Formula & Procedural Algorithm
Target pixel width $W_{\text{target}}$ for a slot of CSS width $W_{\text{css}}$ at device pixel ratio $\text{DPR}$:
$$W_{\text{target}} = \lceil W_{\text{css}} \cdot \min(\text{DPR},\, 2.0) \rceil$$
Each breakpoint $(b)$ pairs a media condition with its own art-directed crop ratio $r_b$ and `srcset` width descriptors.

```text
function select_art_directed_source(viewport_w, dpr, sources_by_breakpoint):
  bp = "desktop" if viewport_w >= 1024 else ("tablet" if viewport_w >= 640 else "mobile")
  target_px = ceil(viewport_w * min(dpr, 2.0))
  return pick_closest_width(sources_by_breakpoint[bp], target_px)
```

## Grounded References & Standards
- **W3C HTML Living Standard** (`<picture>`, `<source media="...">`, `srcset`, and `sizes`).
- **AOM AVIF / WebP** (next-gen lossless/lossy web image codecs).
