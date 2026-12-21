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
      widget: contraction
      aspect: 4 / 3
      params:
        x: -1.4
        y: 2.6
      alt: "The graph of a function f, two numbers x and y on the horizontal axis, and their values f(x) and f(y) on the vertical axis, with the distances |x − y| and |f(x) − f(y)| marked on the axes and worked out with their ratio. The reader drags x and y, and chooses among contractions, such as f(x) = x/2 + 1, whose ratio is at most 1/2 for every x and y, and functions that aren't contractions, such as f(x) = 2x."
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
