# Spacing & Grid: Subgrid Card Alignment

`@references/03-detailed-style-definition/spacing-and-grid-systems/subgrid-card-alignment(...)`

## Intent & Definition
A nested grid alignment pattern in which sibling cards in a row share the parent grid's internal row tracks. Instead of each card sizing its header, body, and footer independently—which causes ragged, misaligned action bars when titles or descriptions vary in length—subgrid alignment locks corresponding internal bands across every card in the same row.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Internal Band Count** | $B$ | $3 - 4$ (e.g., media, title, body, footer) | Number of synchronized horizontal tracks per card |
| **Intra-Card Row Gap** | $g_{\text{band}}$ | $8\text{ px} - 12\text{ px}$ | Vertical spacing between internal card bands |
| **Row Track Sizing** | $H_b$ | $\max_{i \in \text{row}} h_{i,b}$ | Each band adopts the tallest sibling's height |
| **Card Padding** | $p_{\text{card}}$ | $16\text{ px} - 24\text{ px}$ | Uniform outer inset around the aligned bands |

## Formula & Procedural Algorithm

For a row of $k$ cards, each with $B$ internal bands of intrinsic height $h_{i,b}$, the synchronized height of band $b$ is:
$$H_b = \max_{1 \le i \le k} h_{i,b}$$

```text
function align_card_row_bands(cards_in_row, band_count):
  band_heights = []
  for b in range(0, band_count):
    max_h = max(card.band_height(b) for card in cards_in_row)
    band_heights.append(max_h)
  return band_heights
```

## Grounded References & Standards
- **Cross-Card Track Synchronization**: Shared parent row tracks eliminating ragged card footers.
- **Gestalt Continuity**: Horizontal alignment of equivalent interactive affordances across sibling items.
