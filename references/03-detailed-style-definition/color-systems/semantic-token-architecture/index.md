# Color System: Semantic Token Architecture

`@references/03-detailed-style-definition/color-systems/semantic-token-architecture(roles=6, surface_tiers=4)`

## Intent & Definition
Maps raw perceptual tonal ramps into a 6-role semantic token hierarchy (`primary`, `secondary`, `tertiary`, `surface`, `neutral`, `semantic`) with explicit foreground/background (`on-*`) pairing invariants.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `roles` | integer | $4\text{–}8$ | `6` | Number of top-level semantic color roles |
| `surface_tiers` | integer | $3\text{–}6$ | `4` | Number of elevation surface container tiers |

## Formula & Procedural Algorithm
Every foreground token $T_{\text{fg}}$ paired with a container token $T_{\text{bg}}$ must satisfy the minimum perceptual contrast floor:
$$|L^c(T_{\text{fg}}, T_{\text{bg}})| \ge 75 \quad (\text{body}), \qquad |L^c(T_{\text{fg}}, T_{\text{bg}})| \ge 45 \quad (\text{UI / display})$$

```text
function bind_semantic_tokens(ramps):
  tokens = {
    surface: ramps.neutral[50],
    surface_container_low: ramps.neutral[100],
    surface_container_high: ramps.neutral[200],
    primary: ramps.primary[600],
    on_primary: ramps.primary[50],
    primary_container: ramps.primary[100],
    on_primary_container: ramps.primary[900],
    text_primary: ramps.neutral[900],
    text_secondary: ramps.neutral[600],
    border: ramps.neutral[300]
  }
  assert apca_contrast(tokens.on_primary, tokens.primary) >= 60
  return tokens
```

## Grounded References & Standards
- **W3C Design Tokens Community Group**, *Design Tokens Format Module* (semantic aliasing).
- **Andrew Somers / Myndex**, *APCA* ($|L^c|$ foreground-background pairing).
- **W3C**, *WCAG 2.2* (SC 1.4.3 Contrast Minimum, SC 1.4.11 Non-text Contrast).
