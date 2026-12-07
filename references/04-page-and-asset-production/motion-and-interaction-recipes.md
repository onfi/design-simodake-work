# Motion & Interaction Recipes

`@references/04-page-and-asset-production/motion-and-interaction-recipes(motion, interaction, scroll, spring, accessibility)`

## Intent & Definition
Index and composition guide for all 28 motion and interaction patterns under `motion-and-interaction/`. Use these recipes to pair compositor-friendly transforms, damped spring physics, and `prefers-reduced-motion` fallbacks.

## Formula & Procedural Algorithm
Compositor-safe motion targets $T(t) = \text{translate3d}(x(t), y(t), 0)\,\text{scale}(s(t))$ with damped spring integration $a = \frac{-k(x - x_{\text{target}}) - c v}{m}$ and reduced-motion override $\Delta \vec{x} \to \vec{0}$.

```text
if prefers_reduced_motion:
  disable spatial parallax, loops, and 3D tilt
  use brief opacity-only transitions
else:
  drive scroll-linked effects via compositor transforms
  drive interactive state changes via damped spring solver
```

## Technique Catalog
1. [Scroll-Linked Parallax Depth](./motion-and-interaction/scroll-linked-parallax-depth/index.md) — Maps normalized viewport scroll progress to differential vertical or horizontal layer translations, creating an illusion of multi-plane spatial depth without triggering layout recalculation.
2. [Pinned Scroll Narrative Scrub](./motion-and-interaction/pinned-scroll-narrative-scrub/index.md) — Pins a visual stage within the viewport while vertical scroll distance drives a continuous, reversible keyframe timeline across narrative beats.
3. [Clip-Path Mask Reveal](./motion-and-interaction/clip-path-mask-reveal/index.md) — Reveals media or typographic blocks by animating a geometric `clip-path` inset or polygon boundary from a collapsed state to full visibility.
4. [Staggered Cascade Entrance](./motion-and-interaction/staggered-cascade-entrance/index.md) — Sequences a group of sibling elements into view by applying an incremental time delay per item index, establishing visual hierarchy and directional flow.
5. [Infinite Kinetic Marquee](./motion-and-interaction/infinite-kinetic-marquee/index.md) — Translates duplicated content tracks continuously along a horizontal or vertical axis, resetting seamlessly at the half-track boundary for an uninterrupted loop.
6. [Spring Physics Micro-Interaction](./motion-and-interaction/spring-physics-micro-interaction/index.md) — Drives interactive state changes (toggles, presses, snaps) using a second-order damped spring solver rather than fixed-duration Bézier curves, preserving velocity across interruptions.
7. [Magnetic Pointer Button](./motion-and-interaction/magnetic-pointer-button/index.md) — Subtly pulls an interactive control toward the pointer cursor when within a defined activation radius, then springs it back to center upon pointer exit.
8. [Custom Contextual Cursor](./motion-and-interaction/custom-contextual-cursor/index.md) — Renders a lightweight overlay reticle that smoothly interpolates toward the native pointer position and morphs scale or label based on hovered interactive targets.
9. [Shared-Element View Transition](./motion-and-interaction/shared-element-view-transition/index.md) — Continuously morphs a shared UI element (such as a thumbnail or title) from its origin bounding box in one view to its destination bounding box in the next view.
10. [Page Curtain Wipe Transition](./motion-and-interaction/page-curtain-wipe-transition/index.md) — Sweeps an opaque or tinted full-viewport curtain across the screen during route changes, masking DOM swap latency before revealing the incoming view.
11. [Kinetic Text Split-Line Reveal](./motion-and-interaction/kinetic-text-split-line-reveal/index.md) — Splits display typography into wrapped line containers with `overflow: hidden` and translates each line upward from below its baseline mask.
12. [Hover Card 3D Tilt & Glare](./motion-and-interaction/hover-card-3d-tilt-glare/index.md) — Tilts a card in 3D space toward or away from the pointer based on normalized local coordinates, paired with a radial specular highlight that tracks the cursor.
13. [Scroll Progress Reading Bar](./motion-and-interaction/scroll-progress-reading-bar/index.md) — Displays a thin, fixed progress bar along the viewport edge whose horizontal scale maps directly to the reader's position within an article or page.
14. [Horizontal Scroll Hijack Track](./motion-and-interaction/horizontal-scroll-hijack-track/index.md) — Translates a wide horizontal gallery track laterally in response to vertical page scrolling while the gallery stage remains pinned in the viewport.
15. [Smooth Inertia Scroll Damping](./motion-and-interaction/smooth-inertia-scroll-damping/index.md) — Applies exponential damping to native or virtual scroll deltas so rapid wheel or trackpad inputs glide smoothly to rest without abrupt stops.
16. [Morphing SVG Path Transition](./motion-and-interaction/morphing-svg-path-transition/index.md) — Interpolates between two SVG `<path>` `d` strings with matching command structures and vertex counts to smoothly morph icons or decorative shapes.
17. [Skeleton Shimmer Loading Wave](./motion-and-interaction/skeleton-shimmer-loading-wave/index.md) — Sweeps a low-contrast specular gradient across placeholder shapes to communicate active loading without layout shift.
18. [Drag-and-Reorder Spring Snap](./motion-and-interaction/drag-and-reorder-spring-snap/index.md) — Allows users to grab and drag list or grid items while neighboring items smoothly spring into their swapped slots based on bounding-box midpoints.
19. [Accordion Height Spring Collapse](./motion-and-interaction/accordion-height-spring-collapse/index.md) — Expands and collapses disclosure panels smoothly between `0` and `auto` intrinsic height using CSS Grid row-track interpolation or `interpolate-size`.
20. [Reduced Motion Graceful Fallback](./motion-and-interaction/reduced-motion-graceful-fallback/index.md) — Detects the user's OS-level reduced-motion preference and replaces spatial translations, parallax, and continuous loops with instant state changes or gentle opacity cross-fades.
21. [Jitter Frame Title Sequence](./motion-and-interaction/jitter-frame-title-sequence/index.md) — Cycles display typography or title lockups through discrete, quantized micro-offsets and slight rotational perturbations at a fixed low frame rate to evoke hand-inked animation cels or physical print registration jitter.
22. [Variable Font Continuous Morph](./motion-and-interaction/variable-font-continuous-morph/index.md) — Continuously interpolates OpenType variable font variation axes in response to time, scroll progress, or pointer proximity without swapping font files or triggering text reflow shocks.
23. [CRT Scanline Flicker Pulse](./motion-and-interaction/crt-scanline-flicker-pulse/index.md) — Simulates cathode-ray tube phosphor persistence and horizontal scanline sweeps over a visual container using a composite-only repeating-gradient overlay and bounded low-amplitude opacity modulation.
24. [Glitch Slice Horizontal Tear](./motion-and-interaction/glitch-slice-horizontal-tear/index.md) — Briefly fractures a visual or typographic element into horizontal `clip-path` bands that displace laterally in opposite directions with optional channel separation.
25. [Poster Radial Kinetic Burst](./motion-and-interaction/poster-radial-kinetic-burst/index.md) — Radiates surrounding graphic badges, callout chips, or typographic rays outward along polar vectors from a central focal anchor on entrance or interaction.
26. [Retro Marquee Ticker Scroll](./motion-and-interaction/retro-marquee-ticker-scroll/index.md) — Drives a continuous or discretely stepped broadcast-style information strip across a bordered ticker bar with crisp delimiter tokens and optional pixel quantization.
27. [Stepped Stop-Motion Frame Snap](./motion-and-interaction/stepped-stop-motion-frame-snap/index.md) — Replaces smooth continuous interpolation on state transitions or sprite sequences with a quantized `steps()` timing function for a tactile stop-motion cadence.
28. [Glossy Aero Ripple Hover](./motion-and-interaction/glossy-aero-ripple-hover/index.md) — Projects a translucent radial specular highlight and expanding concentric ripple ring from the pointer entry coordinate across glossy, glass-like surfaces on hover or press.

## Grounded References & Standards
- W3C Scroll-driven Animations Module Level 1.
- W3C CSS View Transitions Module Level 1.
- W3C Media Queries Level 5 (`prefers-reduced-motion`) & WCAG 2.2 SC 2.2.2 / 2.3.3.
