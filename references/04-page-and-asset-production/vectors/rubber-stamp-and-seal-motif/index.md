# Vector Asset: Rubber Stamp and Seal Motif

`@references/04-page-and-asset-production/vectors/rubber-stamp-and-seal-motif(outer_radius=96, inner_radius=68, tooth_count=36, text_arc_deg=240)`

## Intent & Definition
A circular certification seal combining a serrated or scalloped outer perimeter, concentric inner rings, and curved `<textPath>` typography. Suitable for authenticity badges, editorial approval marks, and archival labels.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `outer_radius` | `px` | `40`–`180` | `96` | Base radius of the outer serrated seal border |
| `inner_radius` | `px` | `24`–`140` | `68` | Radius of the inner framing circle |
| `tooth_count` | integer | `16`–`72` | `36` | Number of perimeter serrations or scallops |
| `text_arc_deg` | degrees | `90`–`320` | `240` | Angular span allocated to curved ring typography |

## Formula & Procedural Algorithm
The serrated perimeter samples $2 N_t$ points at angles $\theta_k = \frac{\pi k}{N_t}$, alternating between $R_{\text{out}} + a$ (crest) and $R_{\text{out}} - a$ (trough) with tooth depth $a = 0.045 R_{\text{out}}$. Curved text follows a circular arc path at mid-radius $R_m = \frac{1}{2}(R_{\text{out}} + R_{\text{in}})$ centered at top ($-\frac{\pi}{2}$) spanning $\pm \frac{\Delta\theta}{2}$:
$$\mathbf{p}_{\text{start,end}} = \mathbf{c} + R_m \left(\cos\!\left(-\frac{\pi}{2} \mp \frac{\Delta\theta}{2}\right), \sin\!\left(-\frac{\pi}{2} \mp \frac{\Delta\theta}{2}\right)\right)$$
An optional `<feTurbulence>` + `<feDisplacementMap>` filter adds organic ink-transfer distress.

```text
function draw_seal_motif(cx, cy, r_out, r_in, teeth, arc_deg):
  a = r_out * 0.045
  ring_pts = []
  for k in range(2 * teeth):
    theta = (PI * k) / teeth
    r = r_out + (a if k % 2 == 0 else -a)
    ring_pts.append((cx + r * cos(theta), cy + r * sin(theta)))
  draw_polygon(ring_pts, fill="none")
  draw_circle(cx, cy, r_in, fill="none")

  r_mid = (r_out + r_in) * 0.5
  half_arc = deg_to_rad(arc_deg * 0.5)
  a0 = -PI * 0.5 - half_arc; a1 = -PI * 0.5 + half_arc
  emit_arc_path(id="seal_text_arc", cx + r_mid*cos(a0), cy + r_mid*sin(a0),
                r_mid, large_arc=(arc_deg > 180), sweep=1,
                cx + r_mid*cos(a1), cy + r_mid*sin(a1))
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<textPath>`, `<path>` elliptical arc `A`, `<circle>`).
- **W3C**, *Filter Effects Module Level 1* (`<feTurbulence>`, `<feDisplacementMap>` for ink wear).
