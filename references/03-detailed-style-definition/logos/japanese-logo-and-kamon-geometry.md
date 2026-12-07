# Japanese Logo Craft & Kamon Geometry (One-Shot Production Guide)

> **Usage Note**: Japanese typographic & Kamon craft rules are one-shot production guides, not `@references/<phase>/<category>/<technique>` state directives.

## 1. Kanji, Kana & Latin Optical Balancing
- **Blackness Uniformity (`黒みの均一化`)**: Dense Kanji strokes appear heavier than Kana or Latin characters at identical stroke width. Thin dense Kanji strokes by $8\%$–$15\%$ and open tight interior counters (`フトコロ`) to equalize visual weight.
- **Optical Kerning**: Adjust inter-character spacing (`アキ`) by perceived negative-space area $A_{\text{gap}}$ rather than uniform bounding-box advance.

## 2. Kamon (家紋) & Modern Japanese Essence Reduction
- **Kamon Geometric Grid**: Construct emblems inside a circular or square frame using intersecting arcs and radial symmetry.
- **Essence Reduction**: Strip ornament down to a single memorable structural gesture (e.g., opening corners of a character to symbolize openness, or framing negative space as active `白` / *Ma*).

$$w_{\text{kanji\_dense}} \approx 0.88\,w_{\text{kana}}, \quad A_{\text{gap}}(c_i, c_{i+1}) \approx \text{const}$$

```text
function balance_japanese_logotype(glyphs, base_stroke):
  for g in glyphs:
    if g.stroke_density > threshold:
      g.stroke = base_stroke * 0.88   // Equalize blackness
  return equalize_optical_kerning_areas(glyphs)
```

## Grounded References & Standards
- **Kashiwa Sato (佐藤可士和)**, *Iconic essence condensation & structural character modification*.
- **Kenya Hara (原研哉)**, *Designing Design* (*Ma* / active emptiness & Japanese cultural context).
- **Traditional Japanese Kamon (家紋)**, radial and circular geometric abstraction.
