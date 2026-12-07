# Global Shell and Framing Archetypes (Header, Footer & Master Pages)

Lock the persistent **Global Shell** that frames every page (Web) or spread (Print) before designing individual page bodies.

---

## 1. Web Global Header Archetypes

| Archetype | Structure & Alignment | Optimal Nav $n$ | Best Suited For |
| :--- | :--- | :--- | :--- |
| **Minimal Inline Bar** | Brand left + $n$ links right + 1 primary action | $3 - 5$ | Showcases, portfolios, editorial sites |
| **Utility + Search Header** | Brand + nav links + `Cmd+K` search trigger + GitHub/Auth | $4 - 6$ | Developer tools, docs hubs, SaaS |
| **Swiss Hairline Header** | Full-width $1\text{ px}$ bottom border + exposed column dividers | $3 - 6$ | Design/architecture studios, technical brands |
| **Floating Pill / Glass Bar** | Detached rounded container ($r = 9999\text{ px}$), backdrop blur $\sigma \ge 12\text{ px}$ | $3 - 5$ | Modern product showcases, interactive LPs |
| **App Rail + Topbar** | Collapsible left icon/nav rail ($W \in [64, 240]\text{ px}$) + utility topbar | $5 - 7$ | Operational dashboards, multi-tool SaaS |
| **Editorial Masthead** | Centered brand wordmark above a thin horizontal nav bar | $4 - 6$ | Publications, magazines, luxury commerce |

- **Height & Sticky Invariant**: Keep header height $H_{\text{header}} \in [56, 72]\text{ px}$; if sticky, occupy $\le 10\%$ of $720\text{ px}$ viewport height.

---

## 2. Web Global Footer Archetypes

| Archetype | Structure | Optimal Use Case |
| :--- | :--- | :--- |
| **Compact Single-Row** | Copyright + $3 - 5$ flat links + social/GitHub | Single-purpose LPs, minimalist showcases |
| **Structured Multi-Column** | Brand summary ($35\%$) + $2 - 4$ link columns + legal/locale bar | Multi-page sites, SaaS, documentation |
| **Swiss Colophon Grid** | Exposed hairline cells with version/meta/license/links | Design systems, technical publications |
| **CTA-Anchored Footer** | High-contrast pre-footer conversion band + compact legal row | Marketing sites, product launches |

---

## 3. Print Master Page Framing

- **Running Header & Folio**: Consistent top/bottom margin anchors ($y_{\text{folio}}$), page number aligned to outer fore-edge, chapter/section title on verso/recto.
- **Global Margin System**: Lock inner (spine), outer, top, and bottom margins globally across all spreads before placing per-page content layouts.

## 4. Procedural Shell Framing Check
```text
function validate_global_shell(header_H, viewport_H = 720, nav_count, is_sticky):
  assert 56 <= header_H <= 72
  assert 3 <= nav_count <= 7
  if is_sticky: assert header_H <= 0.10 * viewport_H
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* & **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Jan Tschichold**, *The Form of the Book* (Master Page margins & running headers).
