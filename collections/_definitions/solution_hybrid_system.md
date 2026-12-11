---
published: false
title: Solution of a Hybrid System
term: solution (of a hybrid system)
applies_to: hybrid systems
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ with the flow set $C$, the flow map $F$, the jump set $D$, and the jump map $G$:

      $$\begin{aligned} \dot{x} &\in F(x), & x &\in C, \\ x^{+} &\in G(x), & x &\in D. \end{aligned}$$

      A [hybrid arc](/dictionary/definitions/hybrid-arc) $\phi$ is a _solution_ of $\mathcal{H}$ if

      1. $\phi(0, 0) \in \closure{C} \cup D$,
      2. for every $j$ such that $I^j = \setdef{t \suchthat (t, j) \in \dom \phi}$ has nonempty [interior](/dictionary/definitions/interior), $\phi(t, j) \in C$ for every $t$ in the interior of $I^j$, and $\dot{\phi}(t, j) \in F\bigl(\phi(t, j)\bigr)$ for [almost every](/dictionary/definitions/almost-everywhere) $t \in I^j$, and
      3. for every $(t, j) \in \dom \phi$ such that $(t, j + 1) \in \dom \phi$, $\phi(t, j) \in D$ and $\phi(t, j + 1) \in G\bigl(\phi(t, j)\bigr)$.

      Condition 2 says that the solution flows in $C$ according to $F$, and condition 3 says that the solution jumps from $D$ according to $G$.
    caveat: |-
      Condition 2 requires $\phi(t, j) \in C$ only for $t$ in the interior of $I^j$, so an interval of flow can start or end on the boundary of $C$.
      For the same reason, condition 1 uses the [closure](/dictionary/definitions/closure) $\closure{C}$: a solution can start on the boundary of $C$ and flow into $C$.
properties:
  - |-
    A [hybrid system](/dictionary/definitions/hybrid-system) can have several solutions from the same initial state: where $C$ and $D$ overlap, a solution can either flow or jump, and a set-valued $F$ or $G$ allows several ways to flow or to jump.
  - |-
    If $\phi$ is a solution of $\mathcal{H}$, then the [restriction](/dictionary/definitions/restriction-of-function) of $\phi$ to $\dom \phi \cap \bigl([0, T] \times \setdef{0, 1, \dots, J}\bigr)$ is also a solution for every $(T, J) \in \dom \phi$.
    So solutions are usually studied through the [maximal solutions](/dictionary/definitions/maximal-solution), which cannot be extended.
  - |-
    _Existence:_ Suppose that $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions), and let $\xi \in C \cup D$.
    If $\xi \in D$, or if there is a [neighborhood](/dictionary/definitions/neighborhood) $U$ of $\xi$ such that

    $$F(x) \cap T_C(x) \neq \emptyset \quad \text{for every } x \in U \cap C,$$

    where $T_C(x)$ is the tangent cone of $C$ at $x$ (the [Bouligand tangent cone](/dictionary/definitions/contingent-cone)), then there is a nontrivial solution $\phi$ of $\mathcal{H}$ with $\phi(0, 0) = \xi$.
---
### Notation

Goebel, Sanfelice, and Teel write "solution to $\mathcal{H}$," and $\mathcal{S}_{\mathcal{H}}(K)$ for the set of maximal solutions $\phi$ of $\mathcal{H}$ with $\phi(0, 0) \in K$.

### Generalized solutions

Solutions in this sense can change completely under arbitrarily small [perturbations](/dictionary/definitions/perturbation) when the data $(C, F, D, G)$ do not satisfy the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions).
Generalized solutions, such as [Krasovskii solutions](/dictionary/definitions/krasovskii-solution) and [Hermes solutions](/dictionary/definitions/hermes-solution), include the limits of solutions under vanishing perturbations.
