---
published: false
title: Even Function
term: even function
applies_to: functions
levels:
  high-school:
    text: |-
      Consider a function $f$ whose domain is symmetric about $0$.
      The function $f$ is _even_ if, for all $x$ in its domain,

      $$f(-x) = f(x).$$

      The graph of an even function is symmetric about the $y$-axis.
    figure:
      widget: symmetric-function
      aspect: 1 / 1
      params:
        kind: even
        x: 1.2
      alt: "The graph of a function f, its reflection across the y-axis, and the points (x, f(x)) and (−x, f(−x)) of the graph, which the reader can drag along it, with f(x) and f(−x) worked out. The reader chooses an even function, such as x², cos x, |x|, x⁴ − 2x², or e^(−x²), whose reflection is its own graph, so that f(−x) = f(x) at every x; or a function that is not even, such as x³, x² + x, eˣ, or (x − 1)², for which f(−x) and f(x) differ at some x, or x² for −1 ≤ x ≤ 2, whose domain is not symmetric about 0."
properties:
  - |-
    The sum of two even functions is even.
  - |-
    The product of two even functions is even.
  - |-
    Every function on $\reals$ is the sum of an even function and an [odd function](/dictionary/definitions/odd-function):

    $$f(x) = \frac{f(x) + f(-x)}{2} + \frac{f(x) - f(-x)}{2}.$$
---
