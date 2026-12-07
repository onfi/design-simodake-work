# Color System: Japanese Traditional Wairo

`@references/03-detailed-style-definition/color-systems/japanese-traditional-wairo(chroma_cap=0.11, warmth_bias=0.04)`

## Intent & Definition
Draws from historical Japanese mineral, botanical, and textile dyeing traditions (*wairo*), characterized by muted chroma, subtle warm-neutral paper bases, and restrained natural pigments.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `chroma_cap` | OKLCH $C$ | $0.04\text{–}0.14$ | `0.11` | Maximum pigment chroma to preserve natural restraint |
| `warmth_bias` | OKLCH $C$ | $0.00\text{–}0.06$ | `0.04` | Subtle warm-ivory tint on base surfaces |

## Formula & Procedural Algorithm
Pigment chroma is clamped below $C_{\text{cap}}$ while base surfaces sit at high lightness $L \in [0.95, 0.98]$ with warm hue $h \approx 85^\circ$:
$$C_{\text{pigment}} = \min(C_{\text{raw}}, C_{\text{cap}}), \qquad L_{\text{base}} \in [0.95, 0.98]$$

```text
function build_wairo_palette(h_pigment, C_cap = 0.11):
  washi_base = oklch(0.965, 0.015, 85)
  sumi_ink = oklch(0.18, 0.012, 260)
  ai_indigo = oklch(0.34, min(0.09, C_cap), 255)
  shu_vermilion = oklch(0.54, C_cap, 32)
  return { base: washi_base, ink: sumi_ink, primary: ai_indigo, accent: shu_vermilion }
```

## Grounded References & Standards
- **JIS Z 8102**, *Names of non-luminous object colours* (Japanese Industrial Standards).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* perceptual lightness & chroma control.
- **Traditional *Kasane no Irome***, seasonal layered pigment harmony principles.
