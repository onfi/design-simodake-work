# Style Deep-Dive: Scrollytelling Cinematic

`@references/02-rough-visual-competition/styles/scrollytelling-cinematic(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 12px, Border: 0px, Shadow: 16px, Chroma: 0.16, TypeRatio: 1.414, Media: 0.65, Motion: 0.90)`
- Turns scrolling into a choreographed narrative timeline ($t \in [0, 1]$) featuring **"One Signature Moment"**—synchronized scene transitions, sticky focal frames, and 60fps progress-driven reveals with full `prefers-reduced-motion` static fallback. Ideal for flagship product launches and interactive brand stories.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast over media backdrops |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Corner radius multiplier for media frames |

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
