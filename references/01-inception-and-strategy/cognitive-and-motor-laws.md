# Cognitive and Motor Laws (Quantitative Bounds)

Human perception and motor control impose strict mathematical bounds on interface geometry and choice architecture.

---

## 1. Motor Control: Fitts's Law (Fitts 1954; MacKenzie 1992 Shannon Formulation)

In HCI, **MacKenzie (1992)** established the **Shannon formulation** for movement time $T$ to a target of width $W$ at distance $D$:

$$T = a + b \cdot \log_2\left(\frac{D}{W} + 1\right)$$

Where $\text{ID} = \log_2(D/W + 1)$ is the **Index of Difficulty** (in bits). Unlike Fitts's original $\log_2(2D/W)$, the Shannon formulation guarantees $\text{ID} \ge 0$ for all $D, W > 0$ and provides a superior empirical fit.

### Design Invariants
- **Maximize $W$** for primary actions: Minimum touch target $W \times H \ge 44 \times 44\text{ dp}$ (WCAG 2.2 SC 2.5.8 absolute floor: $24 \times 24\text{ px}$).
- **Minimize $D$** for sequential actions: Place confirmation CTAs adjacent to the user's current focal point.
- **Maximize $D$** for destructive actions: Separate `Delete` / `Cancel` from `Save` / `Confirm` so overshoot cannot hit them.

---

## 2. Decision Latency: Hick–Hyman Law (Hick 1952; Hyman 1953)

Decision time $T$ scales logarithmically with the number of equally probable choices $n$:

$$T = b \cdot \log_2(n + 1)$$

For unequal probabilities $p_i$ (Hyman's information-theoretic entropy form):

$$T = b \cdot \sum_{i=1}^{n} p_i \log_2\left(\frac{1}{p_i} + 1\right)$$

### Design Invariants
- **Top-level navigation**: Bound $n \le 7$ (optimal $n \in [4, 6]$).
- **Pricing tiers / Plan selectors**: Bound $n \in [2, 4]$; highlight 1 recommended default to collapse effective entropy.
- **Progressive Disclosure**: Move secondary options ($p_i < 0.1$) into secondary drawers/menus so primary $n$ stays small.

---

## 3. Working Memory: Cowan (2001) & Chunking

While Miller (1956) proposed $7 \pm 2$, **Cowan (2001)** (*The Magical Number 4 in Short-Term Memory*) demonstrated that true unrehearsed working-memory capacity is **$4 \pm 1$ chunks**.

```text
if item_count(group) > 5:
  partition items into k subgroups where 3 <= size(subgroup) <= 4
  separate subgroups by whitespace >= 2 * intra_item_gap
```

---

## 4. Complexity Conservation & Familiarity

- **Tesler's Law**: $C_{\text{total}} = C_{\text{system}} + C_{\text{user}}$. Absorb complexity into system defaults and auto-formatting rather than deleting capability.
- **Jakob's Law**: Deviation from standard mental models incurs a learning tax $\Delta T_{\text{learn}}$. Only deviate when utility gain $\Delta U \gg \Delta T_{\text{learn}}$.

---

## 5. Response Time Thresholds (Doherty & Thadani 1982; Nielsen 1993)

- **$\le 0.1\text{ s}$ ($100\text{ ms}$, Nielsen 1993)**: Perceived as instantaneous direct manipulation (no spinner needed).
- **$< 0.4\text{ s}$ ($400\text{ ms}$, Doherty & Thadani 1982, IBM)**: **Doherty Threshold**—maintains continuous user flow state.
- **$\le 1.0\text{ s}$ (Nielsen 1993)**: User's flow of thought stays uninterrupted, though delay is noticed.
- **$> 10.0\text{ s}$ (Nielsen 1993)**: Attention limit exceeded; requires explicit progress bar and percentage/ETA feedback.

## Grounded References & Standards
- **Paul Fitts (1954)** & **I. Scott MacKenzie (1992)**, *Fitts's Law* (Shannon formulation $\text{ID} = \log_2(D/W + 1)$).
- **W. E. Hick (1952)** & **R. Hyman (1953)**, *Hick–Hyman Law*.
- **Nelson Cowan (2001)**, *The Magical Number 4 in Short-Term Memory* ($4 \pm 1$ chunks).
- **Walter J. Doherty & Ahrvind J. Thadani (1982, IBM)** ($< 400\text{ ms}$) & **Jakob Nielsen (1993)** ($0.1\text{ s} / 1.0\text{ s} / 10\text{ s}$).
