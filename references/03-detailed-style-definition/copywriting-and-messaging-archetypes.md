# Copywriting, Tone, and UX Messaging (Index)

Copy is structural material, never post-hoc placeholder text. Select the narrative, tone, and microcopy patterns below, then **read their Tier-2 deep-dive files** under `tone-and-copy/`.

---

## Master Selection Index (10 Tone & Copy Guides)

| Guide | Scope | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Persuasion Frameworks** | AIDA, PAS, BAB, 4Ps, Inverted Pyramid | Structuring hero sections, LPs, or editorial leads | [tone-and-copy/persuasion-frameworks.md](tone-and-copy/persuasion-frameworks/index.md) |
| **UX Microcopy & Errors** | Actionable CTAs, 3-part errors, empty states | Designing buttons, forms, onboarding, and recovery | [tone-and-copy/ux-microcopy-and-errors.md](tone-and-copy/ux-microcopy-and-errors/index.md) |
| **Tone Archetypes** | Authoritative, Conversational, Playful, Minimal, Technical | Calibrating voice to Phase 1 Brand Archetype & Tone Vector | [tone-and-copy/tone-archetypes.md](tone-and-copy/tone-archetypes/index.md) |
| **Readability & Scannability** | FKGL, CJK measure, F-pattern scanning anchors | Auditing reading friction and dense documentation | [tone-and-copy/readability-and-scannability.md](tone-and-copy/readability-and-scannability/index.md) |
| **Hero Headline Formulas** | 3-second value prop, outcome + mechanism | Writing above-the-fold H1 and subheadline copy | [tone-and-copy/hero-headline-value-prop-formulas.md](tone-and-copy/hero-headline-value-prop-formulas/index.md) |
| **CTA Action Microcopy** | Imperative verb + object + zero-risk reassurance | Eliminating vague button labels | [tone-and-copy/cta-action-verb-microcopy.md](tone-and-copy/cta-action-verb-microcopy/index.md) |
| **Empty & Zero-Data Copy** | First-run, cleared state, filter-mismatch recovery | Turning blank views into actionable next steps | [tone-and-copy/empty-state-and-zero-data-copy.md](tone-and-copy/empty-state-and-zero-data-copy/index.md) |
| **Onboarding Guidance** | Progressive checklists, skip-always-visible steps | Guiding first-run setup with low cognitive load | [tone-and-copy/onboarding-progressive-guidance.md](tone-and-copy/onboarding-progressive-guidance/index.md) |
| **Authoritative Technical** | Exact units, zero-fluff specs, no superlatives | Developer tools, infra, security, and fintech | [tone-and-copy/authoritative-technical-voice.md](tone-and-copy/authoritative-technical-voice/index.md) |
| **Warm Conversational** | Active second-person, natural cadence variance | Wellness, education, creative & craft brands | [tone-and-copy/warm-conversational-editorial-voice.md](tone-and-copy/warm-conversational-editorial-voice/index.md) |

---

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *How Users Read on the Web* (scannability, inverted pyramid, F-pattern).
- **Kincaid et al. (1975)**, *Flesch–Kincaid Grade Level (FKGL)*.
- **GOV.UK**, *Content Design: Planning, Writing and Managing Content*.

## Procedural Copy Selection
- Target readability $\text{FKGL} \le 8.0$ and scannability breaks every $80 - 120\text{ words}$ ($200 - 300\text{ CJK chars}$).
```text
function select_copy_system(brand_archetype, page_intent):
  tone = load_tone_archetype(brand_archetype)
  framework = "BAB" if page_intent == "workflow" else ("PAS" if page_intent == "pain" else "Inverted_Pyramid")
  return { tone, framework }
```
