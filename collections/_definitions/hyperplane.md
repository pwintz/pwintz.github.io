---
published: false
title: Hyperplane
term: hyperplane
applies_to: subsets of vector spaces
levels:
  high-school:
    text: |-
      A _hyperplane_ in the plane is a [line](/dictionary/definitions/line), and a _hyperplane_ in three-dimensional space is a plane.
      In general, a _hyperplane_ in $n$-dimensional space is a flat set of dimension $n - 1$, which divides the space into two halves.
  undergraduate:
    text: |-
      Consider a nonzero [vector](/dictionary/definitions/vector) $\vect{a} \in \reals^n$ and a number $b$.
      The _hyperplane_ with [normal vector](/dictionary/definitions/normal-vector) $\vect{a}$ and offset $b$ is the set

      $$H = \setdef{\vect{x} \in \reals^n \suchthat \ip{\vect{a}}{\vect{x}} = b}.$$
    figure:
      widget: hyperplane
      aspect: 1 / 1
      params:
        a: [1, 2]
        b: 2
        x: [1.5, 2]
      alt: "The hyperplane H of the points x such that ⟨a, x⟩ = b in the plane: a line perpendicular to its normal vector a, at first for a = (1, 2) and b = 2. The reader drags a and a point x and sets b with a slider, and a box gives ⟨a, x⟩ and says whether x is in H, which happens exactly when ⟨a, x⟩ = b."
properties:
  - |-
    The vector $\vect{a}$ is a [normal vector](/dictionary/definitions/normal-vector) of the hyperplane $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$.
  - |-
    A hyperplane in $\reals^n$ is an [affine set](/dictionary/definitions/affine-set) of dimension $n - 1$.
  - |-
    A hyperplane is a [linear subspace](/dictionary/definitions/linear-subspace) if and only if $b = 0$.
  - |-
    The hyperplane $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$ is the common boundary of the two closed half-spaces $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} \leq b}$ and $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} \geq b}$.
  - |-
    The distance from a point $\vect{y}$ to the hyperplane $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$ is

    $$\frac{\abs{\ip{\vect{a}}{\vect{y}} - b}}{\norm{\vect{a}}}.$$
---
The vector $\vect{a}$ and the number $b$ are not unique: multiplying both by the same nonzero number gives the same hyperplane.

In a general [vector space](/dictionary/definitions/vector-space) $V$, a hyperplane is a set $\setdef{\vect{x} \in V \suchthat \ell(\vect{x}) = b}$ for a nonzero [linear functional](/dictionary/definitions/linear-functional) $\ell$.
In [infinite-dimensional](/dictionary/definitions/dimension-vector-space) [normed spaces](/dictionary/definitions/normed-space), a hyperplane is [closed](/dictionary/definitions/closed-set) if and only if $\ell$ is [continuous](/dictionary/definitions/continuous).
