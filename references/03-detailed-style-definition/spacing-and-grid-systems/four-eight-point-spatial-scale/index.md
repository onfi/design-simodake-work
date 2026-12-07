# Spacing & Grid: 4pt / 8pt Spatial Scale

`@references/03-detailed-style-definition/spacing-and-grid-systems/four-eight-point-spatial-scale(...)`

## Intent & Definition
A dual-tier linear spatial progression anchored to a $4\text{ px}$ micro unit and an $8\text{ px}$ macro unit. By constraining all margins, paddings, and gaps to integer multiples of $4\text{ px}$ (for dense intra-component intervals) and $8\text{ px}$ (for macro layout intervals), interfaces avoid sub-pixel anti-aliasing blur on standard display densities and maintain predictable hierarchical containment.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Micro Base Unit** | $u_{\text{micro}}$ | $4\text{ px}$ | Finest quantized step for icon gaps and compact controls |
| **Macro Base Unit** | $u_{\text{macro}}$ | $8\text{ px}$ | Primary quantized step for container padding and gutters |
| **Allowed Token Set** | $S_{\text{UI}}$ | $\{2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128\}\text{ px}$ | Discrete scale preventing off-grid values |
| **Containment Ratio** | $\rho_{\text{contain}}$ | $g_{\text{inter}} \ge p_{\text{container}} > g_{\text{intra}}$ | Enforces inside-outward spatial expansion |

## Formula & Procedural Algorithm

Quantization of any raw target spacing $x$ to the nearest valid scale token:
$$s(x) = \arg\min_{v \in S_{\text{UI}}} |x - v|$$

Hierarchical containment invariant:
$$g_{\text{micro}} < g_{\text{intra}} \le p_{\text{container}} \le g_{\text{inter}} < p_{\text{section}}$$

```text
function quantize_spatial_token(raw_px, is_micro):
  allowed_micro = [2, 4, 8, 12, 16, 20, 24]
  allowed_macro = [8, 16, 24, 32, 48, 64, 96, 128]
  pool = allowed_micro if is_micro else allowed_macro
  return argmin(pool, lambda v: abs(v - raw_px))
```

## Grounded References & Standards
- **Linear Sub-Grid Systems**: Standard 4pt/8pt UI quantization for $1\times$, $2\times$, and $3\times$ pixel-density screens.
- **Hierarchical Containment**: Gestalt proximity principles applied to nested interface containers.
