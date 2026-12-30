---
title: 'The step function: $0$ for $x < 0$ and $1$ for $x \geq 0$'
level: undergraduate
description: |-
  The step function $f$ is

  $$f(x) = \begin{cases} 0 & \text{if } x < 0, \\ 1 & \text{if } x \geq 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-0.5, 1.5]
    curves:
      - {"f": "0", "to": 0, "ends": " )"}
      - {"f": "1", "same": true, "from": 0, "ends": "[ "}
  caption: |-
    The graph of the step function, with the value $1$ at $x = 0$ (filled dot).
  alt: "The graph of the step function, which is 0 for negative x and 1 for x greater than or equal to 0, so its value at 0 is 1."
is: [
  jump_discontinuity,
  upper_semicontinuous,
  quasiconvex_function
]
is_not: [
  sequentially_continuous,
  continuous,
  removable_discontinuity,
  infinite_discontinuity,
  oscillating_discontinuity,
  lower_semicontinuous,
  convex_function
]
values:
  limit_of_function: '$\lim_{x \to 0} f(x)$ does not exist'
  left_limit: '$\lim_{x \to 0^{-}} f(x) = 0$'
  right_limit: '$\lim_{x \to 0^{+}} f(x) = 1$'
  limsup_function: '$\limsup_{x \to 0} f(x) = 1$'
  liminf_function: '$\liminf_{x \to 0} f(x) = 0$'
why:
  sequentially_continuous: >-
    The step function is not sequentially continuous at $0$, because $x_n = -1/n$ converges to $0$, but $f(x_n) = 0$ does not converge to $f(0) = 1$.
  limit_of_function: >-
    The limit of the step function at $0$ does not exist, because its left limit $0$ and its right limit $1$ at $0$ differ.
  right_limit: >-
    The right limit of the step function at $0$ is $1$, because $f(x) = 1$ for every $x > 0$.
  jump_discontinuity: >-
    The step function has a jump discontinuity at $0$, because the left limit at $0$ is $0$ and the right limit at $0$ is $1$.
  removable_discontinuity: >-
    The step function has no removable discontinuity at $0$, because its left and right limits at $0$ differ, so $\lim_{x \to 0} f(x)$ does not exist.
  infinite_discontinuity: >-
    The step function has no infinite discontinuity at $0$, because its values are only $0$ and $1$.
  oscillating_discontinuity: >-
    The step function has no oscillating discontinuity at $0$, because both one-sided limits at $0$ exist.
  upper_semicontinuous: >-
    The step function is upper semicontinuous, because its value $f(0) = 1$ at the jump is the larger of the two values, so $f(y) < f(0) + \varepsilon$ for every $y$.
    Away from $0$, the step function is constant near each point.
  lower_semicontinuous: >-
    The step function is not lower semicontinuous at $0$, because $f(-1/n) = 0$ for every $n$, which is not greater than $f(0) - 1/2$.
  convex_function: >-
    The step function is not convex, because the segment from $(-1, 0)$ to $(1, 1)$ passes through $(0, 1/2)$, which is below the point $(0, 1)$ on the graph.
  quasiconvex_function: >-
    The step function is quasiconvex, because each sublevel set $\setdef{x \suchthat f(x) \leq c}$ is empty if $c < 0$, is $(-\infty, 0)$ if $0 \leq c < 1$, and is $\reals$ if $c \geq 1$.
  continuous: >-
    The step function is not continuous at $0$, because its left limit $0$ at $0$ differs from its value $f(0) = 1$.
  left_limit: >-
    The left limit of the step function at $0$ is $0$, because $f(x) = 0$ for every $x < 0$.
  limsup_function: >-
    For every $\delta > 0$, the step function takes only the values $0$ and $1$ at the points $x$ such that $0 < \abs{x} < \delta$, and the supremum of these values is $1$.
  liminf_function: >-
    For every $\delta > 0$, the step function takes only the values $0$ and $1$ at the points $x$ such that $0 < \abs{x} < \delta$, and the infimum of these values is $0$.
lean_file: Examples/StepFunction
lean:
  example:
    - name: stepFunction
      text: |-
        `stepFunction` is the step function $f$: `stepFunction (x)` is $0$ if $x < 0$, and $1$ otherwise, that is, if $x \geq 0$.
  limit_of_function:
    - name: step_function_has_no_limit_at_0
      text: |-
        The theorem says that no number $L$ is the limit of the step function at $0$, which is what "$\lim_{x \to 0} f(x)$ does not exist" means.
  continuous:
    - name: step_function_is_not_continuous
      text: |-
        The theorem says that the step function is not continuous in the sense of Mathlib's `Continuous`, the graduate definition.
---
