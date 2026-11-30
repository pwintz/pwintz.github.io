---
published: false
title: Outer Limit of a Sequence of Sets
term: outer limit
applies_to: sequences of sets
synonyms: ['$\limsup_{i \to \infty} S_i$']
levels:
  undergraduate:
    context: subsets of $\reals^n$ (Rockafellar and Wets)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(S_i)$ of [subsets](/dictionary/definitions/subset) of $\reals^n$.
      The _outer limit_ of $(S_i)$ is the set of limits of sequences of points $x_k \in S_{i_k}$ for a subsequence $(S_{i_k})$:

      $$\limsup_{i \to \infty} S_i = \setdef{x \in \reals^n \suchthat \text{there exist } i_1 < i_2 < \cdots \text{ and } x_k \in S_{i_k} \text{ such that } x_k \to x}.$$
properties:
  - |-
    The outer limit contains the [inner limit](/dictionary/definitions/inner-limit-sets):

    $$\liminf_{i \to \infty} S_i \subseteq \limsup_{i \to \infty} S_i.$$
  - |-
    The outer limit is a [closed set](/dictionary/definitions/closed-set), even when the sets $S_i$ are not closed.
  - |-
    The outer limit depends only on the closures of the sets: $(S_i)$ and $(\closure{S_i})$ have the same outer limit.
  - |-
    If $S_1 \supseteq S_2 \supseteq \cdots$, then the outer limit is the [intersection](/dictionary/definitions/set-intersection) $\bigcap_i \closure{S_i}$.
  - |-
    The outer limit of $(S_i)$ is the same as its [upper limit](/dictionary/definitions/upper-limit-sets).
  - |-
    A [set-valued map](/dictionary/definitions/set-valued-map) $F$ is [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) at $x$ if and only if the outer limit of $(F(y_i))$ is a [subset](/dictionary/definitions/subset) of $F(x)$ for every sequence $y_i \to x$.
---
