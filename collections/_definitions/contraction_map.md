---
published: false
title: Contraction Map
term: contraction
applies_to: maps from a metric space to itself
synonyms: [contraction mapping, contraction]
levels:
  high-school:
    text: |-
      Consider a function $f$ from the [real numbers](/dictionary/definitions/real-number) to the real numbers.
      The function $f$ is a _contraction_ if there is a number $L$ such that $0 \leq L < 1$ and, for all $x$ and $y$,

      $$\abs{f(x) - f(y)} \leq L \abs{x - y}.$$

      In words, $f$ shrinks the distance between every two numbers by at least the factor $L$.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-2.5, 3.5]
        y: [-0.8, 4]
        curves:
          - { f: "x/2 + 1", color: 0, key: 'f(x) = x/2 + 1' }
        segments:
          - { from: [-1.4, 0], to: [2.6, 0], color: 1, key: '\abs{x - y} = 4' }
          - { from: [0, 0.3], to: [0, 2.3], color: 2, key: '\abs{f(x) - f(y)} = 2' }
          - { from: [-1.4, 0], to: [-1.4, 0.3], color: 6, dash: true }
          - { from: [-1.4, 0.3], to: [0, 0.3], color: 6, dash: true }
          - { from: [2.6, 0], to: [2.6, 2.3], color: 6, dash: true }
          - { from: [2.6, 2.3], to: [0, 2.3], color: 6, dash: true }
        points:
          - { at: [-1.4, 0], color: 1, label: 'x', label_side: "s" }
          - { at: [2.6, 0], color: 1, label: 'y', label_side: "s" }
          - { at: [0, 0.3], color: 2, label: 'f(x)', label_side: "e" }
          - { at: [0, 2.3], color: 2, label: 'f(y)', label_side: "w" }
      alt: "The graph of the contraction f(x) = x/2 + 1, the numbers x = −1.4 and y = 2.6, which are 4 apart, and their values f(x) = 0.3 and f(y) = 2.3, which are only 2 apart."
  undergraduate:
    context: metric spaces
    text: |-
      Consider a [metric space](/dictionary/definitions/metric-space) $(X, d)$ and a map $T : X \to X$.
      The map $T$ is a _contraction_ if there is a number $L$ such that $0 \leq L < 1$ and, for all $x$ and $y$ in $X$,

      $$d(T(x), T(y)) \leq L \, d(x, y).$$
properties:
  - |-
    A map is a contraction if and only if it is [Lipschitz continuous](/dictionary/definitions/lipschitz-continuous) with a Lipschitz constant less than $1$.
  - |-
    Every contraction is [uniformly continuous](/dictionary/definitions/uniformly-continuous).
  - |-
    A contraction has at most one [fixed point](/dictionary/definitions/fixed-point).
  - |-
    The Banach fixed-point theorem: every contraction of a nonempty [complete metric space](/dictionary/definitions/complete-metric-space) has exactly one [fixed point](/dictionary/definitions/fixed-point) $x^{\ast}$, and the sequence $x_0, T(x_0), T(T(x_0)), \dots$ converges to $x^{\ast}$ from every starting point $x_0$.
---
### Shrinking distances is not enough

A map such that $d(T(x), T(y)) < d(x, y)$ for all $x \neq y$ need not be a contraction, because the ratio of the distances can come arbitrarily close to $1$.
Such a map can have no [fixed point](/dictionary/definitions/fixed-point), even on a [complete metric space](/dictionary/definitions/complete-metric-space).
See [this example](/dictionary/examples/f-x-eq-x-plus-1-over-x-on-1-infinity).

### Error bound

The iterates $x_{k + 1} = T(x_k)$ of a contraction with constant $L$ satisfy

$$d(x_k, x^{\ast}) \leq \frac{L^k}{1 - L} \, d(x_1, x_0),$$

so the error shrinks at least as fast as $L^k$.
This bound is used to prove that iterative methods converge, such as Newton's method near a root, value iteration in [dynamic programming](/dictionary/definitions/dynamic-programming), and Picard iteration in the existence theorem for [differential equations](/dictionary/definitions/differential-equation).

### Contracting systems

A [contracting system](/dictionary/definitions/contracting-system) is a dynamical system whose solutions approach each other exponentially.
Its [flow map](/dictionary/definitions/flow) over each positive time is a contraction for a suitable [metric](/dictionary/definitions/metric), but "contracting system" is a property of the system, not of one map.
