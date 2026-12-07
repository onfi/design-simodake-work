# Logo Archetypes and Geometric Construction (Index)

Select from the 7 canonical logo archetypes and **read its Tier-2 deep-dive file** under `logos/` to enforce geometric scalability across digital favicons and small print.

---

## Master Selection Index (7 Canonical Logo Archetypes)

| Family | Archetypes | Min Size (Web / Print) | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Typographic** | **Wordmark, Lettermark** | $64\text{ px} / 18\text{ mm}$ (Word) · $24\text{ px} / 8\text{ mm}$ (Letter) | Distinct short names ($4-9$ chars) or long multi-word acronyms | [logos/typographic-wordmark-lettermark.md](logos/typographic-wordmark-lettermark/index.md) |
| **Symbolic** | **Pictorial Mark, Abstract Mark** | $16\text{ px} / 6\text{ mm}$ | Established brands or global universal geometric identities | [logos/symbolic-pictorial-abstract.md](logos/symbolic-pictorial-abstract/index.md) |
| **Composite** | **Combination Mark, Emblem** | $80\text{ px} / 22\text{ mm}$ (Combo) · $48\text{ px} / 15\text{ mm}$ (Emblem) | New/growing brands needing separable mark+text, or heritage seals | [logos/composite-combination-emblem.md](logos/composite-combination-emblem/index.md) |
| **Character & Responsive** | **Mascot & Responsive Lockups** | $64\text{ px} / 20\text{ mm}$ | Consumer/community brands + multi-breakpoint lockup rules | [logos/mascot-and-responsive-lockups.md](logos/mascot-and-responsive-lockups/index.md) |
| **Monogram** | **Interlocking Grid** | $16\text{ px} / 6\text{ mm}$ | 2–3 initial glyphs united on a modular crossing grid | [logos/monogram-interlocking-grid.md](logos/monogram-interlocking-grid/index.md) |
| **Gestalt** | **Negative Space Figure-Ground** | $24\text{ px} / 8\text{ mm}$ | Dual-reading silhouette using figure-ground reversal | [logos/negative-space-figure-ground.md](logos/negative-space-figure-ground/index.md) |
| **Crest** | **Geometric Emblem Crest** | $48\text{ px} / 15\text{ mm}$ | Enclosed shield or seal for institutional authority | [logos/geometric-emblem-crest.md](logos/geometric-emblem-crest/index.md) |
| **Generative** | **Dynamic Generative Identity** | $24\text{ px} / 8\text{ mm}$ | Parametric mark mutating around an invariant core | [logos/dynamic-generative-identity.md](logos/dynamic-generative-identity/index.md) |
| **Kamon** | **Japanese Kamon Compass** | $16\text{ px} / 6\text{ mm}$ | Ruler-and-compass radial symmetry crest construction | [logos/japanese-kamon-compass-construction.md](logos/japanese-kamon-compass-construction/index.md) |
| **Wordmark** | **Optical Wordmark Kerning** | $64\text{ px} / 18\text{ mm}$ | Custom typographic wordmark with equalized void area | [logos/optical-wordmark-kerning-custom.md](logos/optical-wordmark-kerning-custom/index.md) |

---

## Grounded References & Standards
- **Paul Rand (1993)**, *Design, Form, and Chaos* (simplicity, memorability, and geometric reduction).
- **ISO 216**, physical print minimum legibility & clearspace scaling.

## Procedural Clearspace & Min-Size Check
```text
function validate_logo_spec(w_px, h_cap_px, clearspace_px, passes_monochrome):
  assert passes_monochrome == true
  assert clearspace_px >= 0.5 * h_cap_px
  assert w_px >= 16
```
