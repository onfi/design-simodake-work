# Component: Avatar and Avatar Group

`@references/03-detailed-style-definition/components/avatar-and-avatar-group(size_px=40, overlap_ratio=-0.25, max_visible=4)`

## Intent & Definition
- Circular or squircle user/entity representation supporting photographic portraits, deterministic initial fallbacks, status indicator dots, and overlapping group stacks (`+N` overflow counter).
- Enforces `object-fit: cover` and a crisp `2px` background-matching ring when stacked so overlapping avatars remain visually distinct.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `size_px` | px | $24$–$64$ | `40` | Avatar diameter |
| `overlap_ratio` | ratio | $-0.35$–$-0.15$ | `-0.25` | Negative horizontal margin relative to `size_px` |
| `max_visible` | count | $2$–$6$ | `4` | Maximum avatars before `+N` overflow badge |

## Formula & Procedural Algorithm
Total width $W_{\text{group}}$ of $k = \min(N, N_{\max}) + \mathbb{I}[N > N_{\max}]$ stacked avatars:
$$W_{\text{group}} = D + (k - 1) \cdot D \cdot (1 + \rho_{\text{overlap}})$$

```text
function render_avatar_group(users, size_px = 40, max_vis = 4):
  shown = users[:max_vis]
  for u in shown:
    draw_circle(size = size_px, ring_px = 2, content = u.photo or initials(u.name))
  if len(users) > max_vis:
    draw_overflow_badge("+" + (len(users) - max_vis), size = size_px)
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 1.1.1 Non-text Content* (`alt` text or decorative `aria-hidden`).
- **W3C**, *APCA* ($\ge 75$ $|L^c|$ for initial-letter fallback pairs).
