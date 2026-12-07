# Component: Date and Time Picker

`@references/03-detailed-style-definition/components/date-and-time-picker(cell_dp=40, columns=7, week_start=monday)`

## Intent & Definition
- Structured calendar grid and time-slot selector supporting both direct masked keyboard entry (`YYYY-MM-DD`) and visual 7-column month navigation.
- Supports single-date, range-selection (with hover preview bridge), and disabled/blackout date states.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cell_dp` | dp | $36$–$44$ | `40` | Square day cell dimension |
| `columns` | count | `7` | `7` | Fixed 7-day week grid |
| `week_start` | enum | `sunday`, `monday` | `monday` | Locale-aware first day of week |

## Formula & Procedural Algorithm
Calendar grid rows $R_{\text{rows}}$ accommodate leading offset $d_{\text{offset}}$ and month length $D_{\text{month}}$:
$$R_{\text{rows}} = \left\lceil \frac{d_{\text{offset}} + D_{\text{month}}}{7} \right\rceil, \quad W_{\text{grid}} = 7 \cdot D_{\text{cell}} + 6 \cdot g$$

```text
function render_calendar_month(year, month, selected_range, cell_dp = 40):
  offset = weekday_offset(year, month, week_start = "monday")
  days = days_in_month(year, month)
  draw_grid(cols = 7, cell_size = cell_dp, role = "grid")
  for day in 1..days:
    state = classify_day(day, selected_range) // today, start, in_range, end, disabled
    draw_day_cell(day, state, tabular_nums = true)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Date Picker Dialog Pattern*.
- **ISO 8601**, *Date and Time Format Standard*.
