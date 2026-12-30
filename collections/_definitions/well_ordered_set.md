---
published: false
title: Well-Ordered Set
term: well-ordered set
applies_to: sets
levels:
  undergraduate:
    text: |-
      A _well-ordered set_ is a [partially ordered set](/dictionary/definitions/ordered-set) $X$ such that every nonempty [subset](/dictionary/definitions/subset) of $X$ has a [minimum](/dictionary/definitions/minimum).
      That is, for every nonempty set $S \subseteq X$, there is an element $m \in S$ such that

      $$m \leq x \quad \text{for every } x \in S.$$
properties:
  - |-
    Every well-ordered set is [totally ordered](/dictionary/definitions/totally-ordered-set).
  - |-
    Every finite [totally ordered set](/dictionary/definitions/totally-ordered-set) is well-ordered.
  - |-
    Every [subset](/dictionary/definitions/subset) of a well-ordered set is well-ordered by the same relation.
  - |-
    A [totally ordered set](/dictionary/definitions/totally-ordered-set) is well-ordered if and only if it has no infinite strictly decreasing sequence $x_1 > x_2 > x_3 > \cdots$.
  - |-
    If an element $x$ of a well-ordered set is not the [maximum](/dictionary/definitions/maximum), then there is a smallest element greater than $x$, which is called the _successor_ of $x$.
---
The relation $\leq$ of a well-ordered set is called a _well-order_.

### Why every well-ordered set is totally ordered

For all elements $x$ and $y$ of a well-ordered set, the set $\setdef{x, y}$ has a [minimum](/dictionary/definitions/minimum).
If the minimum is $x$, then $x \leq y$, and if the minimum is $y$, then $y \leq x$.

Many authors define a well-ordered set as a [totally ordered set](/dictionary/definitions/totally-ordered-set) in which every nonempty [subset](/dictionary/definitions/subset) has a minimum.
This definition describes the same sets.

### Induction

The statement that the natural numbers are well-ordered is called the _well-ordering principle_.
See [this example](/dictionary/examples/leq-on-naturals).

Proofs by induction work in every well-ordered set $X$, not only for the natural numbers.
Suppose that a statement $P(x)$ about each element $x \in X$ satisfies the following condition: for every $x \in X$, if $P(y)$ is true for every $y < x$, then $P(x)$ is true.
Then, $P(x)$ is true for every $x \in X$.
Otherwise, the set of elements $x$ such that $P(x)$ is false would have a minimum $m$, but $P(y)$ would be true for every $y < m$, so $P(m)$ would be true.
This method of proof is called _transfinite induction_.

### The well-ordering theorem

For every set $X$, there is a relation $\leq$ on $X$ such that $X$ with $\leq$ is a well-ordered set.
This statement is called the _well-ordering theorem_, and it is equivalent to the axiom of choice.

For example, there is a well-order on $\reals$, but it is not the usual relation $\leq$.
See [this example](/dictionary/examples/leq-on-reals).

### Ordinal numbers

An [ordinal number](/dictionary/definitions/ordinal-number) describes the order of a well-ordered set, in the way that a [cardinal number](/dictionary/definitions/cardinal-number) describes the size of a set.
Two well-ordered sets $X$ and $Y$ have the same ordinal number if and only if there is a [bijective](/dictionary/definitions/bijective) function $f : X \to Y$ such that $x_1 \leq x_2$ if and only if $f(x_1) \leq f(x_2)$.
