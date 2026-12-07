# Typography: CJK-Latin Mixed Optical Balance

`@references/03-detailed-style-definition/typography/cjk-latin-mixed-optical-balance(latin_scale=0.92, baseline_shift_em=-0.04, spacing_em=0.25)`

## Intent & Definition
Harmonizes full-width CJK ideographs with proportional Latin glyphs in bilingual interfaces and technical documentation. Compensates for the larger optical bounding box of CJK characters by scaling Latin inline runs, shifting baselines, and inserting *aki* (quarter-em) spacing at script boundaries.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `latin_scale` | multiplier | $0.85 - 1.00$ | `0.92` | Optical size-matching factor for inline Latin runs |
| `baseline_shift_em` | em | $-0.08 - 0.04$ | `-0.04` | Vertical alignment offset for Latin relative to CJK center |
| `spacing_em` | em (*aki*) | $0.125 - 0.333$ | `0.25` | Automatic boundary gap between CJK and Latin/numeral runs |

## Formula & Procedural Algorithm
Let $E_{\text{CJK}}$ be the CJK em-size and $s_{\text{lat}}$ be the Latin optical scale factor:

$$E_{\text{lat}} = E_{\text{CJK}} \cdot s_{\text{lat}}, \qquad \Delta y_{\text{lat}} = \text{shift} \cdot E_{\text{CJK}}$$

```text
function balance_cjk_latin(runs, em_cjk = 16, s_lat = 0.92, shift = -0.04, aki = 0.25):
  out = []
  for i, run in enumerate(runs):
    if i > 0 and script_differs(runs[i - 1], run):
      out.append({ type: "aki_space", width_em: aki })
    if run.script == "Latin":
      out.append({ text: run.text, size_px: round(em_cjk * s_lat, 2), baseline_em: shift })
    else:
      out.append({ text: run.text, size_px: em_cjk, baseline_em: 0.0 })
  return out
```

## Grounded References & Standards
- **W3C**, *JLREQ: Requirements for Japanese Text Layout* (Section 3.2: Mixed Text Composition).
- **W3C**, *CSS Text Module Level 4* (`text-autospace`).
