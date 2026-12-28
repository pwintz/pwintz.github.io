---
title: Affine Set
term: affine set
applies_to: subsets of vector spaces
synonyms: [affine subspace, flat, linear manifold, linear variety]
levels:
  high-school:
    text: |-
      Consider the Euclidean plane $\reals^2$.
      An _affine set_ in $\reals^2$ is one of the following:

      1. the [empty set](/dictionary/definitions/empty-set),
      2. any set containing only one point,
      3. any [line](/dictionary/definitions/line), or
      4. the whole plane, $\reals^2$.

      Consider the 3-dimensional Euclidean space $\reals^3$.
      An _affine set_ in $\reals^3$ is one of the following:

      1. the empty set,
      2. any set containing only one point,
      3. any line,
      4. any plane, or
      5. the whole space, $\reals^3$.

      Unlike a [linear subspace](/dictionary/definitions/linear-subspace), an affine set does not need to contain the origin.
  undergraduate:
    text: |-
      Consider a [vector space](/dictionary/definitions/vector-space) $V$ over the [real numbers](/dictionary/definitions/real-number).
      A [subset](/dictionary/definitions/subset) $C$ of $V$ is called _affine_ if, for all $\vect{x}$ and $\vect{y}$ in $C$ and every real number $\theta$,

      $$\theta \vect{x} + (1 - \theta) \vect{y} \in C.$$

      In words, $C$ contains the whole [line](/dictionary/definitions/line) through every two of its points.
properties:
  - |-
    A nonempty set $C$ is affine if and only if $C = \vect{x}_0 + W$ for some vector $\vect{x}_0$ and some [linear subspace](/dictionary/definitions/linear-subspace) $W$.
  - |-
    If $C$ is a nonempty affine set, then the [linear subspace](/dictionary/definitions/linear-subspace) $W = C - \vect{x}_0$ is the same for every $\vect{x}_0 \in C$.
  - |-
    An affine set is a [linear subspace](/dictionary/definitions/linear-subspace) if and only if it contains $\vect{0}$.
  - |-
    The set of solutions of a system of linear equations $A \vect{x} = \vect{b}$ is affine.
  - |-
    The [intersection](/dictionary/definitions/set-intersection) of affine sets is affine.
  - |-
    Every affine set is [convex](/dictionary/definitions/convex-set).
---
### Affine dimension

The _dimension_ of a nonempty affine set $C = \vect{x}_0 + W$ is the [dimension](/dictionary/definitions/dimension-vector-space) of the [linear subspace](/dictionary/definitions/linear-subspace) $W$.
Points, [lines](/dictionary/definitions/line), and planes are the affine sets of dimension $0$, $1$, and $2$.
An affine set of dimension $n - 1$ in an $n$-dimensional space is a [hyperplane](/dictionary/definitions/hyperplane).

### Affine combinations

A sum $\theta_1 \vect{x}_1 + \dots + \theta_k \vect{x}_k$ such that $\theta_1 + \dots + \theta_k = 1$ is called an _affine combination_ of $\vect{x}_1, \dots, \vect{x}_k$.
A set is affine if and only if it contains every affine combination of its points.
The smallest affine set that contains a set $S$ is the [affine hull](/dictionary/definitions/affine-hull) of $S$.

### Terminology

"Affine subspace" is common, but an affine set that does not contain $\vect{0}$ is not a [vector space](/dictionary/definitions/vector-space).
Some authors count the [empty set](/dictionary/definitions/empty-set) as an affine set, and some do not.
