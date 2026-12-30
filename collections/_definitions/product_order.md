---
published: false
title: Product Order
term: product order
applies_to: products of ordered sets
synonyms: [componentwise order, coordinatewise order]
levels:
  high-school:
    context: pairs of numbers
    text: |-
      Consider two pairs of [real numbers](/dictionary/definitions/real-number), $(x_1, y_1)$ and $(x_2, y_2)$.
      In the _product order_, $(x_1, y_1) \leq (x_2, y_2)$ if both of the following are true:

      1. $x_1 \leq x_2$, and
      2. $y_1 \leq y_2$.

      For example, $(1, 2) \leq (3, 4)$, but neither of the pairs $(1, 4)$ and $(3, 2)$ is less than or equal to the other.
  undergraduate:
    text: |-
      Consider [partially ordered sets](/dictionary/definitions/ordered-set) $X$ and $Y$.
      The _product order_ on $X \times Y$ is the [relation](/dictionary/definitions/relation) $\leq$ such that, for all $(x_1, y_1)$ and $(x_2, y_2)$ in $X \times Y$,

      $$(x_1, y_1) \leq (x_2, y_2) \quad \text{if and only if} \quad x_1 \leq x_2 \text{ and } y_1 \leq y_2.$$
  graduate:
    context: products of families
    text: |-
      Consider an [indexed family](/dictionary/definitions/indexed-family) $\family{X_i}_{i \in I}$ of [partially ordered sets](/dictionary/definitions/ordered-set).
      The _product order_ on the product $\prod_{i \in I} X_i$ is the [relation](/dictionary/definitions/relation) $\leq$ such that, for all $\family{x_i}_{i \in I}$ and $\family{y_i}_{i \in I}$ in the product,

      $$\family{x_i}_{i \in I} \leq \family{y_i}_{i \in I} \quad \text{if and only if} \quad x_i \leq y_i \text{ for every } i \in I.$$
properties:
  - |-
    The product order is a [partial order](/dictionary/definitions/ordered-set).
  - |-
    If $X$ and $Y$ each have at least two elements, then the product order on $X \times Y$ is not a [total order](/dictionary/definitions/totally-ordered-set).
  - |-
    If $(x_1, y_1) \leq (x_2, y_2)$ in the product order, then $(x_1, y_1) \leq (x_2, y_2)$ in the [lexicographic order](/dictionary/definitions/lexicographic-order).
  - |-
    If $X$ and $Y$ are [lattices](/dictionary/definitions/lattice-order-theory), then $X \times Y$ with the product order is a lattice such that

    $$\begin{aligned} (x_1, y_1) \vee (x_2, y_2) &= (x_1 \vee x_2, \, y_1 \vee y_2), \\ (x_1, y_1) \wedge (x_2, y_2) &= (x_1 \wedge x_2, \, y_1 \wedge y_2). \end{aligned}$$
---
### Strict inequality

In the product order, $(x_1, y_1) < (x_2, y_2)$ means that $(x_1, y_1) \leq (x_2, y_2)$ and $(x_1, y_1) \neq (x_2, y_2)$.
Therefore, only one component needs to be strictly smaller, as in $(1, 1) < (1, 2)$.

Some authors write $\vect{x} < \vect{y}$ for vectors in $\reals^n$ only if $x_i < y_i$ for every $i$, which is a stronger condition.

### Where the product order is used

- **Functions:** For functions $f$ and $g$ from a set $I$ to $\reals$, the product order is called the _pointwise order_.
  That is, $f \leq g$ if and only if $f(i) \leq g(i)$ for every $i \in I$.
- **Monotone systems:** The solutions of a [monotone system](/dictionary/definitions/monotone-system) on $\reals^n$ keep the product order of their initial states.
- **Several objectives:** If every choice in an [optimization problem](/dictionary/definitions/optimization-problem) has a vector of costs, then a choice is called _Pareto optimal_ if its vector of costs is a [minimal element](/dictionary/definitions/minimal-element) of the set of all possible vectors of costs, in the product order.
