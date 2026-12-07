# UI Recipe: Enterprise Custom Quote Banner

`@references/04-page-and-asset-production/ui-recipes/enterprise-custom-quote-banner(contrast_floor=80, max_bullets=4, hitbox_dp=48)`

## Intent & Definition
Provides a dedicated horizontal conversion band below standard pricing tiers for custom volume, SLA, and security requirements.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $75$–$95$ | `80` | Minimum contrast for banner headline and CTA |
| `max_bullets` | count | $2$–$5$ | `4` | Maximum enterprise capability bullets |
| `hitbox_dp` | dp | $44$–$56$ | `48` | Minimum height of the primary contact-sales CTA |

## Formula & Procedural Algorithm
$$ W_{\text{banner}} = W_{\text{tiers}}, \quad \text{hitbox}_{\text{CTA}} \ge 48\text{ dp} $$

```text
function render_enterprise_banner(title, bullets, cta):
  assert len(bullets) <= 4
  draw_split_band(left = [title, bullets], right = [cta], cta_height = 48)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (secondary conversion bands).
- **Fitts's Law**, *Prominent Primary Action Target*.
