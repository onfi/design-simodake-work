# Layout: Centered Product Showcase Hero

`@references/04-page-and-asset-production/layouts/centered-product-showcase-hero(headline_max_w=680px, stage_aspect=16/10, elevate_y=48px)`

## Intent & Definition
Symmetrical single-axis hero stacking a concise value proposition, dual action triggers, and a framed product artifact or interactive stage centered along the vertical meridian.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `headline_max_w` | length | $520\text{–}760\text{px}$ | `680px` | Maximum width of centered headline block |
| `stage_aspect` | ratio | $4/3\text{–}16/9$ | `16/10` | Aspect ratio of the showcase stage frame |
| `elevate_y` | length | $24\text{–}64\text{px}$ | `48px` | Vertical breathing space between CTA and stage |

## Formula & Procedural Algorithm
$$x_{\text{center}} = \frac{W - w_{\text{block}}}{2}, \quad H_{\text{stage}} = \frac{W_{\text{stage}}}{\text{stage\_aspect}}$$

```text
function compose_centered_hero(W, headline_max_w, stage_w, aspect, elevate_y):
  x_head = (W - min(W * 0.9, headline_max_w)) / 2
  x_stage = (W - stage_w) / 2
  h_stage = stage_w / aspect
  return stack_centered(x_head, gap=elevate_y, rect(x_stage, y_cta + elevate_y, stage_w, h_stage))
```

## Grounded References & Standards
- **Rudolf Arnheim (1974)**, *Art and Visual Perception* (Axial Symmetry & Balance).
- **W3C Box Alignment Module Level 3**, Centering & Axis Distribution.
