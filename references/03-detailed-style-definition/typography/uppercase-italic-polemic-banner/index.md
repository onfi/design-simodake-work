# Typography: Uppercase Italic Polemic Banner

`@references/03-detailed-style-definition/typography/uppercase-italic-polemic-banner(slant_deg=12.0, box_padding_x_em=0.45, tracking_em=0.04)`

## Intent & Definition
Urgent, manifesto-style rectangular block banner pairing bold all-caps letterforms with a forward italic shear and high-contrast solid-fill framing. Projects immediacy, declarative authority, and street-poster directness across campaign headers, callouts, and editorial badges.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `slant_deg` | degrees | $6.0 - 18.0$ | `12.0` | Forward italic/oblique shear angle |
| `box_padding_x_em` | em | $0.25 - 0.85$ | `0.45` | Horizontal padding inside the solid banner container |
| `tracking_em` | em | $0.01 - 0.08$ | `0.04` | Positive letter-spacing for uppercase italic legibility |

## Formula & Procedural Algorithm
Given banner font size $f_b$, italic shear angle $\theta_{\text{slant}}$, and horizontal padding $P_{x,\text{em}}$:

$$m_{\text{shear}} = \tan(\theta_{\text{slant}}), \qquad P_x = f_b \cdot P_{x,\text{em}}, \qquad P_y = f_b \cdot (0.45 \cdot P_{x,\text{em}})$$

```text
function style_polemic_banner(f_banner = 36, slant_deg = 12.0, box_padding_x_em = 0.45, tracking_em = 0.04):
  shear = round(tan(deg_to_rad(slant_deg)), 3)
  pad_x_px = round(f_banner * box_padding_x_em, 1)
  pad_y_px = round(f_banner * box_padding_x_em * 0.45, 1)
  return { size_px: f_banner, text_transform: "uppercase", font_weight: 900, shear_x: shear, tracking_em: tracking_em, pad_x_px: pad_x_px, pad_y_px: pad_y_px }
```

## Grounded References & Standards
- **Poster & Manifesto Banner Conventions** (polarity inversion, oblique urgency, and tight container framing).
- **W3C**, *WCAG 2.2* / *APCA* (high-contrast foreground/background pairing, $|L^c| \ge 75$).
