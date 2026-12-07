# Brand Positioning and 12 Brand Archetypes (Index)

Grounded in **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw: Building Extraordinary Brands Through the Power of Archetypes*, which organizes Jungian archetypes into a **Four-Quadrant Motivational Matrix** (**Stability**, **Mastery**, **Belonging**, **Independence**).

Select 1 Primary (and optional 1 Secondary) archetype, then **read its Tier-2 deep-dive file** under `brand-archetypes/`.

---

## 1. Brand Positioning & UVP Statement (Geoffrey Moore)

$$\text{For } [\text{Target Segment}]\ \text{who } [\text{Need/Pain}],\ [\text{Brand}]\ \text{is the } [\text{Category}]\ \text{that } [\text{Unique Value}]\ \text{unlike } [\text{Alternatives}].$$

---

## 2. Master Selection Index (Mark & Pearson 2001 Four-Quadrant Matrix)

| Quadrant (Core Motivation) | Archetypes | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Stability & Control** | **The Caregiver, The Ruler, The Creator** | Safety, institutional order, enduring craft & innovation | [caregiver](brand-archetypes/caregiver/index.md), [ruler](brand-archetypes/ruler/index.md), [creator](brand-archetypes/creator/index.md) |
| **Mastery & Risk** | **The Hero, The Outlaw, The Magician** | High performance, disruption, transformative vision | [hero](brand-archetypes/hero/index.md), [outlaw](brand-archetypes/outlaw/index.md), [magician](brand-archetypes/magician/index.md) |
| **Belonging & Enjoyment** | **The Everyman, The Jester, The Lover** | Community utility, playful delight, sensory beauty | [everyman](brand-archetypes/everyman/index.md), [jester](brand-archetypes/jester/index.md), [lover](brand-archetypes/lover/index.md) |
| **Independence & Fulfillment** | **The Innocent, The Explorer, The Sage** | Pure clarity, authentic discovery, analytical truth | [innocent](brand-archetypes/innocent/index.md), [explorer](brand-archetypes/explorer/index.md), [sage](brand-archetypes/sage/index.md) |

---

## 3. Verbal Identity & 4-Axis Tone Vector Blending

Lock **3 Messaging Pillars** (Claim + Proof) and a **4-Axis Tone Vector** $\vec{T} \in [1, 5]^4$ (`Formal`, `Serious`, `Technical`, `Bold`). When blending Primary ($\vec{T}_1$) and Secondary ($\vec{T}_2$) archetypes:
```text
function blend_tone_vector(T1, T2, alpha = 0.7):
  return [round(alpha * T1[i] + (1 - alpha) * T2[i], 1) for i in range(4)]
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* (Four-Quadrant Brand Archetypes).
- **Geoffrey Moore (1991)**, *Crossing the Chasm* (Value Positioning Statement).
