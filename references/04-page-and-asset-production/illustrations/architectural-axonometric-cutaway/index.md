# Illustration: Architectural Axonometric Cutaway

`@references/04-page-and-asset-production/illustrations/architectural-axonometric-cutaway(scale_factor=1.0, contrast_floor=75, cutaway_plane=0.5)`

## Intent & Definition
Parallel-projected $30^\circ$ or $45^\circ$ architectural and mechanical cross-sections that expose internal structure, layering, and spatial relationships. Built for infrastructure diagrams, hardware teardowns, and spatial system documentation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `cutaway_plane` | normalized | $0.2\text{–}0.8$ | `0.5` | Normalized depth along the $Z$ or $X$ axis where the section cut occurs |

## Formula & Procedural Algorithm
World coordinates $(X, Y, Z)$ project via isometric transformation $x' = (X - Y)\cos 30^\circ$, $y' = (X + Y)\sin 30^\circ - Z$, while geometry with $Z > Z_{\text{cut}}$ is clipped and capped with a high-contrast section-cut poche fill.

```text
function render_axonometric_cutaway(volume, cutaway_plane, palette):
  z_cut = volume.z_min + cutaway_plane * (volume.z_max - volume.z_min)
  clipped = clip_volume_below(volume, z_cut)
  for face in sort_back_to_front(clipped.faces):
    proj = [project_iso(v.x, v.y, v.z) for v in face.vertices]
    fill = palette.poche if face.is_cut_cap else shade_face(face.normal, palette)
    draw_polygon(proj, fill = fill, stroke = palette.ink, width = 1.0)
```

## Grounded References & Standards
- **ISO 5456-3**, *Technical drawings — Axonometric representations* ($30^\circ$ isometric projection).
- **ISO 128-50**, *Technical drawings — General principles of presentation* (section-cut poche and hatching conventions).
