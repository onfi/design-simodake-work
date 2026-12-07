# Pancake Stack

`@references/00-layout-primitives/pancake-stack(min_height=100dvh, header_h=auto, footer_h=auto)`

## Intent & Definition
Three-row vertical page or card shell (`header` + fluid `main` + `footer`) where the main region expands (`1fr`) to push the footer to the bottom edge even on sparse pages, without overlapping or fixed-positioning hacks. Use `Pancake Stack` for full-page app shells and sticky-footer document layouts. Do not use `Pancake Stack` for uniform sibling spacing (use `@references/00-layout-primitives/stack`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_height` | length (`dvh` / `px`) | `50dvh`–`100dvh` | `100dvh` | Minimum total height of the 3-row shell |
| `header_h` | length / `auto` | `auto` or `48px`–`120px` | `auto` | Intrinsic or fixed height of the top header |
| `footer_h` | length / `auto` | `auto` or `48px`–`240px` | `auto` | Intrinsic or fixed height of the bottom footer |

## Formula & Procedural Algorithm
Fluid main-row height invariant:
$$H_{\text{main}} = \max\left(H_{\text{main\_intrinsic}},\ H_{\text{shell}} - H_{\text{header}} - H_{\text{footer}}\right)$$

```text
function layout_pancake_stack(shell_H, header, main, footer):
  h_main = max(main.intrinsic_h, shell_H - header.height - footer.height)
  place(header, x = 0, y = 0, h = header.height)
  place(main, x = 0, y = header.height, h = h_main)
  place(footer, x = 0, y = header.height + h_main, h = footer.height)
```

## Grounded References & Standards
- **Jen Simmons (2018)**, *Intrinsic Web Design* — `grid-template-rows: auto 1fr auto` Pancake Stack.
- **W3C CSS Grid Layout Module Level 1** — `1fr` flexible track sizing.
