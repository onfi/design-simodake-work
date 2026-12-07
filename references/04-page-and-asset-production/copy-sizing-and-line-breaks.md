# Copy Sizing, Line Breaks, and Font-Size Slot Mapping

Concrete character budgets, natural Japanese *bunsetsu* (文節) line-break rules, and modular font-size assignments for every UI slot.

---

## 1. Character Budgets & Font-Size Slot Mapping ($f_n = f_0 \cdot r^n$, $f_0 = 16\text{ px}$)

| UI Slot | Latin Budget | CJK Budget | Scale Step $n$ | Leading / Wrap Rule |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Headline** | $6 - 12\text{ words}$ | $\le 25\text{ chars}$ | $f_4 - f_5$ ($32-56\text{ px}$) | `1.12–1.20` / `balance` |
| **Hero Subheadline** | $15 - 25\text{ words}$ | $35 - 60\text{ chars}$ | $f_1$ ($18-20\text{ px}$) | `1.60` / `pretty` |
| **Section Heading (H2)** | $3 - 7\text{ words}$ | $\le 18\text{ chars}$ | $f_2 - f_3$ ($24-32\text{ px}$) | `1.25` / `balance` |
| **Card Title (H3)** | $2 - 5\text{ words}$ | $\le 14\text{ chars}$ | $f_1$ ($18-20\text{ px}$) | `1.30` / single line ideal |
| **Card / Body Copy** | $45 - 75\text{ ch}$ / line | $30 - 40\text{ chars}$ / line | $f_0$ ($16\text{ px}$) | `1.60–1.75` (CJK) |
| **Primary CTA Button** | $2 - 4\text{ words}$ | $6 - 14\text{ chars}$ | $f_{-1} - f_0$ ($14-16\text{ px}$) | `nowrap` (never wrap) |
| **Nav Item / Badge** | $1 - 2\text{ words}$ | $2 - 7\text{ chars}$ | $f_{-2} - f_{-1}$ ($12-14\text{ px}$) | `nowrap` |

---

## 2. Japanese *Bunsetsu* (文節) Line-Break Rules (BudouX & JLREQ)
- **Never Split Tightly Bound *Bunsetsu***: In Japanese UI headlines and buttons, forcing a hard character-count break strands particles (`を`, `に`, `が`) or splits compound nouns.
- **Natural Semantic Chunking**: Segment Japanese headlines at *bunsetsu* boundaries using **Google BudouX** (or `<wbr>` / `word-break: auto-phrase`) so lines wrap at natural cognitive pauses.
- **Kinsoku Shori**: Enforce W3C JLREQ line-start/line-end punctuation prohibitions (`、`, `。`, `「`, `」`).

## Grounded References & Standards
- **Google**, *BudouX* (machine-learning *bunsetsu* line-break organizer for CJK).
- **W3C**, *JLREQ: Requirements for Japanese Text Layout* (*kinsoku shori*, *yakumono*).
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (45–75 ch measure).

## 3. Procedural Slot-Fit & *Bunsetsu* Wrapping
```text
function fit_copy_to_slot(text, slot_max_chars, is_cjk):
  chunks = segment_bunsetsu_budoux(text) if is_cjk else split_words(text)
  assert count_chars_or_words(text) <= slot_max_chars
  return join_with_non_breaking_chunks(chunks)
```
