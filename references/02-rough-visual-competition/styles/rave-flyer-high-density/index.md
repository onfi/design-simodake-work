# Style Deep-Dive: Rave Flyer High-Density

`@references/02-rough-visual-competition/styles/rave-flyer-high-density(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.08, Radius: 4px, Border: 2px neon-glow, Shadow: 0px, Chroma: 0.35, TypeRatio: 1.778, Media: 0.60, Motion: 0.75)`
- Hyper-dense nocturnal club flyer aesthetic combining blacklight neon-on-void contrast, inflated chrome/3D bubble display lettering, radial starburst vectors, and packed multi-tier lineup metadata. Ideal for electronic music events, nightlife ticketing, and high-energy youth releases.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast`, `@references/03-detailed-style-definition/typography/chrome-inflated-3d-bubble-type`, `@references/03-detailed-style-definition/surfaces-and-elevation/neon-glow-border-emission`, `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill`, `@references/04-page-and-asset-production/vectors/acid-chrome-tribal-star-ornament`, `@references/04-page-and-asset-production/motion-and-interaction/poster-radial-kinetic-burst`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff2eb8`, `sub=#39ff14`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `70` | Minimum luminance contrast for packed lineup and venue metadata |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier for pill badges and flyer frames |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `polar` + `strip` (radial starburst center paired with packed stacked lineup micro-bands and footer strip): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=polar, partition_mode=dominant)`, `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill`. Visibility: `visible rule` (`2px` neon-glow borders and pill frames). |
| **Fill** | Dominant face is `void` (deep blacklight void); supporting faces are `pattern` (radial starburst vectors and tribal star ornaments), `solid field` (neon pill badges and venue footer strip), and `type only` (inflated chrome/3D bubble display and packed lineup metadata). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=rule_hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (chrome bubble title and packed lineup tiers over radial starbursts); Difference = `distinct` (high-chroma neon fills against deep void); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = deep void ground with central radial starburst focal anchor; Echo = neon glow and high-chroma accents recur across lineup tiers; Balance = `radial`; Depth order = chrome bubble title and lineup tiers sit above the radial starburst backdrop. |

## Formula & Procedural Algorithm
Information packing density $\rho_{\text{info}}$ arranges $M$ lineup tiers radially or in stacked micro-bands over a deep void canvas ($L^* \le 0.12$):
$$L^*_{\text{canvas}} \le 0.12, \quad C^*_{\text{neon}} \ge 0.28, \quad |L^c|_{\text{lineup}} \ge \text{contrast\_floor}$$

```text
function compose_rave_flyer(title, lineup_tiers, venue_info):
  fill_void_canvas(oklch(0.10, 0.02, 270))
  draw_radial_starburst(center = (0.5, 0.42), chroma = 0.34)
  render_chrome_bubble_title(title, bevel = true, glow = true)
  pack_lineup_tiers(lineup_tiers, min_apca = 70)
  render_venue_footer_strip(venue_info, tabular_nums = true, min_apca = 80)
```

## Grounded References & Standards
- **Nocturnal Club & Electronic Flyer Traditions**, *Blacklight Neon Contrast & High-Density Lineup Typography*.
- **W3C**, *WCAG 2.2 AA* (tabular numerals and contrast-checked venue/date strips; `prefers-reduced-motion` guard for radial bursts).
