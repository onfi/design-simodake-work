# Definition of Visual Beauty for SVG Marks (One-Shot Production Guide)

> **Usage Note**: This document defines **what visual beauty is** for SVG marks (and what disqualifies amateur output). Use any generation method (procedural math, `image-generator` exploration + clean vectorization, or hand-crafted Béziers) that satisfies all 6 pillars below.

## 1. Unified Form & Subtractive Unity (構造的統合)
- **No Auto-Shape Stacking**: Never merely place primitive circles/ovals next to or on top of each other. Every part must interlock, carve, or share a unified silhouette and negative-space geometry.
- **Monochrome Silhouette Litmus Test**: The mark must be unmistakably balanced and legible in **1-color pure black** before any color is applied.

## 2. Visual Tension & Contrast (緊張感と対比)
- Uniformly blobby, evenly rounded shapes feel slack. Beauty emerges from deliberate contrast: **sharp vertex vs. taut curve**, **solid mass vs. razor-clean negative-space cut**, **bold primary weight vs. crisp breathing gap**.

## 3. Curvature Tension & $G^2$ Continuity (曲率の張りと連続性)
- Eliminate $G^1$ curvature-jump "pinches" and flabby inflections; use taut monotonic curvature, Lamé superellipses ($\left|\frac{x}{a}\right|^n + \left|\frac{y}{b}\right|^n = 1,\ n \in [2.6, 4.5]$), or clothoids ($\kappa(s) = s/a^2$).

## 4. Gaussian-Blurred Visual Mass & Chromatic Ratio (ガウス質量分布と色面積比)
- Under Gaussian blur $G_\sigma$ ($\sigma \in [0.06\,W, 0.12\,W]$), the mark must cohere into a single balanced tonal mass with visual center of mass $(\bar{x}, \bar{y})$ within $\pm 3\%$ of the optical center $(0.50\,W,\ 0.485\,H)$:
  $$w(x,y) = (1 - L_{\text{oklch}}) + 0.35\,C_{\text{oklch}}, \quad (\bar{x}, \bar{y}) = \frac{\sum (x,y)\,w(x,y)}{\sum w(x,y)}$$
- Maintain intentional area ratios (e.g., Dominant : Accent : Negative Space $\approx 60:20:20$).

## 5. Birkhoff Aesthetic Measure ($M = O/C$) & Controlled Perturbation
- **Birkhoff (1933)**: $M = \frac{O}{C}$ — maximize structural **Order** $O$ while keeping **Complexity** $C$ minimal.
- Introduce **one** deliberate seeded asymmetry/perturbation ($\epsilon \in [0.02, 0.08]$) so the mark feels alive rather than sterile.

## 6. Semantic Inevitability (意味の必然性)
- Form, tension, and perturbation must tie to a **1-sentence brand meaning** where the viewer feels *"of course it has this exact shape."*

## Disqualifying Anti-Patterns (Reject Immediately)
1. **Auto-Shape Stacking**: Separate primitives merely touching or sitting side-by-side without shared negative-space tension.
2. **Slack / Blobby Curves**: Unmotivated waviness or $G^1$ corner pinches.
3. **Color-Dependent Readability**: Shapes that collapse into an unreadable blob in 1-color monochrome or at `16×16px`.

```text
function verify_svg_beauty(svg_mark, meaning, W = 64):
  assert is_unified_in_monochrome(svg_mark) and not has_auto_shape_stacking(svg_mark)
  assert has_sharp_vs_taut_tension(svg_mark) and min_gap_at_16px(svg_mark) >= 1.5
  blurred = gaussian_blur(rasterize(svg_mark), sigma = 0.08 * W)
  com_x, com_y = compute_visual_center_of_mass(blurred)
  assert abs(com_x - 0.50 * W) <= 0.03 * W and abs(com_y - 0.485 * W) <= 0.03 * W
  assert len(meaning) > 0
  return true
```

## Grounded References & Standards
- **George David Birkhoff (1933)**, *Aesthetic Measure* ($M = O / C$).
- **Gabriel Lamé (1818)**, *Superellipse* & **Leonhard Euler / Marie Alfred Cornu**, *Euler Spiral (Clothoid)* ($G^2$ curvature continuity).
- **Paul Rand**, *Design, Form, and Chaos* & **Sagi Haviv**, *Appropriate, Memorable, Simple*.
