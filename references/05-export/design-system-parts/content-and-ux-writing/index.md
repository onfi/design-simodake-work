# Design System Part: Content & UX Writing

`@references/05-export/design-system-parts/content-and-ux-writing(include_error_templates=true, fkgl_max=8)`

## Intent & Definition
- Optional module (`content.html`) documenting voice/tone posture, CTA verb-object rules, 3-part error message templates, and empty-state copy patterns derived from Phase 1 and Phase 3.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `include_error_templates` | boolean | `true`, `false` | `true` | Include 3-part error & empty-state templates |
| `fkgl_max` | grade | $6$–$10$ | `8` | Target readability ceiling |

## Formula & Procedural Algorithm
Every UX microcopy rule pairs a tone vector $\vec{T}$ with bounded readability:
$$\text{FKGL} \le 8.0, \quad |L_{\text{CTA}}| \in [2, 4]\text{ words}$$

```text
function render_content_guidelines(tone_vector, microcopy_rules):
  emit_section(data_ds_section = "content", aria_label = "Content and UX Writing")
  emit_tone_sliders(tone_vector)
  emit_microcopy_examples(microcopy_rules)
```

## Grounded References & Standards
- **Kincaid et al. (1975)**, *Flesch–Kincaid Grade Level*.
- **W3C**, *WCAG 2.2 SC 3.3.1 & SC 3.3.3* (Error Identification & Suggestion).
