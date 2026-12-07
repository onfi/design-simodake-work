# Emphasis Deep-Dive: Card & Tier Spotlights

`@references/04-page-and-asset-production/emphasis/card-and-tier-spotlights(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function spotlight_comparison_column(table, rec_col_idx):
  for row in table.rows:
    tint_cell(row.cells[rec_col_idx], bg = oklch(0.96, 0.02, h0))
    if row.is_universal_baseline: replace_checkmarks_with_muted_text(row)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Hierarchy, Pricing, Comparison Tables).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ on tinted spotlight containers).
