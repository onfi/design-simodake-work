# Tone & Copy: Authoritative Technical Voice

`@references/03-detailed-style-definition/tone-and-copy/authoritative-technical-voice(precision_level=high, contractions=false)`

## Intent & Definition
- Crisp, objective, jargon-accurate copywriting voice for developer tools, infrastructure, security, and scientific/financial platforms.
- Prioritizes exact units, deterministic behavior, and zero-fluff statements over emotional marketing superlatives.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `precision_level` | enum | `medium`, `high` | `high` | Require explicit units, SLAs, and constraints |
| `contractions` | boolean | `true`, `false` | `false` | Avoid casual contractions in formal specs |

## Formula & Procedural Algorithm
Information density ratio $D_{\text{info}}$ measures verifiable technical tokens per sentence:
$$D_{\text{info}} = \frac{N_{\text{metrics}} + N_{\text{verbs}}}{N_{\text{sentences}}}, \quad N_{\text{superlatives}} = 0$$

```text
function validate_technical_copy(text):
  banned = {"revolutionary", "magical", "game-changing", "seamless"}
  assert not contains_any(text, banned)
  assert contains_explicit_units_or_constraints(text)
  return text
```

## Grounded References & Standards
- **William Strunk Jr. & E.B. White**, *The Elements of Style* (omit needless words).
- **ISO/IEC/IEEE 26514**, *Systems and Software Engineering — User Documentation*.
