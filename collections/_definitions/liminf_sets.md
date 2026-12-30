---
published: false
title: Limit Inferior of a Sequence of Sets
term: limit inferior (of a sequence of sets)
applies_to: sequences of sets
synonyms: [limit infimum of a sequence of sets, set-theoretic limit inferior, '$\liminf_{n \to \infty} A_n$']
levels:
  undergraduate:
    context: set theory
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(A_n)$ of [sets](/dictionary/definitions/set).
      The _limit inferior_ of $(A_n)$ is the set of all elements that are in $A_n$ for every $n$ large enough:

      $$\liminf_{n \to \infty} A_n = \bigcup_{n = 1}^{\infty} \bigcap_{k = n}^{\infty} A_k.$$

      That is, an element $x$ is in the limit inferior if and only if there is an $n$ such that $x \in A_k$ for every [integer](/dictionary/definitions/integer) $k \geq n$.
properties:
  - |-
    The limit inferior is a [subset](/dictionary/definitions/subset) of the [limit superior](/dictionary/definitions/limsup-sets):

    $$\liminf_{n \to \infty} A_n \subseteq \limsup_{n \to \infty} A_n.$$
  - |-
    The sequence $(A_n)$ _converges_ to a set $A$ if

    $$\liminf_{n \to \infty} A_n = \limsup_{n \to \infty} A_n = A.$$
  - |-
    If $A_1 \subseteq A_2 \subseteq \cdots$, then the limit inferior is the [union](/dictionary/definitions/set-union) $\bigcup_n A_n$.
  - |-
    If $A_1 \supseteq A_2 \supseteq \cdots$, then the limit inferior is the [intersection](/dictionary/definitions/set-intersection) $\bigcap_n A_n$.
  - |-
    If the sets $A_n$ are [subsets](/dictionary/definitions/subset) of a set $X$, then the [complement](/dictionary/definitions/complement-of-set) of the limit inferior in $X$ is the [limit superior](/dictionary/definitions/limsup-sets) of the complements:

    $$\Bigl(\liminf_{n \to \infty} A_n\Bigr)^c = \limsup_{n \to \infty} A_n^c.$$
  - |-
    The [indicator function](/dictionary/definitions/indicator-function) of the limit inferior is the [limit inferior](/dictionary/definitions/liminf) of the indicator functions.
    That is, for every $x$,

    $$\mathbf{1}_{\liminf A_n}(x) = \liminf_{n \to \infty} \mathbf{1}_{A_n}(x).$$
  - |-
    If every set $A_n$ is in a [σ-algebra](/dictionary/definitions/sigma-algebra) $\mathcal{F}$, then the limit inferior is in $\mathcal{F}$.
---
### Set-theoretic limits and topological limits

In set-valued analysis, the same notation, $\liminf_{n \to \infty} A_n$, means the [inner limit](/dictionary/definitions/inner-limit-sets), which is also called the [lower limit](/dictionary/definitions/lower-limit-sets).
The inner limit depends on a [topology](/dictionary/definitions/topology), because the inner limit contains every point that the sets $A_n$ get arbitrarily close to as $n \to \infty$, even if the point is in none of the sets.
In contrast, the limit inferior on this page depends only on which elements are in which sets.

For [subsets](/dictionary/definitions/subset) of a [metric space](/dictionary/definitions/metric-space), the limit inferior is a subset of the inner limit, and the two can be different.
See [this example](/dictionary/examples/the-sequence-of-sets-s-i-eq-set-1-over-i), whose limit inferior is $\emptyset$ and whose inner limit is $\setdef{0}$.

### Probabilities of the limits

If $A_1, A_2, \dots$ are [events](/dictionary/definitions/event), then $\liminf_{n \to \infty} A_n$ is the event that $A_n$ occurs for every $n$ large enough.
See [this example](/dictionary/examples/the-events-that-the-nth-flip-of-a-fair-coin-lands-heads).
The [probabilities](/dictionary/definitions/probability) of the limits of the events satisfy

$$P\Bigl(\liminf_{n \to \infty} A_n\Bigr) \leq \liminf_{n \to \infty} P(A_n) \leq \limsup_{n \to \infty} P(A_n) \leq P\Bigl(\limsup_{n \to \infty} A_n\Bigr).$$

In particular, if $(A_n)$ converges to an event $A$, then $P(A_n) \to P(A)$.

### Why the name is "limit inferior"

The subsets of a set, ordered by $\subseteq$, form a [complete lattice](/dictionary/definitions/lattice-order-theory#complete-lattices), in which the [supremum](/dictionary/definitions/supremum) of a collection of sets is its [union](/dictionary/definitions/set-union) and the [infimum](/dictionary/definitions/infimum) is its [intersection](/dictionary/definitions/set-intersection).
Therefore, $\bigcup_n \bigcap_{k \geq n} A_k$ is the analog for sets of the formula $\sup_n \, \inf_{k \geq n} a_k$ for the [limit inferior](/dictionary/definitions/liminf) of a sequence of [real numbers](/dictionary/definitions/real-number).
