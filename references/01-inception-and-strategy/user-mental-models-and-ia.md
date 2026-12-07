# User Mental Models and Information Architecture (IA)

Grounded in **Rosenfeld & Morville (1998)** (*Information Architecture for the World Wide Web*), **Kiger (1984)**, and **Larson & Czerwinski (1998, Microsoft Research)**.

---

## 1. Named IA Topologies (Rosenfeld & Morville, 1998)

| Topology | Graph Structure | Optimal Use Case | Traversal Cost |
| :--- | :--- | :--- | :--- |
| **Hierarchical Tree** | Root $\rightarrow$ Categories $\rightarrow$ Leaves | Corporate sites, documentation, SaaS settings | $O(\log_b N)$ where $b$ = breadth |
| **Database / Faceted** | Multi-attribute query over flat item set | E-commerce catalogs, job boards, directories | $O(k)$ filters applied |
| **Hypertext / Network** | Non-linear associative cross-links | Wikis, editorial essays (requires tree backbone) | Variable; high disorientation risk |
| **Hub-and-Spoke** | Central dashboard $\leftrightarrow$ isolated task flows | Banking, onboarding wizards, multi-tool apps | $O(1)$ to hub, $O(2)$ between spokes |
| **Linear / Sequential** | $v_1 \rightarrow v_2 \rightarrow \dots \rightarrow v_n$ | Checkout, sign-up, guided tutorials | $O(n)$ steps |

---

## 2. Breadth vs. Depth Optimization (Kiger 1984; Larson & Czerwinski 1998)

Given $N$ total nodes, branching factor $b$, and tree depth $d$:

$$N \approx \sum_{i=1}^{d} b^i$$

- **Kiger (1984)**: Empirical 64-item menu study proved **broad and shallow** structures yield faster search, fewer errors, and higher satisfaction than narrow, deep trees ($d \ge 4$).
- **Larson & Czerwinski (1998)**: Applied to web hypertext—extreme flatness can still cause *satisficing* overload; **medium-to-broad** ($b \in [5, 7]$, $d \le 3$) paired with strong **Information Scent** (unambiguous link labels) is optimal.
- **3-Click Heuristic**: Any high-priority node ($p_{\text{visit}} \ge 0.05$) should satisfy $\text{dist}(v_{\text{root}}, v_{\text{target}}) \le 3$.

---

## 3. Wayfinding Invariants & Tree Validation

Every node $v \in V$ must answer: (1) Where am I? (2) Where have I been? (3) Where can I go next?
```text
function validate_ia_tree(root, max_breadth = 7, max_depth = 3):
  for node in bfs(root):
    assert len(node.children) <= max_breadth
    if node.priority >= 0.05: assert node.depth <= max_depth
```

## Grounded References & Standards
- **Louis Rosenfeld & Peter Morville (1998)**, *Information Architecture for the World Wide Web*.
- **Glen Kiger (1984)**, *The depth/breadth trade-off in the design of menu-driven user interfaces*.
- **Kevin Larson & Mary Czerwinski (1998, Microsoft Research)**, *Web page design: implications of memory, structure and scent*.
