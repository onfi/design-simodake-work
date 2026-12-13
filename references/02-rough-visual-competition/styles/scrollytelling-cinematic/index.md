# Style Deep-Dive: Scrollytelling Cinematic

`@references/02-rough-visual-competition/styles/scrollytelling-cinematic(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 12px, Border: 0px, Shadow: 16px, Chroma: 0.16, TypeRatio: 1.414, Media: 0.65, Motion: 0.90)`
- Turns scrolling into a choreographed narrative timeline ($t \in [0, 1]$) featuring **"One Signature Moment"**—synchronized scene transitions, sticky focal frames, and 60fps progress-driven reveals with full `prefers-reduced-motion` static fallback. Ideal for flagship product launches and interactive brand stories.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`, `@references/03-detailed-style-definition/typography/kinetic-animated-typography`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-layer-ambient-shadow`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/sticky-scrollytelling-chapter`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e5a93c`, `sub=#64748b`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast over media backdrops |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Corner radius multiplier for media frames |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` with full-bleed scene bands and `nest`ed sticky focal media frames (`12px` corners, `0px` borders); Visibility = `color-field edge` and `gap` (generous whitespace). Ratios via `@references/04-page-and-asset-production/layouts/sticky-scrollytelling-chapter` and the Phase 4 partition catalog. |
| **Fill** | Dominant face carries `photo` or motion-media backdrops; supporting sticky frames carry `photo` or `solid field` / `gradient` scrims for `type only` narrative captions governed by `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)`. `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (borderless `0px`-border media scenes) and `overlap` (sticky narrative captions and `16px`-shadowed focal frames over media backdrops). Difference = `distinct` (high-contrast narrative typography over darkened or scrimmed media backdrops). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = full-bleed media backdrop by area; sticky focal frame leads narrative attention. Echo, Balance: Not specified. Depth order = sticky focal frames (`16px` shadow) and narrative captions sit above the scrolling media backdrop. |

## Formula & Procedural Algorithm
Normalized scroll progress $t \in [0, 1]$ mapped to damped scene state:
$$t = \text{clamp}\left(0,\ \frac{y_{\text{scroll}} - y_{\text{start}}}{y_{\text{end}} - y_{\text{start}}},\ 1\right)$$

```text
function update_scrollytelling_scene(scroll_y, start_y, end_y, reduced_motion):
  if reduced_motion:
    return render_static_keyframe(t = 1.0)
  t = clamp(0.0, (scroll_y - start_y) / max(1, end_y - start_y), 1.0)
  return interpolate_scene(t, ease = "cubic_in_out")
```

## Grounded References & Standards
- **Awwwards SOTY & FWA (2024–2026)**, *Immersive Scrollytelling & "One Signature Moment"*.
- **W3C**, *CSS Scroll-Driven Animations* & `prefers-reduced-motion`.
