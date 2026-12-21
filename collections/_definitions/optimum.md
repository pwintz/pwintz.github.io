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
      widget: optimum
      aspect: 4 / 3
      params:
        X: [0, 2]
        x: 0.8
      alt: "The objective function f(x) = (x − 3)^2/2 + 1 and a feasible set X, an interval on the horizontal axis, with the optimal solution x* and the optimum f(x*) over X, and a point x of X with f(x*) ≤ f(x). The reader drags x and the ends of X, and chooses whether to minimize or maximize f and whether X includes its ends. Minimizing over X = [0, 2] gives the optimum f(2) = 1.5, larger than the minimum 1 of f over all real numbers; over X without its ends, the values of f approach 1.5 but never reach it, so that problem has no optimum."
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
