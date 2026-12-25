---
title: 'The step function $g$: $0$ for $x \leq 0$ and $1$ for $x > 0$'
level: undergraduate
description: |-
  The step function $g$ is

  $$g(x) = \begin{cases} 0 & \text{if } x \leq 0, \\ 1 & \text{if } x > 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-0.5, 1.5]
    curves:
      - {"f": "0", "to": 0, "ends": " ]"}
      - {"f": "1", "same": true, "from": 0, "ends": "( "}
  caption: |-
    The graph of the step function, with the value $0$ at $x = 0$ (filled dot).
  alt: "The graph of the step function, which is 0 for x less than or equal to 0 and 1 for x greater than 0, so its value at 0 is 0."
is: [
  jump_discontinuity,
  lower_semicontinuous
]
is_not: [
  continuous,
  upper_semicontinuous
]
why:
  jump_discontinuity: >-
    The step function has a jump discontinuity at $0$, because the left limit at $0$ is $0$ and the right limit at $0$ is $1$.
  continuous: >-
    The step function is not continuous at $0$, because $g(1/n) = 1$ does not approach $g(0) = 0$.
  lower_semicontinuous: >-
    The step function is lower semicontinuous, because its value $g(0) = 0$ at the jump is the smaller of the two values, so $g(y) > g(0) - \varepsilon$ for every $y$.
    Away from $0$, the step function is constant near each point.
  upper_semicontinuous: >-
    The step function is not upper semicontinuous at $0$, because $g(1/n) = 1$ for every $n$, which is not less than $g(0) + 1/2$.
lean_file: Examples/StepFunctionZeroAtZero
lean:
  example:
    - name: stepFunctionZeroAtZero
      text: |-
        `stepFunctionZeroAtZero (x)` is the step function $g(x)$: $0$ if $x \leq 0$, and $1$ otherwise, that is, if $x > 0$.
  continuous:
    - name: stepFunctionZeroAtZero_is_not_continuous
      text: |-
        `IsContinuousBetweenMetricSpaces` is the undergraduate definition in the [Lean formalization of continuous](/dictionary/definitions/continuous#lean), here for the metric space $\reals$ with the distance $\abs{x - y}$.
        The theorem says that $g$ is not continuous.
        Its proof uses the point $0$ and $\varepsilon = 1/2$: for every $\delta > 0$, the point $\delta/2$ is within $\delta$ of $0$, but $g(\delta/2) = 1$ is not within $1/2$ of $g(0) = 0$.
        The verdict above uses the points $1/n$ instead.
---
