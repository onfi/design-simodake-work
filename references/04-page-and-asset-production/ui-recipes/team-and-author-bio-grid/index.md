# UI Recipe: Team & Author Bio Grid

`@references/04-page-and-asset-production/ui-recipes/team-and-author-bio-grid(columns_desktop=4, avatar_aspect=1.0, max_bio_lines=3)`

## Intent & Definition
Displays team members or editorial authors in a uniform grid with consistent portrait aspect ratios, roles, and clamped bios.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `columns_desktop` | count | $2$–$4$ | `4` | Number of columns on desktop viewports |
| `avatar_aspect` | ratio | $0.8$–$1.0$ | `1.0` | Portrait aspect ratio (`1.0` for square/circle) |
| `max_bio_lines` | lines | $2$–$4$ | `3` | Line-clamp limit for short biography text |

## Formula & Procedural Algorithm
$$ W_{\text{avatar}} = H_{\text{avatar}} \cdot \text{avatar\_aspect} $$

```text
function render_team_grid(members, columns = 4):
  for m in members:
    draw_portrait(m.photo, aspect = 1.0)
    draw_identity(m.name, m.role)
    draw_clamped_text(m.bio, max_lines = 3)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (grid alignment & line clamping).
- **W3C WCAG 2.2**, *Non-Text Content Alt Text (1.1.1)*.
