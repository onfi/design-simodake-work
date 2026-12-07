# Layout: Mandala Radial Editorial Spread

`@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread(ring_count=3, radial_sectors=8, core_radius_pct=18)`

## Intent & Definition
Concentric polar-coordinate layout radiating from a central focal emblem through nested rings of headlines, callouts, and illustrations, enforcing rotational symmetry and centripetal visual gravity.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ring_count` | integer | $2\text{–}5$ | `3` | Number of concentric editorial rings surrounding the central core |
| `radial_sectors` | integer | $4\text{–}16$ | `8` | Angular subdivisions per ring for radial callouts and dividers |
| `core_radius_pct` | percent | $12\text{–}28$ | `18` | Radius of the central focal emblem as a percentage of $\min(W, H)$ |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ with center $\mathbf{c} = (0.5, 0.5)$ and physical mapping $(X, Y) = (uW, vH)$, let $m = \min(W, H)$ define the normalized core radius $\rho_0 = \frac{\text{core\_radius\_pct}}{100} \cdot \frac{m}{\max(W, H)}$ and outer radius $\rho_{\max} = 0.46$. Each concentric ring $k \in \{1, \dots, K\}$ and sector $j \in \{0, \dots, N_{\text{sectors}}-1\}$ places nodes via polar coordinates:
$$\mathbf{p}_{k,j} = \mathbf{c} + \rho_k (\cos\theta_j, \sin\theta_j), \quad \rho_k = \rho_0 + k \Delta\rho, \quad \theta_j = \frac{2\pi j}{N_{\text{sectors}}}$$
The central core disk $D_0 = \{\mathbf{p} \in \Omega : \|\mathbf{p} - \mathbf{c}\|_2 \le \rho_0\}$ has area $\mu(D_0) = \pi \rho_0^2$, and each annular sector $P_{k,j}$ between radii $\rho_{k-1}, \rho_k$ and angles $\theta_j, \theta_{j+1}$ has area $\mu(P_{k,j}) = \frac{\pi (\rho_k^2 - \rho_{k-1}^2)}{N_{\text{sectors}}}$.

```text
function layout_mandala_spread(W, H, ring_count, radial_sectors, core_radius_pct):
  c = (0.5, 0.5)                               # center on Omega = [0, 1]^2
  rho_max = 0.46
  rho_0 = (core_radius_pct / 100.0) * (min(W, H) / max(W, H))
  d_rho = (rho_max - rho_0) / ring_count
  nodes = [disk(center=c, r=rho_0, area=PI * rho_0 * rho_0)]
  for k in range(1, ring_count + 1):
    rho_k = rho_0 + k * d_rho
    for j in range(radial_sectors):
      theta = (2.0 * PI * j) / radial_sectors
      p = (c[0] + rho_k * cos(theta), c[1] + rho_k * sin(theta))
      nodes.append(polar_slot(p=p, px=(p[0] * W, p[1] * H), angle=theta))
  return nodes
```

## Grounded References & Standards
- **Concentric Polar Grid Geometry**, centripetal focal hierarchy and rotational symmetry across editorial spreads.
- **Polar-to-Cartesian Coordinate Mapping**, uniform angular sectoring around a central anchor.
