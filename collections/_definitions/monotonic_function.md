---
title: Monotonic Function
term: monotonic
applies_to: functions
synonyms: [monotone function, monotonic function]
levels:
  high-school:
    text: |-
      A function $f$ of a real [variable](/dictionary/definitions/variable) is _monotonic_ if its values move in only one direction as $x$ increases: either each value $f(x)$ is at least as large as every value to its left, or each value $f(x)$ is at most as large as every value to its left.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-3, 3]
        y: [-2, 2.5]
        choice_label: '$f$ is'
        choices_full_size: true
        choices:
          - label: Nondecreasing
            curves:
              - { f: "x + 1", to: -1, color: 0, label: 'f', label_at: -2.2 }
              - { f: "0", from: -1, to: 1, same: true }
              - { f: "(x - 1)^2", from: 1, same: true }
          - label: Strictly increasing
            curves:
              - { f: "x/2 + sin(2 x)/6 + 1/4", color: 0, label: 'f', label_at: -2.2 }
          - label: Nonincreasing
            curves:
              - { f: "(x + 1)^2", to: -1, color: 0, label: 'f', label_at: -2.2 }
              - { f: "0", from: -1, to: 1, same: true }
              - { f: "1 - x", from: 1, same: true }
          - label: Strictly decreasing
            curves:
              - { f: "-x/2 - sin(2 x)/6 + 1/4", color: 0, label: 'f', label_at: 2.2 }
          - label: Not monotonic
            curves:
              - { f: "1.8 - x^2/2.5", color: 0, label: 'f', label_at: 2.2 }
      alt: "The graph of a function f of the kind the reader chooses. Nondecreasing: f rises from left to right, stays level between x = −1 and x = 1, and then rises again, so each value is at least as large as every value to its left. Strictly increasing: f rises in waves but never levels off or falls, so each value is larger than every value to its left. Nonincreasing and strictly decreasing: the mirror images of those graphs, which fall from left to right. Not monotonic: f rises up to x = 0 and then falls."
  undergraduate:
    text: |-
      Consider a function $f : I \to \reals$ on an interval $I$.
      The function $f$ is _monotonic_ if one of the following holds:

      1. $f(x) \leq f(y)$ for all $x$ and $y$ in $I$ such that $x \leq y$ ($f$ is [_nondecreasing_](/dictionary/definitions/nondecreasing-function)), or
      2. $f(x) \geq f(y)$ for all $x$ and $y$ in $I$ such that $x \leq y$ ($f$ is [_nonincreasing_](/dictionary/definitions/nonincreasing-function)).

      The function $f$ is _strictly monotonic_ if one of the following holds:

      1. $f(x) < f(y)$ for all $x$ and $y$ in $I$ such that $x < y$ ($f$ is [_strictly increasing_](/dictionary/definitions/strictly-increasing-function)), or
      2. $f(x) > f(y)$ for all $x$ and $y$ in $I$ such that $x < y$ ($f$ is [_strictly decreasing_](/dictionary/definitions/strictly-decreasing-function)).

      Every strictly increasing function is nondecreasing, and every strictly decreasing function is nonincreasing, so every strictly monotonic function is monotonic.
  graduate:
    context: ordered sets
    text: |-
      Consider sets $X$ and $Y$ with [partial orders](/dictionary/definitions/ordered-set) $\preceq_X$ and $\preceq_Y$.
      A function $f : X \to Y$ is _monotone_ (or _order-preserving_) if, for all $x$ and $y$ in $X$,

      $$x \preceq_X y \implies f(x) \preceq_Y f(y).$$
properties:
  - |-
    A [differentiable](/dictionary/definitions/differentiable) function on an interval is nondecreasing if and only if $f^{\prime}(x) \geq 0$ for every $x$.
  - |-
    A monotonic function on an interval has a [left limit](/dictionary/definitions/left-limit) and a [right limit](/dictionary/definitions/right-limit) at every point.
  - |-
    A monotonic function on an interval has at most countably many discontinuities, each of which is a [jump discontinuity](/dictionary/definitions/jump-discontinuity).
  - |-
    The [composition](/dictionary/definitions/function-composition) of two nondecreasing functions is nondecreasing.
---
### Terminology

The words for monotonic functions vary between authors:

- [_Nondecreasing_](/dictionary/definitions/nondecreasing-function) ($x < y$ implies $f(x) \leq f(y)$) is sometimes called _increasing_ or _weakly increasing_.
- [_Strictly increasing_](/dictionary/definitions/strictly-increasing-function) ($x < y$ implies $f(x) < f(y)$) is sometimes called _increasing_.
- [_Nonincreasing_](/dictionary/definitions/nonincreasing-function) and [_strictly decreasing_](/dictionary/definitions/strictly-decreasing-function) are defined the same way with the inequalities reversed.

"Monotone" and "monotonic" mean the same thing.
The graduate level, for partial orders, defines monotone in the nondecreasing sense, and it agrees with the undergraduate level for nondecreasing functions of a real [variable](/dictionary/definitions/variable).
A [monotone system](/dictionary/definitions/monotone-system) is a dynamical system whose flow is monotone in this sense, which is a different use of the word.
