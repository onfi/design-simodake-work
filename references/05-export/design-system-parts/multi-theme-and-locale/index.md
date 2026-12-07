# Design System Part: Multi-Theme & Locale

`@references/05-export/design-system-parts/multi-theme-and-locale(themes=light_dark, writing_modes=horizontal_vertical)`

## Intent & Definition
- Optional module documenting light/dark polarity inversion tokens, high-contrast mode overrides, and multilingual CJK/LTR typesetting & writing-mode rules.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `themes` | enum | `light_only`, `dark_only`, `light_dark` | `light_dark` | Supported polarity themes |
| `writing_modes` | enum | `horizontal`, `horizontal_vertical` | `horizontal_vertical` | Supported text flow axes |

## Formula & Procedural Algorithm
Dark-mode chroma attenuation preserves perceptual comfort by scaling light-mode chroma $C_{\text{light}}$:
$$C_{\text{dark}} = 0.85 \cdot C_{\text{light}}, \quad L_{\text{bg, dark}} \in [0.11, 0.15]$$

```text
function render_theme_and_locale(themes, locales):
  emit_section(data_ds_section = "theme-locale", aria_label = "Themes and Localization")
  emit_polarity_comparison(themes)
  emit_cjk_ltr_specimens(locales)
```

## Grounded References & Standards
- **W3C**, *CSS Writing Modes Level 3* & *JLREQ*.
- **Björn Ottosson (2020)**, *Oklab / OKLCH* (perceptual chroma attenuation).
