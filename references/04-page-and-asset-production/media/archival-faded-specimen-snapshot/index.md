# Media: Archival Faded Specimen Snapshot

`@references/04-page-and-asset-production/media/archival-faded-specimen-snapshot(fade_lift=0.12, warm_shift=0.14, saturation=0.58, edge_wear=0.18)`

## Intent & Definition
Emulates aged photographic prints and cataloged field specimens through compressed dynamic range, lifted faded blacks, warm paper-base yellowing, desaturated dyes, and subtle perimeter wear. Suited to historical timelines, archival catalogs, and documentary collections.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fade_lift` | normalized float | $0.05$–$0.25$ | `0.12` | Minimum shadow floor simulating faded silver/dye density |
| `warm_shift` | normalized float | $0.0$–$0.30$ | `0.14` | Amber/yellow paper-base oxidation shift |
| `saturation` | float | $0.20$–$0.90$ | `0.58` | Chromatic retention factor after dye fading |
| `edge_wear` | normalized float | $0.0$–$0.40$ | `0.18` | Perimeter abrasion and highlight yellowing intensity |

## Formula & Procedural Algorithm
Dynamic range is compressed into $[L_{\text{fade}}, 1 - 0.05]$ via $C' = L_{\text{fade}} + (0.95 - L_{\text{fade}}) C$, desaturated toward luminance $Y(C')$:
$$C_{\text{desat}} = Y + s\,(C' - Y)$$
Oxidation tinting shifts channels $(R, G, B) \mapsto (R + w, G + 0.5 w, B - 0.8 w)$ where $w = \text{warm\_shift}$, plus radial perimeter wear near frame borders.

```text
function archival_specimen_grade(img, fade_lift, warm_shift, sat, edge_wear):
  out = empty_rgb(img.width, img.height)
  for (x, y) in img:
    c = fade_lift + (0.95 - fade_lift) * img[x][y]
    Y = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b
    d = Y + sat * (c - Y)
    aged = (d.r + warm_shift, d.g + 0.5 * warm_shift, d.b - 0.8 * warm_shift)
    border_d = max(abs(x / img.width - 0.5), abs(y / img.height - 0.5)) * 2.0
    wear = edge_wear * smoothstep(0.82, 1.0, border_d)
    out[x][y] = clamp_rgb(aged + wear * (0.92, 0.87, 0.76))
  return out
```

## Grounded References & Standards
- **ISO 18901 / ISO 18916** (archival silver-gelatin and chromogenic print stability characteristics).
- **CIE 1931 / ITU-R BT.709** (luminance-preserving desaturation).
