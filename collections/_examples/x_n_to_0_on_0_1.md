---
published: false
title: 'The functions $f_n(x) = x^n$ on $[0, 1)$, as $n \to \infty$'
detail: >-
  The sequence of functions $f_1(x) = x$, $f_2(x) = x^2$, $f_3(x) = x^3$, $\dots$, each defined for $x$ in $[0, 1)$.
  For each fixed $x$ in the interval, $x^n \to 0$ as $n \to \infty$.
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-0.1, 1.15]
    y: [-0.1, 1.15]
    curves:
      - {"f": "x^1", "label": "f_{1}", "from": 0, "to": 1, "ends": "[)"}
      - {"f": "x^2", "label": "f_{2}", "from": 0, "to": 1, "ends": "[)"}
      - {"f": "x^4", "label": "f_{4}", "from": 0, "to": 1, "ends": "[)"}
      - {"f": "x^8", "label": "f_{8}", "from": 0, "to": 1, "ends": "[)"}
      - {"f": "x^16", "from": 0, "to": 1, "ends": "[)"}
      - {"f": "x^32", "from": 0, "to": 1, "ends": "[)"}
  caption: |-
    The graphs of $f_n(x) = x^n$ on $[0, 1)$ for $n = 1, 2, 4, 8, 16, 32$.
  alt: "The graphs of x to the power n for six values of n, on the interval from 0 to 1, each from (0, 0) to (1, 1). As n increases, the graph is closer to 0 near x = 0 and steeper near x = 1."
is_not: [
  uniform_in_parameter,
  uniform_convergence
]
is: [pointwise_convergence]
why:
  uniform_in_parameter: >-
    $x^n \to 0$ on $[0, 1)$, but not uniformly, because for each $n$, there are points near $1$ where $x^n$ is close to $1$.
  uniform_convergence: >-
    $x^n \to 0$ pointwise on $[0, 1)$, but not uniformly, because for every $n$, some $x$ near $1$ has $x^n > \frac{1}{2}$.
  pointwise_convergence: >-
    The functions $f_n(x) = x^n$ on $[0, 1)$ converge pointwise to $0$, because $x^n \to 0$ for each fixed $x$ with $0 \leq x < 1$.
---
