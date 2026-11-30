---
published: false
title: Affine Function
term: affine function
applies_to: functions between vector spaces
synonyms: [affine map]
levels:
  high-school:
    text: |-
      An _affine function_ is a function whose graph is a straight line,

      $$f(x) = m x + b,$$

      which is a linear function $x \mapsto m x$ plus a constant offset $b$.
  undergraduate:
    text: |-
      A function $f : \reals^n \to \reals^m$ is _affine_ if there are an $m \times n$ [matrix](/dictionary/definitions/matrix) $A$ and a vector $\vect{b} \in \reals^m$ such that

      $$f(\vect{x}) = A \vect{x} + \vect{b} \quad \text{for every } \vect{x} \in \reals^n.$$
properties:
  - |-
    An affine function $f(\vect{x}) = A \vect{x} + \vect{b}$ is [linear](/dictionary/definitions/linear-map) exactly when $\vect{b} = \vect{0}$, which is when $f(\vect{0}) = \vect{0}$.
  - |-
    The composition of two affine functions is affine.
  - |-
    An affine function maps lines to lines (or to points) and keeps the midpoints of line segments.
---
In school algebra, $f(x) = m x + b$ is called a "linear function," because its graph is a line.
In linear algebra, a linear function must satisfy $f(\vect{0}) = \vect{0}$, so $f(x) = m x + b$ with $b \neq 0$ is affine but not linear.
