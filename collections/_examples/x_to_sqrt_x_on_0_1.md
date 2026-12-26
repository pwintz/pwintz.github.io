---
title: '$x \mapsto \sqrt{x}$ on $[0, 1]$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-0.3, 1.5]
    y: [-0.3, 1.3]
    curves:
      - {"f": "sqrt(x)", "from": 0, "to": 1, "ends": "[]"}
  caption: |-
    The graph of $x \mapsto \sqrt{x}$ on $[0, 1]$.
  alt: "The graph of y = the square root of x on the interval from 0 to 1, which increases steeply from (0, 0) and then more slowly to (1, 1), including both endpoints."
is: [
  Holder_continuous,
  uniformly_continuous,
  absolutely_continuous,
  locally_absolutely_continuous,
  continuous
]
is_not: [
  locally_Lipschitz_continuous,
  Lipschitz_continuous,
  continuously_differentiable
]
why:
  Lipschitz_continuous: >-
    $x \mapsto \sqrt{x}$ is not Lipschitz continuous, because its slope is unbounded near $0$.
  absolutely_continuous: >-
    $x \mapsto \sqrt{x}$ is absolutely continuous because it is the integral of its derivative $1/(2 \sqrt{t})$, which is integrable on $[0, 1]$.
  locally_absolutely_continuous: >-
    $x \mapsto \sqrt{x}$ on $[0, 1]$ is locally absolutely continuous, because it is absolutely continuous on $[0, 1]$, and so on every closed bounded interval in $[0, 1]$.
  uniformly_continuous: >-
    $x \mapsto \sqrt{x}$ on $[0, 1]$ is uniformly continuous, because it is Hölder continuous: $\abs{\sqrt{x} - \sqrt{y}} \leq \abs{x - y}^{1/2}$.
  continuous: >-
    $x \mapsto \sqrt{x}$ on $[0, 1]$ is continuous, because it is uniformly continuous.
  continuously_differentiable: >-
    $x \mapsto \sqrt{x}$ on $[0, 1]$ is not continuously differentiable, because it is not differentiable at $0$: its slope is unbounded near $0$.
  locally_Lipschitz_continuous: >-
    $x \mapsto \sqrt{x}$ on $[0, 1]$ is not locally Lipschitz continuous, because every neighborhood of $0$ contains points $x$ where the slope $\sqrt{x} / x = 1 / \sqrt{x}$ of the line from $(0, 0)$ is arbitrarily large.
  Holder_continuous: >-
    $x \mapsto \sqrt{x}$ on $[0, 1]$ is Hölder continuous with $\alpha = 1/2$, because $\abs{\sqrt{x} - \sqrt{y}} \leq \abs{x - y}^{1/2}$.
lean_file: Examples/SqrtOn_0_1
lean:
  continuous:
    - name: sqrt_on_0_1_is_continuous
      text: |-
        The domain $[0, 1]$ is the type `{t : ℝ // 0 ≤ t ∧ t ≤ 1}`, with the distance $\abs{x - y}$ of $\reals$, and `(x : ℝ)` is the point $x$ of $[0, 1]$ as a real number.
        `IsContinuousBetweenMetricSpaces` is the undergraduate definition in the [Lean formalization of continuous](/dictionary/definitions/continuous#lean), for the metric spaces $[0, 1]$ and $\reals$.
        The theorem says that $x \mapsto \sqrt{x}$ is continuous on $[0, 1]$.
        Its proof uses Mathlib's theorem that the square root function is continuous, not uniform continuity as in the verdict above.
---
