# Typography System: CJK & Multilingual Typesetting

`@references/03-detailed-style-definition/typography/cjk-multilingual-typesetting(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **CJK Measure**: Target $30 - 40\text{ chars}$ (max $45\text{ chars}$); insert $\frac{1}{6}\text{ em} - \frac{1}{4}\text{ em}$ spacing at CJK–Latin boundaries.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function wrap_cjk_line(tokens, max_chars = 38):
  gyoto_kinsoku = {"、", "。", "」", "）", "〕", "っ", "ゃ", "ゅ", "ょ"}
  gyomatsu_kinsoku = {"「", "（", "【"}
  // Break at bunsetsu boundaries while never stranding kinsoku characters
  return apply_kinsoku_rules(tokens, max_chars, gyoto_kinsoku, gyomatsu_kinsoku)
```

## Grounded References & Standards
- **W3C**, *Requirements for Japanese Text Layout (JLREQ)* (*kihon-hanmen*, *gyōtō/gyōmatsu kinsoku*, *burasagari*).
- **JIS X 4051**, *Formatting rules for Japanese documents*.
