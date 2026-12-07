# Spacing & Grid: Mandala Radial Concentric Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/mandala-radial-concentric-grid(rings=5, sectors=12, core_r=48px)`

## Intent & Definition
A polar-coordinate layout system organized around a central focal origin $(x_c, y_c)$ with concentric annular rings and evenly spaced angular sector rays. Rather than reading left-to-right across Cartesian columns, visual weight radiates outward from the center—supporting orbital badges, radial navigation dials, circular emblems, and balanced rotational symmetry.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Concentric Ring Count** | $K$ | $4 - 8$ | Number of radial depth tiers from core to perimeter |
| **Angular Sector Count** | $N$ | $8, 12, 16, 24$ | Rotational subdivisions around $360^\circ$ |
| **Core Radius** | $r_0$ | $32\text{ px} - 96\text{ px}$ | Radius of the central focal anchor |
| **Ring Step / Ratio** | $\Delta r$ or $q$ | $\Delta r = 40\text{ px}$ or $q = 1.35$ | Linear increment or geometric expansion per ring |

## Formula & Procedural Algorithm

Angular step $\Delta\theta$ and polar-to-Cartesian mapping for ring $k \in \{0, \dots, K\}$ and sector $j \in \{0, \dots, N-1\}$:
$$\Delta\theta = \frac{2\pi}{N}, \qquad r_k = r_0 \cdot q^k \quad (\text{or } r_0 + k\Delta r)$$
$$x_{k,j} = x_c + r_k \cos(j \cdot \Delta\theta + \theta_0), \qquad y_{k,j} = y_c + r_k \sin(j \cdot \Delta\theta + \theta_0)$$

Arc-chord width at ring $k$ (ensuring label/icon clearance):
$$s_k = 2 r_k \sin\!\left(\frac{\Delta\theta}{2}\right)$$

```text
function compute_radial_mandala_grid(cx, cy, r0, ratio, rings, sectors, start_deg):
  delta_theta = (2.0 * PI) / sectors
  start_rad = deg_to_rad(start_deg)
  nodes = []
  for k in range(rings + 1):
    r_k = r0 * (ratio ** k)
    chord_w = 2.0 * r_k * sin(delta_theta / 2.0)
    for j in range(sectors):
      angle = start_rad + j * delta_theta
      nodes.append({
        ring: k,
        sector: j,
        x: cx + r_k * cos(angle),
        y: cy + r_k * sin(angle),
        radius: r_k,
        max_chord_w: chord_w
      })
  return nodes
```

## Grounded References & Standards
- **Polar Coordinate Geometry**: Radial distance and angular azimuth parameterization $(r, \theta)$ for rotational symmetry.
- **Architectural & Sacred Radial Proportioning**: Concentric containment rings governing focal centrality and peripheral cadence.
