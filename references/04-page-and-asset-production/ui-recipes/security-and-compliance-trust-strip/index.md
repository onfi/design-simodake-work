# UI Recipe: Security & Compliance Trust Strip

`@references/04-page-and-asset-production/ui-recipes/security-and-compliance-trust-strip(badge_count=4, icon_dp=32, contrast_floor=75)`

## Intent & Definition
Communicates compliance certifications, encryption standards, and audit readiness in a compact, high-trust horizontal strip.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `badge_count` | count | $2$–$6$ | `4` | Number of compliance/security badges displayed |
| `icon_dp` | dp | $24$–$40$ | `32` | Uniform icon or seal size |
| `contrast_floor` | APCA $|L^c|$ | $65$–$90$ | `75` | Minimum contrast for badge labels |

## Formula & Procedural Algorithm
$$ \text{size}(\text{seal}_i) = \text{icon\_dp} \times \text{icon\_dp}, \quad \text{APCA} \ge 75 $$

```text
function render_trust_strip(badges, icon_dp = 32):
  for b in badges:
    draw_seal(b.icon, size = icon_dp)
    draw_label(b.title, b.subtitle, contrast >= 75)
```

## Grounded References & Standards
- **Baymard Institute**, *Security Seals & Checkout Trust Perception*.
- **W3C WCAG / APCA**, *Label Contrast Requirements*.
