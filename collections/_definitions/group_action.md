---
published: false
title: Group Action
term: group action
applies_to: groups and sets
synonyms: [action of a group]
levels:
  undergraduate:
    context: abstract algebra
    text: |-
      Consider a [group](/dictionary/definitions/group) $G$ with operation $\ast$ and [identity element](/dictionary/definitions/identity-element) $e$, and a [set](/dictionary/definitions/set) $X$.
      A _group action_ of $G$ on $X$ is a [function](/dictionary/definitions/function)

      $$G \times X \to X, \quad (g, x) \mapsto g \cdot x,$$

      such that, for all $g, h \in G$ and $x \in X$,

      1. $e \cdot x = x$, and
      2. $(g \ast h) \cdot x = g \cdot (h \cdot x)$.

      The elements of $G$ move the points of $X$, and the second condition says that moving $x$ by $h$ and then by $g$ is the same as moving $x$ by the single element $g \ast h$.
properties:
  - |-
    For each $g \in G$, the function $x \mapsto g \cdot x$ is a [bijection](/dictionary/definitions/bijective) from $X$ to $X$, and the inverse of $x \mapsto g \cdot x$ is the function $x \mapsto g\invs \cdot x$.
  - |-
    A group action of $G$ on $X$ is the same thing as a group homomorphism from $G$ to the group of bijections from $X$ to $X$ with [composition](/dictionary/definitions/function-composition).
  - |-
    The orbit of a point $x \in X$ under a group action of $G$ is the set

    $$G \cdot x = \setdef{g \cdot x : g \in G},$$

    and the orbits of a group action form a [partition](/dictionary/definitions/set-partition) of $X$.
---
We say that "$G$ _acts on_ $X$," and a set $X$ together with an action of $G$ on $X$ is called a _$G$-set_.

The action defined here is a _left action_, because $g$ is written on the left of $x$.
A _right action_ $X \times G \to X$, written $(x, g) \mapsto x \cdot g$, instead satisfies $x \cdot (g \ast h) = (x \cdot g) \cdot h$.
