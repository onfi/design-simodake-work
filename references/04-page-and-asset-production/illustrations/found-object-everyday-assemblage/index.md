# Illustration: Found-Object Everyday Assemblage

`@references/04-page-and-asset-production/illustrations/found-object-everyday-assemblage(scale_factor=1.0, contrast_floor=75, elevation_mm=6.0, shadow_softness=0.45)`

## Intent & Definition
Tactile photographic or scanned-object assemblage composing everyday hardware, paper scraps, botanical fragments, and studio ephemera on a neutral plane with physically grounded contact and cast shadows. Ideal for craft/maker brands, sustainability narratives, editorial collages, and tactile product storytelling.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `elevation_mm` | mm | $0.5\text{–}25.0$ | `6.0` | Physical height of assembled objects above backdrop plane |
| `shadow_softness` | normalized | $0.1\text{–}0.9$ | `0.45` | Penumbra diffusion ratio relative to object elevation |

## Formula & Procedural Algorithm
Each isolated object $O_i$ at physical elevation $h_i$ (`elevation_mm`) casts a two-component shadow onto the backdrop plane: a tight contact occlusion ($h_i \to 0$) and a directional penumbra of width:
$$W_{p,i} = \frac{h_i \cdot d_{\text{light}}}{D_{\text{source}}} \cdot \sigma_s$$
where $\sigma_s$ is `shadow_softness`, $d_{\text{light}}$ is the virtual light aperture, and $D_{\text{source}}$ is light distance.

```text
function compose_found_object_assemblage(objects, backdrop, light_dir, elevation_mm, shadow_softness):
  canvas = init_neutral_paper_or_stone_plane(backdrop)
  for obj in sort_by_z_order(objects):
    h = obj.thickness_mm + elevation_mm * obj.layer_index
    penumbra = h * shadow_softness
    offset = project_shadow_offset(light_dir, height = h)
    draw_contact_shadow(canvas, obj.silhouette, blur = 1.2, opacity = 0.35)
    draw_cast_shadow(canvas, obj.silhouette, offset = offset, blur = penumbra, opacity = 0.22)
    composite_object_cutout(canvas, obj.image, edge_feather = 0.5)
  return canvas
```

## Grounded References & Standards
- **W3C**, *Filter Effects Module Level 1* (`feDropShadow`, `feGaussianBlur` dual-pass contact + cast shadows).
- **CIE**, neutral backdrop white-point calibration ($\Delta E_{00} < 2.0$) to preserve authentic object materiality.
