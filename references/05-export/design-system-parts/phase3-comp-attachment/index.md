# Design System Part: Phase 3 Comp Attachment

`@references/05-export/design-system-parts/phase3-comp-attachment(embed_mode=linked_page, strip_beacon=true)`

## Intent & Definition
- Attaches the approved Phase 3 visual style sheet / design comp (`comp.html` or embedded `<section data-ds-section="phase3-comp">`) directly to the Phase 5 Design System so humans and LLMs can inspect the exact reference look-and-feel alongside tokens and components.
- Strips any local preview feedback beacon before final output.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `embed_mode` | enum | `linked_page`, `inline_section` | `linked_page` | Separate `comp.html` page or inline section |
| `strip_beacon` | boolean | `true`, `false` | `true` | Remove local `/__feedback-beacon.js` script |

## Formula & Procedural Algorithm
Comp attachment preserves $100\%$ of Phase 3 visual fidelity with zero leftover local preview scripts ($B_{\text{local}} = 0$):
$$\text{Comp}_{\text{out}} = \text{StripBeacon}\big(\text{Phase3Comp}\big), \quad B_{\text{local}}(\text{Comp}_{\text{out}}) = 0$$

```text
function attach_phase3_comp(phase3_html, out_dir, embed_mode = "linked_page"):
  cleaned = strip_local_feedback_beacon(phase3_html)
  if embed_mode == "linked_page":
    write_file(out_dir / "comp.html", cleaned)
  else:
    append_section(out_dir / "index.html", cleaned, data_ds_section = "phase3-comp")
```

## Grounded References & Standards
- **W3C**, *HTML Living Standard* (portable self-contained static documents).
- **Samantha Warren (2012)**, *Style Tiles* (visual reference alignment).
