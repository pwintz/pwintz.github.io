---
title: '$f(x) = \frac{\sin x}{x}$, at $x = 0$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-15, 15]
    y: [-0.4, 1.2]
    curves:
      - {"f": "sin(x)/x", "label": "f"}
    points:
      - {"at": [0, 1], "open": true}
  caption: |-
    The graph of $f(x) = (\sin x)/x$, with the point $(0, 1)$ missing (hollow dot).
  alt: "The graph of y = sin(x)/x, which approaches 1 at x = 0, where it is undefined, and oscillates with shrinking amplitude on both sides."
values:
  limit_of_function: '$\lim_{x \to 0} f(x) = 1$'
  left_limit: '$\lim_{x \to 0^{-}} f(x) = 1$'
  right_limit: '$\lim_{x \to 0^{+}} f(x) = 1$'
is_not: [continuous]
why:
  limit_of_function: |-
    The limit of $(\sin x) / x$ at $0$ is $1$.
    Comparing the areas of a triangle, a sector, and a larger triangle in the unit circle shows that, for $0 < \abs{x} < \pi/2$,

    $$\cos x < \frac{\sin x}{x} < 1.$$

    As $x \to 0$, $\cos x \to 1$, so $(\sin x) / x$ is squeezed toward $1$ (the squeeze theorem).
    The value $f(0)$ is undefined, but the limit exists anyway.
  right_limit: >-
    The right limit of $(\sin x)/x$ at $0$ is $1$, because $(\sin x)/x$ approaches $1$ as $x$ approaches $0$ from the right, even though $f(0)$ is undefined.
  continuous: >-
    The function $f(x) = (\sin x) / x$ is not continuous at $x = 0$, because $f(0)$ is undefined, so $x = 0$ is not in the domain of $f$.
  left_limit: >-
    The left limit of $(\sin x)/x$ at $0$ is $1$, because $(\sin x)/x$ approaches $1$ as $x$ approaches $0$ from the left.
lean_file: Examples/SinXOverX
lean:
  example:
    - name: sinXOverX
      text: |-
        `sinXOverX` is the function $f(x) = (\sin x)/x$, as a function from $\reals$ to $\reals$.
        In Lean, division by $0$ gives $0$, so `sinXOverX (0)` is $\sin(0)/0 = 0$, but the $f$ of this example is undefined at $0$.
  limit_of_function:
    - name: limit_of_sin_x_over_x_at_0
      text: |-
        The theorem says that $\lim_{x \to 0} f(x) = 1$, by the undergraduate definition `HasLimitAt`.
        The value of `sinXOverX` at $0$ does not affect the limit.
  continuous:
    - name: sin_x_over_x_is_not_continuous
      text: |-
        The theorem says that `sinXOverX` is not continuous.
        The reason differs from the verdict above: `sinXOverX` is defined at $0$, but its value $0$ at $0$ is not the limit $1$.
    - name: sin_x_over_x_is_continuous_where_x_ne_0
      mathlib: [ContinuousOn]
      text: |-
        `ContinuousOn f S` says that $f$ is continuous at every point of $S$, using only the values of $f$ on $S$.
        The theorem says that `sinXOverX` is continuous on the domain of the $f$ of this example, the real numbers $x \neq 0$.
        So whether $f$ is continuous depends on its domain.
---
