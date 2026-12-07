# Color System: Constructivist Red Black White

`@references/03-detailed-style-definition/color-systems/constructivist-red-black-white(signal_hue=27, paper_lightness=0.95)`

## Intent & Definition
Enforces an austere tri-value propaganda and avant-garde editorial palette built exclusively from warm newsprint off-white, carbon black ink, and a single high-chroma vermilion-red signal accent.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `signal_hue` | degrees ($^\circ$) | $20\text{–}34$ | `27` | Vermilion-red signal hue |
| `paper_lightness` | OKLCH $L$ | $0.91\text{–}0.97$ | `0.95` | Warm off-white paper ground |

## Formula & Procedural Algorithm
All chromatic energy is concentrated into a single signal red ($C_{\text{signal}} \ge 0.22$) over a 3-region partition $\Omega = R_{\text{paper}} \sqcup R_{\text{ink}} \sqcup R_{\text{signal}} \subset [0,1]^2$ with adjacency constraint:
$$C_{\text{neutral}} \le 0.015, \quad \mu(R_{\text{paper}}) \ge 0.55, \quad \mu(R_{\text{signal}}) \in [0.08, 0.22], \quad \dim(\partial R_i \cap \partial R_j) = 1 \implies c(R_i) \neq c(R_j)$$

```text
function build_constructivist_palette(h_red = 27, L_paper = 0.95):
  paper = oklch(L_paper, 0.012, 82)
  carbon_ink = oklch(0.14, 0.005, 82)
  signal_red = oklch(0.55, 0.24, h_red)
  on_signal = oklch(0.97, 0.005, 82)
  return { paper: paper, ink: carbon_ink, signal: signal_red, on_signal: on_signal }
```

## Grounded References & Standards
- **ISO 12647-2**, *Offset Printing Process Control* (two-color black + spot red press discipline).
- **W3C**, *WCAG 2.2* (high-contrast achromatic body text $\text{CR} \ge 12:1$).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* chroma isolation.
