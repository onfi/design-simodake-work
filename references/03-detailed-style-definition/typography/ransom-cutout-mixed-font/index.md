# Typography: Ransom Cutout Mixed-Font

`@references/03-detailed-style-definition/typography/ransom-cutout-mixed-font(font_pool_size=6, jitter_deg=8.5, padding_ratio=0.18)`

## Intent & Definition
Collage-inspired typographic treatment where individual glyphs or short words are assembled from heterogeneous typeface classes, weights, and background scraps. Enforces adjacent visual contrast—varying font family, polarity, tilt, and cutout padding—to evoke DIY print zines, punk ephemera, and tactile cut-and-paste assembly.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `font_pool_size` | count | $3 - 10$ | `6` | Number of distinct typeface classes in the rotation pool |
| `jitter_deg` | degrees | $2.0 - 16.0$ | `8.5` | Maximum angular tilt applied per glyph cutout |
| `padding_ratio` | ratio to font size | $0.08 - 0.35$ | `0.18` | Paper-scrap margin around each glyph bounding box |

## Formula & Procedural Algorithm
For glyph index $i$ with base size $f_0$, enforce non-repeating class selection $c_i \neq c_{i-1}$ over pool size $K$, scale jitter $\sigma_i \in [0.88, 1.18]$, and rotation $\alpha_i \in [-\alpha_{\max}, \alpha_{\max}]$:

$$c_i = \big(c_{i-1} + 1 + (h_i \bmod (K - 1))\big) \bmod K, \qquad p_i = f_0 \cdot \sigma_i \cdot \rho_{\text{pad}}$$

```text
function compose_ransom_cutout(text, f0 = 32, font_pool_size = 6, jitter_deg = 8.5, padding_ratio = 0.18):
  cutouts = []
  prev_class = -1
  for i, ch in enumerate(text):
    if ch == " ":
      cutouts.append({ char: " ", advance_px: round(f0 * 0.45, 1) })
      continue
    h = deterministic_hash_int(i, ch)
    cls = (prev_class + 1 + (h % (font_pool_size - 1))) % font_pool_size
    prev_class = cls
    scale = 0.88 + ((h % 31) / 30.0) * 0.30
    angle = (((h >> 5) % 21) / 10.0 - 1.0) * jitter_deg
    pad = round(f0 * scale * padding_ratio, 1)
    cutouts.append({ char: ch, font_class_idx: cls, size_px: round(f0 * scale, 1), rotation_deg: round(angle, 1), padding_px: pad, invert_polarity: (h % 3 == 0) })
  return cutouts
```

## Grounded References & Standards
- **Collage & Print Ephemera Typographic Conventions** (heterogeneous face mixing, polarity inversion, and tactile bounding scraps).
- **W3C**, *WCAG 2.2* / *APCA* (foreground/background contrast per cutout scrap).
