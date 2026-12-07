# Typography System: Editorial Serif Contrast

`@references/03-detailed-style-definition/typography/editorial-serif-contrast(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Scale Ratio**: $H_1 / H_{\text{body}} \ge 2.3\times$ for unmistakable editorial cadence.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function style_editorial_serif(n, f0 = 16, r = 1.414):
  is_display = (n >= 2)
  return {
    family: "Serif_Display" if is_display else "Humanist_Sans",
    size_px: round(f0 * (r ** n), 2),
    leading: 1.12 if is_display else 1.65,
    ligatures: is_display
  }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (Ch. 2–3, serif proportion & leading).
- **Jan Tschichold**, *The Form of the Book* (editorial margin & spread proportion).
