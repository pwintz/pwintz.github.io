---
title: '$x \mapsto \sin(1/x)$ on $(0, 1]$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-0.1, 1.1]
    y: [-1.4, 1.4]
    curves:
      - {"f": "sin(1/x)", "samples": 8000, "from": 0, "to": 1, "ends": " ]"}
  caption: |-
    The graph of $x \mapsto \sin(1/x)$ on $(0, 1]$.
  alt: "The graph of y = sin(1/x), which oscillates between -1 and 1 faster and faster toward x = 0."
is: [
  continuous,
  continuously_differentiable,
  locally_Lipschitz_continuous,
  locally_absolutely_continuous
]
is_not: [
  uniformly_continuous,
  Lipschitz_continuous,
  absolutely_continuous
]
why:
  continuous: >-
    $x \mapsto \sin(1/x)$ is continuous on $(0, 1]$, because it is the composition of the continuous functions $x \mapsto 1/x$, on $x > 0$, and $\sin$.
  continuously_differentiable: >-
    $x \mapsto \sin(1/x)$ is continuously differentiable on $(0, 1]$, because its derivative $-\cos(1/x) / x^2$ is continuous on $(0, 1]$.
  uniformly_continuous: |-
    $x \mapsto \sin(1/x)$ on $(0, 1]$ is not uniformly continuous, because points that are arbitrarily close together have values that differ by $2$.
    For each natural number $n$, let

    $$x_n = \frac{1}{\frac{\pi}{2} + 2 \pi n} \quad \text{and} \quad y_n = \frac{1}{\frac{3\pi}{2} + 2 \pi n}.$$

    Then $\sin(1/x_n) = 1$ and $\sin(1/y_n) = -1$, so $\abs{\sin(1/x_n) - \sin(1/y_n)} = 2$ for every $n$, but $\abs{x_n - y_n} \to 0$ as $n \to \infty$.
    Therefore, for $\varepsilon = 1$, no $\delta > 0$ satisfies the definition of uniform continuity: some pair $x_n, y_n$ is closer than $\delta$, but the values of the pair differ by more than $\varepsilon$.
  Lipschitz_continuous: |-
    $x \mapsto \sin(1/x)$ on $(0, 1]$ is not Lipschitz continuous, because the slopes between pairs of points on its graph are unbounded.
    With the points $x_n$ and $y_n$ from the uniform continuity explanation, the slope between $(x_n, 1)$ and $(y_n, -1)$ has absolute value

    $$\frac{2}{\abs{x_n - y_n}} = \frac{2 \left(\frac{\pi}{2} + 2 \pi n\right) \left(\frac{3\pi}{2} + 2 \pi n\right)}{\pi},$$

    which grows without bound as $n \to \infty$, so no Lipschitz constant $L$ works.
  locally_Lipschitz_continuous: >-
    $x \mapsto \sin(1/x)$ on $(0, 1]$ is locally Lipschitz continuous, because each point $x_0 \in (0, 1]$ has a neighborhood $[x_0 / 2, 1]$ on which the derivative $-\cos(1/x) / x^2$ is bounded by $4 / x_0^2$.
  absolutely_continuous: >-
    $x \mapsto \sin(1/x)$ on $(0, 1]$ is not absolutely continuous, because every absolutely continuous function is uniformly continuous, but $x \mapsto \sin(1/x)$ on $(0, 1]$ is not uniformly continuous.
  locally_absolutely_continuous: >-
    $x \mapsto \sin(1/x)$ on $(0, 1]$ is locally absolutely continuous, because each closed bounded interval $[a, b] \subset (0, 1]$ has $a > 0$, and on $[a, b]$ the derivative $-\cos(1/x) / x^2$ is bounded by $1 / a^2$, so the function is Lipschitz continuous, and hence absolutely continuous, on $[a, b]$.
lean_file: Examples/SinOneOverXOn_0_1
lean:
  continuous:
    - name: sin_one_over_x_on_0_1_is_continuous
      text: |-
        The domain $(0, 1]$ is the type `{t : ℝ // 0 < t ∧ t ≤ 1}`, with the distance $\abs{x - y}$ of $\reals$, and `(x : ℝ)` is the point $x$ of $(0, 1]$ as a real number.
        `IsContinuousBetweenMetricSpaces` is the undergraduate definition in the [Lean formalization of continuous](/dictionary/definitions/continuous#lean), for the metric spaces $(0, 1]$ and $\reals$.
        The theorem says that $x \mapsto \sin(1/x)$ is continuous on $(0, 1]$.
        Its proof is the verdict above: $x \mapsto 1/x$ is continuous where $x \neq 0$, and $\sin$ is continuous.
---
