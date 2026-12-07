# Media: Dramatic Theatrical Spotlight Portrait

`@references/04-page-and-asset-production/media/dramatic-theatrical-spotlight-portrait(spot_radius_pct=42, falloff_power=2.4, shadow_floor=0.04, key_temp_k=3600)`

## Intent & Definition
Isolates a portrait or hero subject within a tight, warm-keyed radial spotlight pool while plunging surrounding space into deep chiaroscuro shadow. Establishes dramatic stage presence and strong focal hierarchy without artificial cutout borders.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `spot_radius_pct` | percentage | $20$–$70$ | `42` | Elliptical spotlight radius relative to frame half-diagonal |
| `falloff_power` | float | $1.2$–$4.5$ | `2.4` | Exponent controlling steepness of beam edge decay |
| `shadow_floor` | normalized float | $0.0$–$0.12$ | `0.04` | Residual ambient illumination outside the spotlight cone |
| `key_temp_k` | Kelvin | $2700$–$5600$ | `3600` | Correlated color temperature of the stage key light |

## Formula & Procedural Algorithm
Normalized elliptical distance $d$ from focal anchor $(f_x, f_y)$ with radius $r = \text{spot\_radius\_pct} / 100$:
$$d(x, y) = \frac{1}{r} \sqrt{(x / W - f_x)^2 + (y / H - f_y)^2}$$
Beam intensity follows power-law attenuation clamped to shadow floor $s_0 = \text{shadow\_floor}$:
$$L(d) = s_0 + (1 - s_0) \cdot \max(0,\, 1 - d)^p$$
where $p = \text{falloff\_power}$, multiplied by the normalized Planckian tint vector $T(\text{key\_temp\_k})$.

```text
function theatrical_spotlight(img, fx, fy, radius_pct, power, floor_val, temp_k):
  r = radius_pct / 100.0
  tint = kelvin_to_rgb_multiplier(temp_k)
  out = empty_rgb(img.width, img.height)
  for (x, y) in img:
    dx = (x / img.width) - fx
    dy = (y / img.height) - fy
    d = sqrt(dx * dx + dy * dy) / r
    beam = floor_val + (1.0 - floor_val) * pow(max(0.0, 1.0 - d), power)
    out[x][y] = clamp_rgb(img[x][y] * beam * tint)
  return out
```

## Grounded References & Standards
- **CIE 15:2004** (Planckian locus and correlated color temperature chromaticity).
- **Inverse-Square & Spotlight Beam Attenuation** (cosine-power stage lighting falloff model).
