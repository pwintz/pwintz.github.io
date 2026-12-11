---
published: false
title: Extremum (of a Function)
term: extremum
applies_to: real-valued functions
synonyms: [extreme value, extrema (plural), local extremum, global extremum]
levels:
  high-school:
    text: |-
      Consider a function $f$ whose values are numbers, and an input $c$ of $f$.
      The value $f(c)$ is an _extremum_ of $f$ if $f(c)$ is a largest or a smallest value of $f$, either among all of the inputs of $f$ (a _global extremum_) or among the inputs near $c$ (a _local extremum_).
    figure:
      widget: function-plot
      params:
        x: [-2.4, 2.4]
        y: [-7.5, 3.5]
        curves:
          - { f: "x^4 - 4 x^2 + x", label: f }
        points:
          - { at: [-1.473, -5.444], color: 1, label: '\text{global minimum}' }
          - { at: [0.126, 0.063], color: 1, label: '\text{local maximum}' }
          - { at: [1.347, -2.619], color: 1, label: '\text{local minimum}' }
      caption: |-
        The graph of $f(x) = x^4 - 4x^2 + x$ (blue), with its three extrema (orange).
      alt: "The graph of f(x) = x^4 − 4x^2 + x, which has a global minimum near x = −1.47, a local maximum near x = 0.13, and a local minimum near x = 1.35 that is not a global minimum. The function has no global maximum."
  undergraduate:
    text: |-
      Consider a function $f : \reals \to \reals$ and a point $c \in \reals$.
      The value $f(c)$ is a _local maximum_ of $f$ if there is a $\delta > 0$ such that

      $$f(c) \geq f(x) \quad \text{for every } x \in \reals \text{ such that } \abs{x - c} < \delta,$$

      and a _local minimum_ of $f$ if the same holds with $\leq$ in place of $\geq$.
      A local maximum or local minimum is a _local extremum_.
      If the inequality holds for every $x \in \reals$, then $f(c)$ is a _global extremum_ (a global maximum or a global minimum).
    figure:
      widget: local-extremum
      params:
        c: local_min
        delta: 0.8
      caption: |-
        The graph of $f(x) = x^4 - 4x^2 + x$, a point $c$ (draggable), the value $f(c)$ (dashed), and the interval $(c - \delta, c + \delta)$ (green), with $\delta$ set by the slider or by dragging the ends of the interval.
        Over the interval, the graph is blue where $f(x)$ is on the side of $f(c)$ that the definition asks for and orange where it isn't.
      alt: "The graph of f(x) = x^4 − 4x^2 + x with a point c that can be moved along the graph, the interval of the x such that |x − c| < δ, and a choice of checking for a local minimum or a local maximum. At c ≈ 1.35, f(c) is a local minimum: every δ up to about 2.08 works, and a larger δ includes x with f(x) < f(c). At c ≈ 0.13, f(c) is a local maximum, for every δ up to about 1.74. At c ≈ −1.47, f(c) is a global minimum, and every δ works. At a point c that is not an extremum, no δ works."
  graduate:
    text: |-
      Consider a function $f : X \to \reals$ on a [metric space](/dictionary/definitions/metric-space) $X$, such as an interval or $\reals^n$, and a point $c \in X$.
      The value $f(c)$ is a _local maximum_ of $f$ if there is an $r > 0$ such that

      $$f(c) \geq f(x) \quad \text{for every } x \in X \text{ such that } d(x, c) < r,$$

      and a _local minimum_ of $f$ if the same holds with $\leq$ in place of $\geq$.
      A local maximum or local minimum is a _local extremum_.
      If the inequality holds for every $x \in X$, then $f(c)$ is a _global extremum_ (a global maximum or a global minimum).
properties:
  - |-
    Every global extremum is a local extremum.
  - |-
    (Fermat's theorem.)
    If $f$ has a local extremum at an interior point $c$ of an interval and $f$ is [differentiable](/dictionary/definitions/differentiable) at $c$, then $f^{\prime}(c) = 0$.
  - |-
    A point where $f^{\prime}(c) = 0$ need not be an extremum.
    For example, see [the value $0$ of $f(x) = x^3$ at $x = 0$](/dictionary/examples/the-value-0-of-f-x-eq-x-3-at-x-eq-0).
  - |-
    (The extreme value theorem.)
    A [continuous](/dictionary/definitions/continuous) function on a nonempty [compact](/dictionary/definitions/compact) set has a global maximum and a global minimum.
---
"Extremum" can name the value $f(c)$ or the point $c$ where the value is taken.
The point is better called an _extremizer_ (a [minimizer](/dictionary/definitions/minimizer) or a maximizer).
The plural is _extrema_.
