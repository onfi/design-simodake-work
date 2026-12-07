# Component: File Dropzone and Upload Progress

`@references/03-detailed-style-definition/components/file-dropzone-and-upload-progress(min_height_px=160, border_style=dashed, max_file_mb=25)`

## Intent & Definition
- Drag-and-drop and click-to-browse file ingestion zone with explicit accepted MIME types, size limits, per-file progress bars, and retry/remove actions.
- Transitions cleanly between idle, drag-over highlight, uploading, error, and completed states.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_height_px` | px | $120$–$240$ | `160` | Drop target minimum height |
| `border_style` | enum | `dashed`, `solid` | `dashed` | Container border cue for dropzone affordance |
| `max_file_mb` | MB | $1$–$500$ | `25` | Client-side file size validation ceiling |

## Formula & Procedural Algorithm
Aggregate upload progress $P_{\text{total}}$ weights each file's transferred bytes $b_i$ against total bytes $B_i$:
$$P_{\text{total}} = \frac{\sum_{i=1}^{n} b_i}{\sum_{i=1}^{n} B_i} \times 100\%$$

```text
function render_dropzone(state, files, max_mb = 25):
  border = ACCENT_SOLID if state == "drag_over" else NEUTRAL_DASHED
  draw_drop_container(min_h = 160, border = border)
  draw_constraint_hint("Max " + max_mb + " MB")
  for f in files:
    draw_file_row(f.name, f.size, progress = f.bytes_sent / f.bytes_total)
```

## Grounded References & Standards
- **W3C**, *HTML Drag and Drop API* & *File API*.
- **Nielsen Norman Group**, *Drag-and-Drop UX & Progress Indicators*.
