# UI Recipe: Changelog Release Entry List

`@references/04-page-and-asset-production/ui-recipes/changelog-release-entry-list(sticky_version=true, max_badges=3, measure_ch=65)`

## Intent & Definition
Structures release notes into sticky version/date headers paired with categorized change badges (Added, Fixed, Improved) and readable prose.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sticky_version` | boolean | `true`/`false` | `true` | Pins version/date column while scrolling long entries |
| `max_badges` | count | $1$–$4$ | `3` | Maximum category badges per release entry |
| `measure_ch` | ch | $55$–$72$ | `65` | Line-length cap for release note descriptions |

## Formula & Procedural Algorithm
$$ W_{\text{prose}} \le \text{measure\_ch} \cdot 1\text{ch} $$

```text
function render_changelog(releases):
  for rel in releases:
    draw_sticky_meta(rel.version, rel.date)
    draw_change_groups(rel.changes, max_ch = 65)
```

## Grounded References & Standards
- **Keep a Changelog**, *Standardized Release Note Categorization*.
- **Robert Bringhurst (2004)**, *The Elements of Typographic Style* (prose measure).
