# Design System Part: Foundations & Tokens

`@references/05-export/design-system-parts/foundations-and-tokens(include_json_script=true, token_tiers=3)`

## Intent & Definition
- Documents and visualizes foundational tokens across 3 tiers (**Primitive** raw values, **Semantic** role aliases, **Component** overrides) in `foundations.html`.
- Embeds a machine-readable `<script type="application/json" data-ds-tokens>` block alongside visual swatches and scales.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `include_json_script` | boolean | `true`, `false` | `true` | Embed `<script type="application/json" data-ds-tokens>` |
| `token_tiers` | integer | $2$–$3$ | `3` | Primitive, Semantic, and Component token layers |

## Formula & Procedural Algorithm
Every semantic foreground/background pair $(T_{\text{fg}}, T_{\text{bg}})$ satisfies the APCA luminance contrast floor:
$$|L^c(T_{\text{fg}}, T_{\text{bg}})| \ge 75\text{ (body)}, \quad |L^c| \ge 45\text{ (UI)}$$

```text
function render_ds_foundations(tokens):
  emit_landmark("section", data_ds_section = "foundations", aria_label = "Foundations and Tokens")
  emit_json_token_script(tokens, attr = "data-ds-tokens")
  emit_token_tier_tables(tokens.primitive, tokens.semantic, tokens.component)
```

## Grounded References & Standards
- **W3C**, *Design Tokens Format Module*.
- **Björn Ottosson (2020)**, *Oklab / OKLCH* & **Andrew Somers / Myndex**, *APCA*.
