# Logo Divergence & 16px Stress-Test Protocol

## 1. Phase 3 Logo Proposal Mix (5–6 Proposals)
Present **5–6 distinct logo concepts**: **3 mainstream/approachable** marks and **2–3 bold/distinctive** marks, each rendered in **5 contexts**:
1. Light Surface Lockup (`mark + wordmark`)
2. Dark Surface Lockup
3. Pure Monochrome (1-color black/white)
4. **16×16px Favicon "Blob Test"**
5. Live Header Context

## 2. 16×16px "Blob Test" & Responsive Simplification
At $16 \times 16\text{ px}$, any gap $g_{\text{inner}} < 1.5\text{ px}$ or stroke $w < 1.2\text{ px}$ collapses into an unreadable blob. Simplify micro-variants by boosting negative space and dropping fine inner details.

$$g_{\text{inner}}(16\text{ px}) \ge 1.5\text{ px}, \quad w_{\text{stroke}}(16\text{ px}) \ge 1.2\text{ px}$$

```text
function stress_test_logo(svg_mark):
  for ctx in ["light", "dark", "monochrome", "favicon_16px", "header_lockup"]:
    if ctx == "favicon_16px":
      assert min_inner_gap_at_16px(svg_mark) >= 1.5
    render_preview(svg_mark, ctx)
```

## Grounded References & Standards
- **Sagi Haviv (Chermayeff & Geismar & Haviv)**, *Appropriate, Memorable, Simple* logo litmus test.
- **W3C**, *HTML Living Standard* (`<link rel="icon" type="image/svg+xml">`).
