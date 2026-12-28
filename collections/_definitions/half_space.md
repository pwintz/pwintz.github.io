---
published: false
title: Half-Space
term: half-space
applies_to: subsets of vector spaces
synonyms: [halfspace]
levels:
  high-school:
    text: |-
      A _half-space_ in $n$-dimensional space is the set of all points on one side of a [hyperplane](/dictionary/definitions/hyperplane).

      For example, a half-space in the plane ($n = 2$) is the set of all points on one side of a [line](/dictionary/definitions/line), and a half-space in three-dimensional space ($n = 3$) is the set of all points on one side of a plane.
    caveat: |-
      A half-space may or may not include the [hyperplane](/dictionary/definitions/hyperplane) itself.
  undergraduate:
    text: |-
      Consider a nonzero [vector](/dictionary/definitions/vector) $\vect{a} \in \reals^n$ and a number $b$.
      The _closed half-space_ defined by $\vect{a}$ and $b$ is the set

      $$\setdef{\vect{x} \in \reals^n \suchthat \ip{\vect{a}}{\vect{x}} \leq b},$$

      and the _open half-space_ defined by $\vect{a}$ and $b$ is the set

      $$\setdef{\vect{x} \in \reals^n \suchthat \ip{\vect{a}}{\vect{x}} < b}.$$
properties:
  - |-
    The [boundary](/dictionary/definitions/boundary) of each of these half-spaces is the [hyperplane](/dictionary/definitions/hyperplane) $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$.
  - |-
    A closed half-space is a [closed set](/dictionary/definitions/closed-set), and an open half-space is an [open set](/dictionary/definitions/open-set).
  - |-
    Every half-space is [convex](/dictionary/definitions/convex-set).
  - |-
    The vector $\vect{a}$ points out of the half-spaces $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} \leq b}$ and $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} < b}$.
---
The sets $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} \geq b}$ and $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} > b}$ are half-spaces too, because $\ip{\vect{a}}{\vect{x}} \geq b$ is the same condition as $\ip{-\vect{a}}{\vect{x}} \leq -b$.
