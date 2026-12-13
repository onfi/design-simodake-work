# Multi-Concept Divergence Protocol (Single Round: 3–5 Proposals, Progressive Randomness Ramp)

Grounded in **Double Diamond (Develop)**, **Design Sprint (Crazy Eights)**, and **Style Tiles** (Samantha Warren). Before committing to Phase 3–4 production, present **1 round of 3–5 orthogonal proposals** where randomness increases progressively from Proposal 1 (100% LLM-curated) to Proposal 5 (full serendipity wildcard).

---

## 1. Four Family/Item Selection Modes & Sequential Top-to-Bottom Algorithm

Every catalog in this skill is structured as **Families × Items**. Rather than ad-hoc mixing, every layer in Proposals 1–4 is assigned one of **4 explicit selection modes**:

| Mode | Family Selection | Item Selection |
| :--- | :--- | :--- |
| **Mode 1: `Curated`** | LLM selects conditioned on prior layers | LLM selects conditioned on prior layers |
| **Mode 2: `Family-Curated / Item-Lottery`** | LLM selects Family conditioned on prior layers | Host runtime (`shuf` / `random`) draws Item within that Family |
| **Mode 3: `Family-Lottery / Item-Curated`** | Host runtime draws Family (excluding used Families) | LLM selects best-fit Item within that Family given prior layers |
| **Mode 4: `Full-Lottery`** | Ignored (cross-family) | Host runtime draws directly across all Items (subject to hard invariants) |

### Phase 2 Layer × Proposal Mode Matrix (Evaluated Top-to-Bottom)
Because any `Curated` decision (`Mode 1`, `Mode 2` Family, or `Mode 3` Item) depends on earlier layers, **evaluate layers strictly in top-to-bottom order**:

| Order & Layer | Proposal 1 | Proposal 2 | Proposal 3 | Proposal 4 |
| :--- | :--- | :--- | :--- | :--- |
| **1. Style** (12 Families × 8) | `Mode 1` | `Mode 3` | `Mode 2` | `Mode 4` |
| **2. Color** (8 Families × 6 / OKLCH) | `Mode 1` | `Mode 2` | `Mode 3` | `Mode 4` (Mode B OKLCH) |
| **3. Partition / Skeleton** (8 Families × 6 / × 4) | `Mode 1` | `Mode 1` | `Mode 2` | `Mode 4` (Style-bounded) |
| **4. Containment** (`70%` Frameless / `30%` Framed) | `Mode 1` | `Mode 1` | `Mode 4` | `Mode 4` |
| **5. Spatial Density** (`40/40/20` weighted) | `Mode 1` | `Mode 1` | `Mode 4` | `Mode 4` |
| **6. Typography** (Class × Scale) | `Mode 1` | `Mode 1` | `Mode 2` | `Mode 4` |

```text
function resolve_layers_sequentially(schedule_for_proposal, brief, shown, initial_context = {}):
  context = copy(initial_context)
  for (layer, mode) in schedule_for_proposal:   // strictly top-to-bottom
    if mode == "Mode 1":
      val = llm_select(layer, brief, prior = context)
    elif mode == "Mode 2":
      fam = llm_select_family(layer, brief, prior = context)
      val = host_runtime_lottery(fam.items - shown[layer])
    elif mode == "Mode 3":
      fam = host_runtime_lottery(layer.families - context.used_families[layer])
      val = llm_select_item(fam, brief, prior = context)
    elif mode == "Mode 4":
      val = host_runtime_lottery(layer.all_items - shown[layer], constraints = context.hard_constraints)
    context[layer] = val
  return context
```

---

## 2. Host-Environment Mechanical Lottery Rule

- **Strictly forbid mental "random" picking**: Always execute the lottery using the host-runtime Node.js script `node scripts/lottery.mjs --phase 2` (passing `--p3-style-family`, `--p2-color-family`, `--p3-skeleton-family` as curated, and `--state .simodake-design/design-state.json` to exclude `shownStyles`), or POSIX `shuf` / PowerShell `Get-Random`. Curated layers/slots explicitly return `"キュレーション"`.
- **Mandatory Tier-2 Read & Skeleton-Fidelity Rule (No Uniform Vertical-Stack Collapse)**: After drawing a `Partition / Skeleton`, you **MUST read its `layouts/<slug>/index.md`** (or `canvas-partition-catalog.md` pattern) and **implement that exact spatial geometry** in the HTML/CSS. **Never** draw a skeleton ID and then silently fall back to a generic "top title card + bottom section cards" vertical stack across proposals (even for single-page or spoiler-sensitive content—adapt the content *into* the drawn split/rail/obi/polar/diagonal geometry instead).
- **Exclude `shown_styles`**: Read `shown_styles` from `.simodake-design/design-state.json` (if present) and exclude all previously proposed styles before drawing, then append the newly selected styles.

```text
# POSIX shell example (draw 2 distinct families from the 12 families in visual-direction-archetypes.md, then draw/curate styles):
printf '%s\n' "Minimal & Editorial" "Structural & Grid" "Avant-Garde & Constructivist" "Tactile & Craft" \
  "Atmospheric & Light" "Graphic & Print" "Japanese & Eastern Modern" "Postmodern & New Wave" \
  "Punk, Collage & Grunge" "Technical & Data" "Expressive & Culture" "Motion, Media & Spatial" | shuf -n 2

# PowerShell example:
@("Graphic & Print", "Technical & Data", "Expressive & Culture", "Avant-Garde & Constructivist") | Get-Random -Count 2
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

Serve each concept via `?variant=<id>` or separate pure visual HTML files (zero `<input>` clutter, `dblclick` annotation enabled).

**Mandatory Per-Layer Selection Explanation (Chat Summary)**: When presenting Proposals 1–4(5) in chat, **explicitly name the selected representative style (and its family)** for each proposal and **explain for every one of the 6 layers** (`Style`, `Color`, `Partition / Skeleton`, `Containment`, `Spatial Density`, `Typography`) **what was selected**, **how it was selected** (e.g., curated from the brief & prior layers, family curated + item drawn by lottery, family drawn by lottery + item curated, full lottery, or overridden by `Style Precedence`), and **why** that choice fits—using natural designer language rather than raw internal mode codes.

```text
Concept C_k: [Representative Style Name (Family) + Color System + Tone Metaphor]
  1. Global Shell: [Header Archetype + Footer Archetype]
  2. Style Vector V_k: (Whitespace, Radius, Border, ShadowBlur, Chroma, TypeRatio, MediaWeight, MotionIntensity)
  3. 6-Role Palette (OKLCH): Primary, Secondary, Tertiary, Surface Tiers, Neutral, Semantic + APCA |Lc| check
  4. Type Pairing: Heading font class + Body font class + Scale r
  5. Sample UI & Copy Tone: Sample Heading + Subcopy + Primary/Secondary/Tertiary controls + Card
  6. Per-Layer Selection Rationale (6 layers): [Representative Style + each layer's selected item, how chosen (curated vs. lottery / Style Precedence) & why]
  7. Trade-offs: [Strengths vs. Risks relative to Phase 1 KPI]
```

## 5. Grounded References & Standards
- **British Design Council**, *Double Diamond* (Develop $\rightarrow$ Diverge).
- **Samantha Warren (2012)**, *Style Tiles*.
- **Jake Knapp (2016)**, *Design Sprint* (Crazy Eights divergence).
