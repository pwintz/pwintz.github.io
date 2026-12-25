---
title: '$x \mapsto \sin x$ on $\reals$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-7, 7]
    y: [-1.5, 1.5]
    curves:
      - {"f": "sin x"}
  caption: |-
    The graph of $x \mapsto \sin x$.
  alt: "The graph of y = sin(x), which oscillates between -1 and 1 and passes through the origin."
is: [
  odd_function,
  continuous,
  uniformly_continuous,
  differentiable,
  continuously_differentiable,
  smooth,
  analytic
]
is_not: [
  polynomial_function,
  convex_function,
  pseudoconvex_function,
  quasiconvex_function,
  open_map,
  closed_map
]
values:
  taylor_series: '$x - x^3/3! + x^5/5! - x^7/7! + \dots$ at $0$'
why:
  odd_function: >-
    The function $x \mapsto \sin x$ on $\reals$ is odd, because $\sin(-x) = -\sin x$ for every real number $x$.
  continuous: >-
    The function $x \mapsto \sin x$ on $\reals$ is continuous, because $\sin$ is differentiable, and every differentiable function is continuous.
  uniformly_continuous: >-
    The function $x \mapsto \sin x$ on $\reals$ is uniformly continuous, because $\abs{\sin(x) - \sin(y)} \leq \abs{x - y}$, so the choice $\delta = \varepsilon$ works everywhere.
  differentiable: >-
    The function $x \mapsto \sin x$ is differentiable at every $x$, because the derivative $\cos x$ of $\sin x$ exists at every $x$.
  continuously_differentiable: >-
    The function $x \mapsto \sin x$ is continuously differentiable, because its derivative $\cos x$ is continuous.
  smooth: >-
    The function $x \mapsto \sin x$ is smooth, because its derivatives $\cos x$, $-\sin x$, $-\cos x$, $\sin x$, … repeat and all exist.
  analytic: >-
    The function $x \mapsto \sin x$ is analytic, because its Taylor series converges to $\sin x$ at every $x$.
  polynomial_function: >-
    The function $x \mapsto \sin x$ is not a polynomial function, because $\sin x$ has infinitely many roots, but a nonzero polynomial has only finitely many.
  convex_function: >-
    The function $x \mapsto \sin x$ is not convex, because its second derivative, $-\sin x$, is negative on $(0, \pi)$.
  pseudoconvex_function: >-
    The function $x \mapsto \sin x$ is not pseudoconvex, because its derivative $\cos x$ is $0$ at $x = \pi/2$, so the tangent line at $\pi/2$ is flat, but $\sin 0 = 0$ is less than $\sin(\pi/2) = 1$.
  quasiconvex_function: >-
    The function $x \mapsto \sin x$ is not quasiconvex, because $\sin(\pi/2) = 1$ is larger than both $\sin 0 = 0$ and $\sin \pi = 0$, although $\pi/2$ is between $0$ and $\pi$.
  open_map: >-
    The function $x \mapsto \sin x$ on $\reals$ is not an open map, because the image $\sin((-\pi, \pi)) = [-1, 1]$ of an open interval is not open.
  closed_map: >-
    The function $x \mapsto \sin x$ on $\reals$ is not a closed map, because the closed set $\setdef{2 \pi n + 1/n \suchthat n \geq 2}$ maps to $\setdef{\sin(1/n) \suchthat n \geq 2}$, which does not contain its limit $0$.
  taylor_series: >-
    The Taylor series of $\sin x$ at $0$ has only odd powers, with alternating signs, because the derivatives of $\sin x$ at $0$ repeat $0, 1, 0, -1$.
lean_file: Examples/SinOnReals
lean:
  continuous:
    - name: sin_is_continuous
      text: |-
        `IsContinuousRealFunction` is the high school definition in the [Lean formalization of continuous](/dictionary/definitions/continuous#lean).
        The theorem says that $x \mapsto \sin x$ is continuous on $\reals$.
        Its proof uses Mathlib's theorem that $\sin$ is continuous, not differentiability as in the verdict above.
---
