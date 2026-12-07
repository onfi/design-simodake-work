# Illustration: Classical Sculpture 3D Render

`@references/04-page-and-asset-production/illustrations/classical-sculpture-3d-render(scale_factor=1.0, contrast_floor=75, rim_intensity=0.75, surface_roughness=0.25)`

## Intent & Definition
High-detail sculpted bust or figurative 3D render in marble, matte plaster, or brushed bronze, lit with dramatic studio rim lighting and paired with clean modern geometric or typographic accents. Effective for prestige fintech, luxury editorial, cultural institutions, and authoritative hero sections.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `rim_intensity` | normalized | $0.2\text{–}1.2$ | `0.75` | Strength of grazing studio edge/rim illumination |
| `surface_roughness` | normalized | $0.08\text{–}0.65$ | `0.25` | Microfacet roughness (polished marble to matte plaster) |

## Formula & Procedural Algorithm
Surface shading combines Oren-Nayar rough diffuse reflectance with a Schlick Fresnel grazing rim term $F(\mathbf{V}, \mathbf{N})$:
$$I = k_d \cdot I_{\text{OrenNayar}}(\mathbf{N}, \mathbf{L}, \sigma_r) + k_{\text{rim}} \cdot \left(F_0 + (1 - F_0)(1 - \max(0, \mathbf{N}\cdot\mathbf{V}))^5\right)$$
where $\sigma_r$ is `surface_roughness` and $k_{\text{rim}}$ is `rim_intensity`.

```text
function shade_classical_sculpture(mesh, key_light, rim_light, view_dir, surface_roughness, rim_intensity):
  for vertex in mesh.vertices:
    diffuse = oren_nayar_diffuse(vertex.normal, key_light, view_dir, roughness = surface_roughness)
    fresnel = pow(1.0 - max(0.0, dot(vertex.normal, view_dir)), 5.0)
    rim = rim_intensity * fresnel * max(0.0, dot(vertex.normal, rim_light))
    ao = sample_crevice_ao(vertex)
    vertex.color = vertex.albedo * (diffuse * ao + rim)
  return render_with_studio_backdrop(mesh)
```

## Grounded References & Standards
- **Oren & Nayar (1994)**, *Generalization of Lambert's Reflectance Model* (matte stone/plaster microfacet diffuse scattering).
- **W3C**, *CSS Color Module Level 4* (neutral stone/marble perceptual luminance ramps).
