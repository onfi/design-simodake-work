# Data Visualization Archetypes (Index — 14 Chart Types)

Grounded in **Financial Times Visual Vocabulary**, **Cleveland & McGill (1984)**, **Tufte (1983)**, **Wilkinson (1999/2005)**, and **ColorBrewer (2003)**. **Read the corresponding Tier-2 deep-dive file** under `dataviz/` before authoring charts.

---

## 1. Perceptual Accuracy & Data-Ink Invariants
- **Tufte Data-Ink Ratio**: Maximize $\frac{\text{Data Ink}}{\text{Total Ink}} \to 1.0$ (strip 3D, heavy grids, redundant legends).
- **Cleveland–McGill Ranking**: (1) Position on common scale $>$ (2) Position on nonaligned scales $>$ (3) Length $>$ (4) Angle/Slope $>$ (5) Area $>$ (6) Volume $>$ (7) Color saturation/hue.

---

## 2. Master Selection Index (14 Chart Archetypes)

| Analytical Intent (FT Visual Vocabulary) | Chart Archetypes | Deep-Dive Reference |
| :--- | :--- | :--- |
| **Comparison, Magnitude & Ranking** | **Bar, Dot Plot, Bullet Graph (Few 2005), Slopegraph, Small Multiples** | [dataviz/comparison-and-ranking/index.md](dataviz/comparison-and-ranking/index.md) |
| **Change Over Time & Distribution** | **Line, Area, Sparklines (Tufte), Histogram, Box Plot, Scatter** | [dataviz/trends-and-distributions/index.md](dataviz/trends-and-distributions/index.md) |
| **Part-to-Whole & Hierarchy** | **$100\%$ Stacked Bar, Donut, Treemap (Shneiderman 1992), Waterfall** | [dataviz/part-to-whole-and-hierarchy/index.md](dataviz/part-to-whole-and-hierarchy/index.md) |
| **Flow & Multi-Dimensional Matrix** | **Sankey / Alluvial, Heatmap (ColorBrewer CVD-safe)** | [dataviz/flows-and-matrices/index.md](dataviz/flows-and-matrices/index.md) |

### Technique Deep-Dives (10 Archetype Specs)

| Technique | Primary Intent | Reference |
| :--- | :--- | :--- |
| **KPI Stat Card with Delta** | Executive scalar metric + period-over-period $\Delta$ | [dataviz/kpi-stat-card-with-delta/index.md](dataviz/kpi-stat-card-with-delta/index.md) |
| **Inline Sparkline Trend** | Word-sized temporal trajectory without axes | [dataviz/inline-sparkline-trend/index.md](dataviz/inline-sparkline-trend/index.md) |
| **Stacked & Grouped Bar Chart** | Categorical magnitude & part-to-whole comparison | [dataviz/stacked-and-grouped-bar-chart/index.md](dataviz/stacked-and-grouped-bar-chart/index.md) |
| **Multi-Series Area & Line Chart** | Continuous multi-series trends & cumulative volume | [dataviz/multi-series-area-line-chart/index.md](dataviz/multi-series-area-line-chart/index.md) |
| **Donut & Radial Gauge** | Part-to-whole proportions ($\le 5$ slices) & target progress | [dataviz/donut-and-radial-gauge/index.md](dataviz/donut-and-radial-gauge/index.md) |
| **Calendar & Matrix Heatmap** | 2D density & periodicity via CVD-safe color ramps | [dataviz/calendar-and-matrix-heatmap/index.md](dataviz/calendar-and-matrix-heatmap/index.md) |
| **Radar / Spider Capability Chart** | Multivariate profile balance across $4\text{–}8$ radial axes | [dataviz/radar-spider-capability-chart/index.md](dataviz/radar-spider-capability-chart/index.md) |
| **Sankey & Alluvial Flow** | Conserved flow magnitude across sequential stages | [dataviz/sankey-and-alluvial-flow/index.md](dataviz/sankey-and-alluvial-flow/index.md) |
| **Bullet Graph Target Tracker** | Compact linear target & qualitative band tracker | [dataviz/bullet-graph-target-tracker/index.md](dataviz/bullet-graph-target-tracker/index.md) |
| **Treemap Hierarchical Budget** | Squarified space-filling hierarchical part-to-whole | [dataviz/treemap-hierarchical-budget/index.md](dataviz/treemap-hierarchical-budget/index.md) |

---

## Grounded References & Standards
- **Financial Times**, *Visual Vocabulary* (Schwabish & Ribecca *Graphic Continuum*).
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception*, JASA.
- **Edward R. Tufte (1983/2006)**, *The Visual Display of Quantitative Information* & *Beautiful Evidence* (Sparklines).
- **Leland Wilkinson (1999/2005)**, *The Grammar of Graphics*.
- **Mark A. Harrower & Cynthia A. Brewer (2003)**, *ColorBrewer.org*.

## 3. Procedural Chart Selector
```text
function select_chart_archetype(intent):
  if intent == "comparison":   return "Bar_or_Bullet"
  if intent == "trend":        return "Line_or_Sparkline"
  if intent == "hierarchy":    return "Treemap"
  if intent == "cohort":       return "Triangular_Cohort_Heatmap"
  return "Scatter_or_Sankey"
```
