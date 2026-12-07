# Illustration: Editorial Flat Vector Characters

`@references/04-page-and-asset-production/illustrations/editorial-flat-vector-characters(scale_factor=1.0, contrast_floor=75, limb_ratio=1.35)`

## Intent & Definition
Stylized, proportions-exaggerated human figures and narrative scenes built from clean, unshaded or minimally shaded vector planes. Balances expressive silhouette readability with geometric economy for onboarding, empty states, and editorial storytelling.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `limb_ratio` | ratio | $1.1\text{–}1.6$ | `1.35` | Elongation ratio of limbs relative to torso height |

## Formula & Procedural Algorithm
Let torso height be $H_t$ and head diameter be $D_h = 0.22 H_t$. Limb length $L$ is scaled by `limb_ratio` $r \in [1.1, 1.6]$ such that $L = r \cdot H_t$, while joint curvature uses a cubic Bézier handle offset $k = 0.55228 \cdot w$ for stroke width $w$.

```text
function render_flat_character(pose_joints, palette, limb_ratio, scale_factor):
  torso = build_tapered_polygon(pose_joints.shoulders, pose_joints.hips)
  draw_path(torso, fill = palette.primary, stroke = "none")
  for limb in pose_joints.limbs:
    p0, p1, p2 = scale_joint_chain(limb, limb_ratio * scale_factor)
    draw_quadratic_bezier(p0, p1, p2, stroke = palette.secondary, cap = "round")
  draw_circle(pose_joints.head, radius = 0.11 * torso.height, fill = palette.skin)
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`<path>`, `stroke-linecap="round"`, `currentColor`).
- **Rudolf Arnheim (1954)**, *Art and Visual Perception* (figure-ground clarity and silhouette economy).
