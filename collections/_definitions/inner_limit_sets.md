---
published: false
title: Inner Limit of a Sequence of Sets
term: inner limit
applies_to: sequences of sets
synonyms: ['$\liminf_{i \to \infty} S_i$']
levels:
  undergraduate:
    context: subsets of $\reals^n$ (Rockafellar and Wets)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(S_i)$ of [subsets](/dictionary/definitions/subset) of $\reals^n$.
      The _inner limit_ of $(S_i)$ is the set of limits of sequences of points $x_i \in S_i$, where $x_i$ must exist for every $i$ large enough:

      $$\liminf_{i \to \infty} S_i = \setdef{x \in \reals^n \suchthat \text{there exist } N \text{ and } x_i \in S_i \text{ for every } i \geq N \text{ such that } x_i \to x}.$$
properties:
  - |-
    The inner limit is a [subset](/dictionary/definitions/subset) of the [outer limit](/dictionary/definitions/outer-limit-sets):

    $$\liminf_{i \to \infty} S_i \subseteq \limsup_{i \to \infty} S_i.$$
  - |-
    The inner limit is a [closed set](/dictionary/definitions/closed-set), even when the sets $S_i$ are not closed.
  - |-
    The inner limit depends only on the closures of the sets: $(S_i)$ and $(\closure{S_i})$ have the same inner limit.
  - |-
    If $S_1 \subseteq S_2 \subseteq \cdots$, then the inner limit is the closure of the [union](/dictionary/definitions/set-union) $\bigcup_i S_i$.
  - |-
    The inner limit of $(S_i)$ is the same as its [lower limit](/dictionary/definitions/lower-limit-sets).
  - |-
    The sequence $(S_i)$ _converges_ to a set $S$ (in the Painlevé–Kuratowski sense) if

    $$\liminf_{i \to \infty} S_i = \limsup_{i \to \infty} S_i = S.$$
---
