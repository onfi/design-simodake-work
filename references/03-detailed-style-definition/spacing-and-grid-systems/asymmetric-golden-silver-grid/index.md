# Spacing & Grid: Asymmetric Golden & Silver Ratio Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/asymmetric-golden-silver-grid(...)`

## Intent & Definition
An intentional, non-uniform layout division governed by irrational proportion constants—specifically the Golden Ratio ($\phi \approx 1.618$) or Silver Ratio ($\delta_S \approx 2.414$). Instead of equal-width columns, primary content and secondary/supporting regions are sized in harmonic proportion, creating dynamic visual tension, clear focal hierarchy, and organic editorial balance.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Proportion Constant** | $r$ | $\phi \approx 1.618$ or $\delta_S \approx 2.414$ | Ratio between primary and secondary track |
| **Primary Track Fraction** | $f_1$ | $\frac{r}{1 + r} \approx 61.8\%$ (Golden) | Dominant content or hero region |
| **Secondary Track Fraction** | $f_2$ | $\frac{1}{1 + r} \approx 38.2\%$ (Golden) | Supporting sidebar, media, or index region |
| **Gutter** | $G$ | $24\text{ px} - 48\text{ px}$ | Separation preserving ratio integrity |

## Formula & Procedural Algorithm

Given available width $W_{\text{avail}} = W - G$ and ratio $r \in \{\phi, \delta_S\}$:
$$W_1 = W_{\text{avail}} \cdot \frac{r}{1 + r}, \qquad W_2 = W_{\text{avail}} \cdot \frac{1}{1 + r}$$

```text
function split_harmonic_tracks(total_w, gutter, ratio):
  avail = total_w - gutter
  primary_w = avail * (ratio / (1.0 + ratio))
  secondary_w = avail - primary_w
  return { primary: round(primary_w), secondary: round(secondary_w) }
```

## Grounded References & Standards
- **Classical Harmonic Proportions**: Golden section ($\phi = \frac{1 + \sqrt{5}}{2}$) and Silver section ($\delta_S = 1 + \sqrt{2}$).
- **The Modulor**: Anthropometric and geometric proportioning systems for architectural and typographic space.
