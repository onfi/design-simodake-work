# Component: Command Palette and Search Bar

`@references/03-detailed-style-definition/components/command-palette-and-search-bar(shortcut_key=Mod+K, max_width_px=640, max_results=10)`

## Intent & Definition
- Keyboard-first quick-action launcher and global search modal triggered via `Cmd/Ctrl + K` or `/` shortcut, pairing fuzzy matching with grouped action results and keybinding badges.
- Traps focus when open, supports instant `Esc` dismissal, and announces result count changes to assistive tech.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `shortcut_key` | string | `Mod+K`, `/` | `Mod+K` | Global keyboard invocation chord |
| `max_width_px` | px | $520$–$720$ | `640` | Command dialog max width |
| `max_results` | count | $6$–$15$ | `10` | Maximum visible ranked results per query |

## Formula & Procedural Algorithm
Fuzzy match score $S(q, t)$ rewards contiguous prefix matches and word-boundary hits:
$$S(q, t) = \sum_{i=1}^{|q|} \left(w_{\text{char}} + w_{\text{boundary}} \cdot \mathbb{I}[\text{boundary}(t_i)] + w_{\text{streak}} \cdot s_i\right)$$

```text
function render_command_palette(query, items, max_w = 640):
  ranked = top_k(score_fuzzy(items, query), k = 10)
  draw_modal_dialog(max_width = max_w, top_offset = "15vh")
  draw_search_input(placeholder = "Type a command or search...", autofocus = true)
  draw_grouped_results(ranked, show_keybindings = true)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Combobox & Modal Dialog Patterns*.
- **Jef Raskin (2000)**, *The Humane Interface* (quasimodal/keyboard-driven command efficiency).
