# Spacing & Grid: Container-Query Adaptive Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/container-query-adaptive-grid(...)`

## Intent & Definition
A component-scoped spatial system where layout geometry, column count, and internal padding adapt to the width of a component's immediate parent container rather than the global viewport. This guarantees that reusable modules—such as cards, sidebars, or split-pane widgets—maintain optimal proportions regardless of where they are placed in a page hierarchy.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Container Inline Size** | $W_{\text{ctx}}$ | Dynamic (measured per parent) | Available width inside the enclosing slot |
| **Compact Threshold** | $T_{\text{compact}}$ | $280\text{ px} - 360\text{ px}$ | Switches from horizontal split to vertical stack |
| **Expanded Threshold** | $T_{\text{expand}}$ | $540\text{ px} - 720\text{ px}$ | Enables multi-column internal grid tracks |
| **Adaptive Padding** | $p_{\text{ctx}}$ | $12\text{ px}$ (compact), $24\text{ px}$ (expanded) | Scales inner inset with slot size |

## Formula & Procedural Algorithm

Discrete layout mode selection based on parent container width $W_{\text{ctx}}$:
$$\text{mode}(W_{\text{ctx}}) = \begin{cases} \text{stacked} & \text{if } W_{\text{ctx}} < T_{\text{compact}} \\ \text{two-column} & \text{if } T_{\text{compact}} \le W_{\text{ctx}} < T_{\text{expand}} \\ \text{multi-track} & \text{if } W_{\text{ctx}} \ge T_{\text{expand}} \end{cases}$$

```text
function resolve_container_layout(container_w, t_compact, t_expand):
  if container_w < t_compact:
    return { cols: 1, padding: 12, direction: "vertical" }
  if container_w < t_expand:
    return { cols: 2, padding: 16, direction: "horizontal" }
  return { cols: 3, padding: 24, direction: "grid" }
```

## Grounded References & Standards
- **Intrinsic Component Design**: Parent-relative responsiveness decoupled from global viewport breakpoints.
- **Modular Slot Architecture**: Self-contained spatial rules for portable UI components.
