# Component: Top Navbar and Mega Menu

`@references/03-detailed-style-definition/components/top-navbar-and-mega-menu(height_px=64, max_top_links=6, mega_cols=3)`

## Intent & Definition
- Primary horizontal site header housing brand mark, top-level navigation ($n \le 6$–$7$), optional multi-column mega menu, and primary CTA.
- Collapses cleanly to a drawer/sheet trigger below the mobile breakpoint while preserving keyboard focus management.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `height_px` | px | $56$–$80$ | `64` | Sticky or static header bar height |
| `max_top_links` | count | $3$–$7$ | `6` | Maximum top-level nav items (Miller's Law) |
| `mega_cols` | count | $2$–$4$ | `3` | Column count inside expanded mega-menu panel |

## Formula & Procedural Algorithm
Header horizontal budget distributes brand slot $W_{\text{brand}}$, link cluster, and action slot:
$$W_{\text{links}} \le W_{\text{container}} - W_{\text{brand}} - W_{\text{cta}} - 2 G_{\text{slot}}, \quad N_{\text{links}} \le 7$$

```text
function render_top_navbar(brand, links, cta, h = 64):
  assert len(links) <= 7
  draw_sticky_bar(height = h, backdrop_blur = true)
  draw_brand_home_link(brand)
  draw_nav_list(links, current_aria = "page")
  draw_primary_cta(cta)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Disclosure Navigation & Menu Patterns*.
- **George A. Miller (1956)**, *The Magical Number Seven, Plus or Minus Two*.
