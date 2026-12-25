---
title: '$x \mapsto e^x$, as a function $\reals \to \reals$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-3, 2]
    curves:
      - {"f": "e^x"}
  caption: |-
    The graph of $x \mapsto e^x$.
  alt: "The graph of y = e to the x, which approaches 0 to the left and increases faster and faster to the right."
is: [
  injective,
  continuous,
  analytic
]
is_not: [
  surjective,
  bijective,
  uniformly_continuous
]
values:
  taylor_series: '$1 + x + x^2/2! + x^3/3! + \dots$ at $0$'
why:
  injective: >-
    The function $x \mapsto e^x$, as a function $\reals \to \reals$, is injective, because $e^x$ is increasing.
  surjective: >-
    The function $x \mapsto e^x$, as a function $\reals \to \reals$, is not surjective, because negative numbers are not outputs.
  bijective: >-
    The function $x \mapsto e^x$, as a function $\reals \to \reals$, is not bijective, because $x \mapsto e^x$ is not surjective.
  continuous: >-
    The function $x \mapsto e^x$ on $\reals$ is continuous, because $x \mapsto e^x$ is differentiable, and every differentiable function is continuous.
  analytic: >-
    The function $x \mapsto e^x$ is analytic on $\reals$, because $e^x$ equals the power series $1 + x + x^2/2 + x^3/6 + \dots$ for every $x$.
  uniformly_continuous: >-
    The function $x \mapsto e^x$ on $\reals$ is not uniformly continuous, because its graph gets steeper without bound as $x$ increases.
  taylor_series: >-
    The Taylor series of $e^x$ at $0$ is $1 + x + x^2/2! + x^3/3! + \dots$, because every derivative of $e^x$ is $e^x$, which is $1$ at $0$, so the coefficients are $1/n!$.
lean_file: Examples/ExpOnReals
lean:
  continuous:
    - name: exp_is_continuous
      text: |-
        `Real.exp (x)` is $e^x$, and `IsContinuousRealFunction` is the high school definition in the [Lean formalization of continuous](/dictionary/definitions/continuous#lean).
        The theorem says that $x \mapsto e^x$ is continuous on $\reals$.
        Its proof uses Mathlib's theorem that $x \mapsto e^x$ is continuous, not differentiability as in the verdict above.
---
