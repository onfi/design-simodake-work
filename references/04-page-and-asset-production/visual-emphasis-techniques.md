# Visual Emphasis Techniques (Index)

Apply controlled visual emphasis so focal elements stand out through layered contrast, elevation, and spatial isolation rather than jarring border clutter. **Read the corresponding Tier-2 deep-dive file** under `emphasis/`.

---

## Master Selection Index

| Technique Family | Concrete Patterns | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Card & Tier Spotlights** | Tonal shift, elevation lift, gradient/accent border, column spotlight, price de-emphasis | Highlighting a recommended pricing plan, hero card, or featured tier | [emphasis/card-and-tier-spotlights/index.md](emphasis/card-and-tier-spotlights/index.md) |
| **Badges, Ribbons & Callouts** | Floating top-border pill, corner ribbon, inline callout, contrast-inversion band, whitespace isolation | Signaling "Most Popular", "New", warnings, or isolating a key CTA band | [emphasis/badges-ribbons-and-callouts/index.md](emphasis/badges-ribbons-and-callouts/index.md) |
| **Typography & Gaze Highlights** | Marker/underline highlight, gradient-clipped display, directional arrows/annotations, Z-axis overlap | Drawing the eye to a key phrase in headlines or guiding flow between steps | [emphasis/typography-and-gaze-highlights/index.md](emphasis/typography-and-gaze-highlights/index.md) |
| **Floating Pill Status Badge** | Capsule pill straddling top card border | Signaling "Most Popular", "New", or "Beta" without consuming internal card height | [emphasis/floating-pill-status-badge/index.md](emphasis/floating-pill-status-badge/index.md) |
| **Corner Diagonal Ribbon** | Rotated 45-degree corner band inside clipped card | Denoting featured, promotional, or limited-edition status on cards | [emphasis/corner-diagonal-ribbon/index.md](emphasis/corner-diagonal-ribbon/index.md) |
| **Marker Pen Text Highlight** | Translucent skewed background swatch behind key phrase | Highlighting a focal phrase in headlines without altering line height | [emphasis/marker-pen-text-highlight/index.md](emphasis/marker-pen-text-highlight/index.md) |
| **Animated Underline Draw** | Left-to-right animated baseline stroke | Drawing attention to interactive links or key phrases on hover/focus | [emphasis/animated-underline-draw/index.md](emphasis/animated-underline-draw/index.md) |
| **Hand-Drawn Circle & Arrow Callout** | Organic vector loop or curved Bezier arrow with label | Guiding user gaze directly toward a primary CTA or form control | [emphasis/hand-drawn-circle-and-arrow-callout/index.md](emphasis/hand-drawn-circle-and-arrow-callout/index.md) |
| **Radial Spotlight Hover Glow** | Pointer-tracked radial luminance gradient on card surface | Illuminating interactive card borders and depth on hover | [emphasis/radial-spotlight-hover-glow/index.md](emphasis/radial-spotlight-hover-glow/index.md) |
| **Contrast Inversion Section Band** | Full-bleed inverted polarity band | Creating a visual pause to anchor a primary conversion or announcement block | [emphasis/contrast-inversion-section-band/index.md](emphasis/contrast-inversion-section-band/index.md) |
| **Whitespace Isolation Pedestal** | Generous surrounding negative space without borders | Elevating a hero headline, artifact, or single CTA through spatial isolation | [emphasis/whitespace-isolation-pedestal/index.md](emphasis/whitespace-isolation-pedestal/index.md) |
| **Live Pulse Indicator Dot** | Solid status dot with expanding concentric ring | Communicating real-time activity ("Live", "Online", "Syncing") | [emphasis/live-pulse-indicator-dot/index.md](emphasis/live-pulse-indicator-dot/index.md) |
| **Odometer Counter Stat Reveal** | Eased count-up animation with tabular numerals | Revealing key numeric metrics on scroll without layout shift | [emphasis/odometer-counter-stat-reveal/index.md](emphasis/odometer-counter-stat-reveal/index.md) |
| **Accent Left Border Callout Box** | Thick leading-edge accent bar with tinted surface | Framing notes, warnings, or key takeaways without heavy boxing | [emphasis/accent-left-border-callout-box/index.md](emphasis/accent-left-border-callout-box/index.md) |
| **Numbered Step Circlet Anchor** | Circular numeral badge with optional linking rail | Anchoring sequential steps or process milestones | [emphasis/numbered-step-circlet-anchor/index.md](emphasis/numbered-step-circlet-anchor/index.md) |
| **Tier Recommended Elevated Frame** | Higher elevation, accent border, and subtle scale lift | Distinguishing a recommended pricing tier from sibling cards | [emphasis/tier-recommended-elevated-frame/index.md](emphasis/tier-recommended-elevated-frame/index.md) |

---

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (size/weight/color hierarchy, tonal shift, subtraction).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ text legibility on highlighted surfaces).

## Procedural Emphasis Budget
- Cap high-salience focal anchors at $\le 1$ per viewport ($W_{\text{focal}} \ge 1.5\,W_{\text{sibling}}$).
```text
function apply_emphasis(cards, featured_idx):
  for i, c in enumerate(cards):
    if i == featured_idx: set_elevation(c, 3); set_tint(c, "primary_container")
    else:                 set_elevation(c, 1); set_tint(c, "surface")
```
