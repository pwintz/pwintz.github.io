---
published: false
title: Optimum (of an Optimization Problem)
term: optimum
applies_to: optimization problems
synonyms: [optimal value]
levels:
  high-school:
    text: |-
      Consider a problem of choosing the best option, such as the cheapest route or the largest area, by making a quantity as small or as large as possible while obeying some limits.
      The _optimum_ of the problem is the best value of the quantity among the options that obey the limits.
  undergraduate:
    text: |-
      Consider an [optimization problem](/dictionary/definitions/optimization-problem) with objective function $f$ and feasible set $X$.
      If the problem is to minimize $f$ and there is a point $x^{\ast} \in X$ such that

      $$f(x^{\ast}) \leq f(x) \quad \text{for every } x \in X,$$

      then $f(x^{\ast})$ is the _optimum_ of the problem.
      If the problem is to maximize $f$, then the optimum is defined in the same way, with $\geq$ in place of $\leq$.
      The point $x^{\ast}$ is called an _optimal solution_.
    figure:
      widget: function-plot
      params:
        x: [-0.7, 4.7]
        y: [-0.6, 5.6]
        curves:
          - { f: "(x - 3)^2 + 1", color: 6, dash: true, label: f, label_at: 4.1 }
          - { f: "(x - 3)^2 + 1", from: 0, to: 2, ends: "[]", color: 0 }
          - { f: "0", from: 0, to: 2, ends: "[]", color: 2, label: X, label_at: 1 }
        points:
          - { at: [2, 2], color: 1, label: 'f(x^{\ast}) = 2' }
          - { at: [3, 1], open: true, color: 6 }
      caption: |-
        The objective function $f(x) = (x - 3)^2 + 1$ (dashed), the feasible set $X = [0, 2]$ (green), the values of $f$ on $X$ (blue), and the optimum $f(x^{\ast}) = 2$ of minimizing $f$ over $X$ (orange); the minimum of $f$ over $\reals$ (hollow) is at $x = 3$, outside $X$.
      alt: "The graph of f(x) = (x − 3)^2 + 1, with the feasible set X = [0, 2] on the horizontal axis. On X, f is smallest at the endpoint x* = 2, so the optimum of minimizing f over X is f(2) = 2, larger than the minimum 1 of f over all real numbers, which is at x = 3, outside X."
properties:
  - |-
    The optimum of the problem of minimizing $f$ over $X$ is the global minimum of $f$ on $X$, which is a global [extremum](/dictionary/definitions/extremum) of $f$ restricted to $X$.
  - |-
    An [optimization problem](/dictionary/definitions/optimization-problem) has at most one optimum, but the problem can have many optimal solutions.
  - |-
    In problems with several objectives, no single value is best; a _Pareto optimum_ is a feasible point such that no other feasible point improves one objective without worsening another.
---
"Optimum" can name the best value or the point where the best value is taken.
Many authors write _optimal value_ for the value and _optimal solution_, _optimal point_, or _optimizer_ for the point.

When the best value is not attained, as for minimizing $e^x$ over $\reals$, the problem has no optimum, but some authors still call the [infimum](/dictionary/definitions/infimum), here $0$, the optimal value.
