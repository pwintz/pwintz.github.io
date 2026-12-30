---
published: false
title: Limit Superior of a Sequence of Sets
term: limit superior (of a sequence of sets)
applies_to: sequences of sets
synonyms: [limit supremum of a sequence of sets, set-theoretic limit superior, '$\limsup_{n \to \infty} A_n$']
levels:
  undergraduate:
    context: set theory
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(A_n)$ of [sets](/dictionary/definitions/set).
      The _limit superior_ of $(A_n)$ is the set of all elements that are in $A_n$ for infinitely many $n$:

      $$\limsup_{n \to \infty} A_n = \bigcap_{n = 1}^{\infty} \bigcup_{k = n}^{\infty} A_k.$$

      That is, an element $x$ is in the limit superior if and only if, for every $n$, there is an [integer](/dictionary/definitions/integer) $k \geq n$ such that $x \in A_k$.
properties:
  - |-
    The limit superior contains the [limit inferior](/dictionary/definitions/liminf-sets):

    $$\liminf_{n \to \infty} A_n \subseteq \limsup_{n \to \infty} A_n.$$
  - |-
    If $A_1 \subseteq A_2 \subseteq \cdots$, then the limit superior is the [union](/dictionary/definitions/set-union) $\bigcup_n A_n$.
  - |-
    If $A_1 \supseteq A_2 \supseteq \cdots$, then the limit superior is the [intersection](/dictionary/definitions/set-intersection) $\bigcap_n A_n$.
  - |-
    If the sets $A_n$ are [subsets](/dictionary/definitions/subset) of a set $X$, then the [complement](/dictionary/definitions/complement-of-set) of the limit superior in $X$ is the [limit inferior](/dictionary/definitions/liminf-sets) of the complements:

    $$\Bigl(\limsup_{n \to \infty} A_n\Bigr)^c = \liminf_{n \to \infty} A_n^c.$$
  - |-
    The [indicator function](/dictionary/definitions/indicator-function) of the limit superior is the [limit superior](/dictionary/definitions/limsup) of the indicator functions.
    That is, for every $x$,

    $$\mathbf{1}_{\limsup A_n}(x) = \limsup_{n \to \infty} \mathbf{1}_{A_n}(x).$$
  - |-
    If every set $A_n$ is in a [σ-algebra](/dictionary/definitions/sigma-algebra) $\mathcal{F}$, then the limit superior is in $\mathcal{F}$.
---
### Set-theoretic limits and topological limits

In set-valued analysis, the same notation, $\limsup_{n \to \infty} A_n$, means the [outer limit](/dictionary/definitions/outer-limit-sets), which is also called the [upper limit](/dictionary/definitions/upper-limit-sets).
The outer limit depends on a [topology](/dictionary/definitions/topology), because the outer limit contains every point that the sets $A_n$ get arbitrarily close to for infinitely many $n$, even if the point is in none of the sets.
In contrast, the limit superior on this page depends only on which elements are in which sets.

For [subsets](/dictionary/definitions/subset) of a [metric space](/dictionary/definitions/metric-space), the limit superior is a subset of the outer limit, and the two can be different.
See [this example](/dictionary/examples/the-sequence-of-sets-s-i-eq-set-1-over-i), whose limit superior is $\emptyset$ and whose outer limit is $\setdef{0}$.

### Events that occur infinitely often

If $A_1, A_2, \dots$ are [events](/dictionary/definitions/event), then $\limsup_{n \to \infty} A_n$ is the event that infinitely many of the events $A_n$ occur, which is often written as "$A_n$ infinitely often" or "$A_n$ i.o."
See [this example](/dictionary/examples/the-events-that-the-nth-flip-of-a-fair-coin-lands-heads).

If $\sum_n P(A_n) < \infty$, then $P(\limsup_{n \to \infty} A_n) = 0$.
This theorem is called the _Borel–Cantelli lemma_.

If the events $A_n$ are [independent](/dictionary/definitions/statistical-independence) and $\sum_n P(A_n) = \infty$, then $P(\limsup_{n \to \infty} A_n) = 1$.
This theorem is called the _second Borel–Cantelli lemma_.

### Why the name is "limit superior"

The subsets of a set, ordered by $\subseteq$, form a [complete lattice](/dictionary/definitions/lattice-order-theory#complete-lattices), in which the [supremum](/dictionary/definitions/supremum) of a collection of sets is its [union](/dictionary/definitions/set-union) and the [infimum](/dictionary/definitions/infimum) is its [intersection](/dictionary/definitions/set-intersection).
Therefore, $\bigcap_n \bigcup_{k \geq n} A_k$ is the analog for sets of the formula $\inf_n \, \sup_{k \geq n} a_k$ for the [limit superior](/dictionary/definitions/limsup) of a sequence of [real numbers](/dictionary/definitions/real-number).
