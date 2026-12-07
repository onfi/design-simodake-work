# Color System: Duotone Halftone Overprint Ink

`@references/03-detailed-style-definition/color-systems/duotone-halftone-overprint-ink(hue_a=210, hue_b=340, screen_angle_delta=30)`

## Intent & Definition
Extends two-ink duotone systems with angled halftone dot-screen modulation, creating optical intermediate tints and rosette-free third-tone overprints across imagery, cards, and editorial backgrounds.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_a` | degrees ($^\circ$) | $0\text{–}360$ | `210` | First halftone ink hue |
| `hue_b` | degrees ($^\circ$) | $0\text{–}360$ | `340` | Second halftone ink hue |
| `screen_angle_delta` | degrees ($^\circ$) | $30\text{–}45$ | `30` | Angular separation between ink screens |

## Formula & Procedural Algorithm
Local reflectance $R$ combines two spatially modulated ink coverages $d_A(x,y), d_B(x,y) \in [0, 1]$ with screen angle offset $\Delta \theta \ge 30^\circ$ to avoid moiré interference:
$$R(x, y) = R_{\text{paper}} \odot \big(1 - d_A(x, y)(1 - R_A)\big) \odot \big(1 - d_B(x, y)(1 - R_B)\big)$$

```text
function build_duotone_halftone(h_a = 210, h_b = 340, delta_theta = 30):
  paper = oklch(0.96, 0.012, 85)
  ink_a = oklch(0.50, 0.19, h_a)
  ink_b = oklch(0.56, 0.22, h_b)
  angle_a = 15
  angle_b = angle_a + delta_theta
  return { paper: paper, ink_a: ink_a, ink_b: ink_b, angles: [angle_a, angle_b] }
```

## Grounded References & Standards
- **ISO 12647-2**, *Offset Lithography Screen Angles* ($\Delta \theta = 30^\circ$ minimum separation to prevent moiré).
- **Neugebauer Equations**, halftone area-coverage color mixing on paper substrates.
- **W3C**, *WCAG 2.2* (ensuring overlaid typography sits on solid paper or solid ink masks, not raw halftone screens).
