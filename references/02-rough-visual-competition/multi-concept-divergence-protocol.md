# Multi-Concept Divergence Protocol (Single Round: 3–5 Proposals, Progressive Randomness Ramp)

Grounded in **Double Diamond (Develop)**, **Design Sprint (Crazy Eights)**, and **Style Tiles** (Samantha Warren). Before committing to Phase 3–4 production, present **1 round of 3–5 orthogonal proposals** where randomness increases progressively from Proposal 1 (100% LLM-curated) to Proposal 5 (full serendipity wildcard).

---

## 1. Progressive Randomness Ramp (1 Round: 3–5 Proposals)

Never let the LLM pick all candidates purely from memory—that collapses onto the same defaults. Across the **6 composition layers** (`Style`, `Containment [70% Frameless]`, `Spatial Density`, `Color`, `Layout Skeleton`, `Typography`), ramp up mechanical lottery from Proposal 1 to Proposal 5:

| Proposal | Random Ratio | Curated vs. Mechanical Lottery | Purpose |
| :--- | :--- | :--- | :--- |
| **Proposal 1** | **0% Random** | **All 6 layers LLM-curated** to best fit the Phase 1 brief | Direct, high-confidence anchor |
| **Proposal 2** | **~25% Random** | **1–2 layers mechanically drawn**; remaining layers LLM-curated | Fresh twist on a fitting direction |
| **Proposal 3** | **~50% Random** | **3 layers mechanically drawn**; remaining layers LLM-harmonized | Balanced cross-domain exploration |
| **Proposal 4** | **~75% Random** | **4–5 layers mechanically drawn**; LLM ensures legibility/UX coherence | Bold departure from assumptions |
| **Proposal 5** *(if 5)* | **100% Random** | **All 6 layers mechanically drawn** (still meets APCA/WCAG baselines) | Pure serendipity wildcard |

---

## 2. Host-Environment Mechanical Lottery Rule

- **Strictly forbid mental "random" picking**: Always execute the lottery for $F_3, F_4$ and $S_2, S_4$ using the user's actual execution environment (`shuf` in POSIX shell, `Get-Random` in PowerShell, or Python/Node `random` if available).
- **Exclude `shown_styles`**: Read `shown_styles` from `.simodake-design/design-state.json` (if present) and exclude all previously proposed styles before drawing, then append the newly selected styles.

```text
# POSIX shell example:
printf '%s\n' "Graphic & Print" "Technical & Data" "Expressive & Culture" | shuf -n 2

# PowerShell example:
@("Graphic & Print", "Technical & Data", "Expressive & Culture") | Get-Random -Count 2
```

---

## 3. 6-Layer Weighted Composition Architecture

To prevent proposals from sharing cliché colors, boxed-in cards, or identical vertical-stack skeletons, each Phase 2 proposal composes **6 independent layers** by invoking Phase 3 and Phase 4 protocols:
1. **Visual Style Archetype** (`styles/*/index.md` via the 2×2 Matrix above)
2. **Containment Posture** (`../03-detailed-style-definition/surfaces-and-elevation-archetypes.md` — **70% Frameless / 30% Framed** weighted lottery)
3. **Spatial Density** (`../03-detailed-style-definition/spatial-rhythm-and-whitespace.md` — **Airy 40% / Balanced 40% / High-Density 20%** weighted lottery)
4. **Color Palette** (`../03-detailed-style-definition/color-palette-catalog.md` — flexible mix of **Mode A: 48-Palette Catalog** + **Mode B: Procedural OKLCH Seed-Hue Lottery**; polarity decided here)
5. **Layout Skeleton** (`../04-page-and-asset-production/layout-skeleton-catalog.md` — flexible mix of **Mode A: 32-Skeleton Catalog** + **Mode B: Random-Seed Mathematical Layout Synthesis**)
6. **Typography Posture** (`../03-detailed-style-definition/typography-archetypes-and-scales.md` — distinct typographic posture per proposal)

**Style Precedence**: Layer 1's `## Layout Composition` (Cut, Fill, Face Relations) binds layers 2 and 5. Draw the Layout Skeleton only from skeletons whose `Cut Family` cell in the skeleton catalog lists one of the style's cut families (falling back to Mode B or the Phase 4 partition catalog as that catalog's Cut-Family Filter describes), and when the Containment lottery result contradicts the style's Cut or Face Relations row (e.g. Frameless drawn for a style whose cuts are always visible rules), the style's rows win. A style without the section (`—` in the Master Selection Index) binds neither layer: both lotteries stand as drawn, with `ortho` cuts and `adjacency_mode=strict_distinct` as defaults.

Minimum pairwise 8D Euclidean distance across selected vectors:
$$d(\vec{V}_i, \vec{V}_j) = \|\vec{V}_i - \vec{V}_j\|_2 > 0$$

---

## 4. Rough Concept Package Specification

Serve each concept via `?variant=<id>` or separate pure visual HTML files (zero `<input>` clutter, `dblclick` annotation enabled):

```text
Concept C_k: [Style Name + Color System + Tone Metaphor]
  1. Global Shell: [Header Archetype + Footer Archetype]
  2. Style Vector V_k: (Whitespace, Radius, Border, ShadowBlur, Chroma, TypeRatio, MediaWeight, MotionIntensity)
  3. 6-Role Palette (OKLCH): Primary, Secondary, Tertiary, Surface Tiers, Neutral, Semantic + APCA |Lc| check
  4. Type Pairing: Heading font class + Body font class + Scale r
  5. Sample UI & Copy Tone: Sample Heading + Subcopy + Primary/Secondary/Tertiary controls + Card
  6. Trade-offs: [Strengths vs. Risks relative to Phase 1 KPI]
```

## 5. Grounded References & Standards
- **British Design Council**, *Double Diamond* (Develop $\rightarrow$ Diverge).
- **Samantha Warren (2012)**, *Style Tiles*.
- **Jake Knapp (2016)**, *Design Sprint* (Crazy Eights divergence).
