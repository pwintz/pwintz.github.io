---
published: false
title: Affine Variety
term: affine variety
applies_to: sets of points
synonyms: [affine algebraic set, algebraic set]
levels:
  high-school:
    text: |-
      An _affine variety_ is the set of all points whose coordinates satisfy every equation in a list of [polynomial equations](/dictionary/definitions/polynomial-equation).

      For example, the [unit circle](/dictionary/examples/set-x-y-x-squared-plus-y-squared-eq-1) is the affine variety of the points $(x, y)$ such that $x^2 + y^2 - 1 = 0$.
  undergraduate:
    text: |-
      Consider a [field](/dictionary/definitions/field) $F$, such as $\reals$ or $\complexes$, and [polynomials](/dictionary/definitions/polynomial) $p_1, \dots, p_m$ in the [variables](/dictionary/definitions/variable) $x_1, \dots, x_n$ with [coefficients](/dictionary/definitions/coefficient) in $F$.
      The _affine variety_ defined by $p_1, \dots, p_m$ is the set of all points in $F^n$ at which every one of the polynomials is zero:

      $$V(p_1, \dots, p_m) = \setdef{\vect{x} \in F^n \suchthat p_1(\vect{x}) = 0, \, \dots, \, p_m(\vect{x}) = 0}.$$
properties:
  - |-
    The [intersection](/dictionary/definitions/set-intersection) of affine varieties in $F^n$ is an affine variety.
  - |-
    The [union](/dictionary/definitions/set-union) of two affine varieties in $F^n$ is an affine variety.
  - |-
    The [empty set](/dictionary/definitions/empty-set) and $F^n$ are affine varieties.
  - |-
    Every [finite](/dictionary/definitions/finite-set) [subset](/dictionary/definitions/subset) of $F^n$ is an affine variety.
  - |-
    Every [affine set](/dictionary/definitions/affine-set) in $\reals^n$ is an affine variety.
  - |-
    Every affine variety in $\reals^n$ is a [closed set](/dictionary/definitions/closed-set).
  - |-
    Every affine variety in $\reals^n$ can be defined by one [polynomial](/dictionary/definitions/polynomial):

    $$V(p_1, \dots, p_m) = V(p_1^2 + \dots + p_m^2).$$
---
### Affine varieties and affine sets

Despite the similar names, an affine variety is different from an [affine set](/dictionary/definitions/affine-set), which is a point, a [line](/dictionary/definitions/line), a plane, or the analogous flat set of higher dimension.
An affine variety can be curved.
In $\reals^n$, an affine set is an affine variety that is defined by [polynomials](/dictionary/definitions/polynomial) of [degree](/dictionary/definitions/degree-of-polynomial) at most $1$, so an affine set is also called a _linear variety_.

In "affine variety," the word "affine" means that the variety is a set of points in $F^n$, which algebraic geometers call _affine space_.
In contrast, a _projective variety_ is a set of points in a projective space, and is defined by [homogeneous polynomials](/dictionary/definitions/homogeneous-polynomial).

### Conflicting definitions

Some authors call the set $V(p_1, \dots, p_m)$ an _algebraic set_, and use "variety" only if the set is _irreducible_, which means that it is not the [union](/dictionary/definitions/set-union) of two smaller algebraic sets.
Under that convention, the set of points $(x, y)$ such that $x y = 0$ is not a variety, because it is the union of the lines $x = 0$ and $y = 0$.

### The field matters

The same polynomial can define different varieties over different [fields](/dictionary/definitions/field).
See [this example](/dictionary/examples/x-squared-plus-1-eq-0-for-real-x), where the polynomial $x^2 + 1$ defines the [empty set](/dictionary/definitions/empty-set) over $\reals$, but defines $\setdef{i, -i}$ over $\complexes$.

### Polynomial inequalities

A set that is defined by polynomial inequalities, such as the [closed unit disk](/dictionary/examples/closed-unit-disk), might not be an affine variety.
A set is called _semialgebraic_ if it is a finite union of sets that are each defined by finitely many [polynomial equations](/dictionary/definitions/polynomial-equation) and inequalities with [real](/dictionary/definitions/real-number) coefficients.
The [Positivstellensatz](/dictionary/definitions/positivstellensatz) describes when such a set is empty.
