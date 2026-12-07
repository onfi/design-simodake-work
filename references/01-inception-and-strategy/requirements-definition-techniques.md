# Requirements Definition Techniques

When Discovery inputs are incomplete or the stakeholder delegates requirement drafting to the agent, apply these formal techniques to synthesize and validate a complete specification.

---

## 1. Framing & Scope Definition

| Technique | Formal Structure | Primary Purpose |
| :--- | :--- | :--- |
| **5W1H** | $(\text{Who}, \text{What}, \text{Why}, \text{Where}, \text{When}, \text{How})$ | Eliminate ambiguity in audience, medium, and context |
| **As-Is / To-Be** | $\Delta = \text{State}_{\text{To-Be}} - \text{State}_{\text{As-Is}}$ | Quantify the exact behavioral or aesthetic shift required |
| **Constraint Matrix** | Hard bounds: $(\text{Medium}, \text{Budget}, \text{Timeline}, \text{Compliance}, \text{Locale})$ | Prevent infeasible proposals in later phases |

---

## 2. Value & Priority Modeling

- **Jobs-to-be-Done (JTBD)**:
  $$\text{When } [\text{Situation}],\ \text{I want to } [\text{Motivation}],\ \text{so I can } [\text{Expected Outcome}].$$
- **Value Proposition Canvas**: Map `Customer Profile` $(\text{Jobs}, \text{Pains}, \text{Gains})$ $1:1$ onto `Value Map` $(\text{Products}, \text{Pain Relievers}, \text{Gain Creators})$.
- **MoSCoW Prioritization**: Partition requirements into **M**ust-have (gate blockers), **S**hould-have, **C**ould-have, and **W**on't-have (explicitly out of scope).

## 3. Procedural Requirement Synthesis
```text
function synthesize_requirements(raw_inputs):
  frame = extract_5W1H(raw_inputs)
  delta = compute_as_is_to_be(raw_inputs)
  jtbds = [format_jtbd(s, m, o) for (s, m, o) in raw_inputs.goals]
  moscow = partition_moscow(jtbds, raw_inputs.constraints)
  assert len(moscow.must) >= 1 and len(moscow.must) <= 7
  return { frame, delta, jtbds, moscow }
```

## Grounded References & Standards
- **Clayton Christensen**, *Jobs-to-be-Done (JTBD)*.
- **Alexander Osterwalder**, *Value Proposition Design*.
- **Dai Clegg (DSDM)**, *MoSCoW Prioritization*.
