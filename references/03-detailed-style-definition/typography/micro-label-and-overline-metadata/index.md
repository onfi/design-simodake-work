# Typography: Micro-Label & Overline Metadata

`@references/03-detailed-style-definition/typography/micro-label-and-overline-metadata(size_px=11, tracking_em=0.10, uppercase=true)`

## Intent & Definition
Small-scale structural metadata—eyebrows, section overlines, timestamps, badges, and status tags. Compensates for reduced x-height at small sizes by applying wide positive tracking, uppercase transformation, and semi-bold weight to preserve crisp legibility.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `size_px` | pixels | $10 - 13$ | `11` | Compact metadata font size |
| `tracking_em` | em | $0.06 - 0.16$ | `0.10` | Wide positive letter-spacing for small caps/uppercase |
| `uppercase` | boolean | `true` / `false` | `true` | Uniform cap-height silhouette for scanning |

## Formula & Procedural Algorithm
For micro-label size $f_{\mu} \le 13\text{ px}$:

$$\text{tracking}(f_{\mu}) = 0.08 + 0.01 \cdot (13 - f_{\mu})\text{ em}$$

```text
function style_micro_label(size_px = 11, uppercase = true):
  tracking = round(0.08 + 0.01 * max(0, 13 - size_px), 3)
  return {
    size_px: size_px,
    weight: 600,
    tracking_em: tracking,
    leading: 1.25,
    uppercase: uppercase
  }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (letter-spacing small capitals and all-caps).
- **W3C**, *WCAG 2.2* / *APCA* (minimum contrast requirements for small text).
