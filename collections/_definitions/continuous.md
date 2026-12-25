---
title: Continuous Function
term: continuous
applies_to: functions
levels:
  elementary:
    text: |-
      Think of a function $y = f(x)$. 
      The graph of $f(x)$ is a plot that shows the value of $y$ for each values of $x$ by plotting the value of $x$ on a horizontal axis and the value $y = f(x)$ on the vertical axis. 
      The function is _continuous_ if you can draw its graph without lifting your pencil.
    caveat: >-
      This only works when the domain is one unbroken interval.
      The function $x \mapsto 1/x$ is continuous, but its graph comes in two pieces because $0$ is not in its domain.
  high-school:
    text: |-
      Consider a function $f$.
      The function $f$ is _continuous_ if

      $$\lim_{x \to a} f(x) = f(a)$$

      for every $a$ in the domain of $f$.
  undergraduate:
    context: metric spaces
    text: |-
      Consider a function $f : X \to Y$ between [metric spaces](/dictionary/definitions/metric-space).
      The function $f$ is _continuous_ if for every $x \in X$ and every $\varepsilon > 0$, there exists $\delta > 0$ such that

      $$d(f(x), f(y)) < \varepsilon \quad \text{for every } y \in X \text{ with } d(x, y) < \delta.$$
      
      The choice of $\delta$ may depend on both $\varepsilon$ and $x$.
  graduate:
    context: topological spaces
    text: |-
      Consider a function $f : X \to Y$ between topological spaces.
      The function $f$ is _continuous_ if the [preimage](/dictionary/definitions/preimage) $f^{-1}(V)$ is open in $X$ for every [open set](/dictionary/definitions/open-set) $V$ in $Y$.
properties:
  - |-
    Sums, products, and [compositions](/dictionary/definitions/function-composition) of continuous functions are continuous.
  - |-
    Continuous images of [compact](/dictionary/definitions/compact) sets are compact, and continuous images of [connected](/dictionary/definitions/connected) sets are connected.
  - |-
    A continuous function on $[a, b]$ takes every value between $f(a)$ and $f(b)$ (the intermediate value theorem).
lean_file: Definitions/Continuous
lean:
  elementary:
    - text: |-
        The elementary level describes drawing a graph without lifting your pencil.
        This is a picture, not a condition, so it has no statement in Lean.
        The high school level states the same idea as a condition on limits.
  high-school:
    - name: IsContinuousRealFunction
      text: |-
        `IsContinuousRealFunction f` says that for every real number $a$, the limit of $f(x)$ as $x$ approaches $a$ is $f(a)$.
        It uses `HasLimitAt`, the Lean definition of the [limit of a function](/dictionary/definitions/limit-of-function).
        The text allows $f$ to have a smaller domain, but in Lean, a function `f : ℝ → ℝ` has a value at every real number, so this definition applies only to functions defined on all of $\reals$.
        See [this example](/dictionary/examples/sin-x-over-x).
  undergraduate:
    - name: IsContinuousBetweenMetricSpaces
      text: |-
        `IsContinuousBetweenMetricSpaces f` says that for every $x \in X$ and every $\varepsilon > 0$, there is a $\delta > 0$ such that $d(f(x), f(y)) < \varepsilon$ for every $y \in X$ such that $d(x, y) < \delta$, as in the text.
        Lean writes the distance $d(x, y)$ as `dist x y`.
    - name: isContinuousRealFunction_iff
      text: |-
        The theorem says that the high school definition is the undergraduate definition for $X = Y = \reals$, where the distance is $d(x, y) = \abs{x - y}$.
  graduate:
    - name: continuous_iff_preimage_of_open_is_open
      mathlib: [Continuous, IsOpen]
      text: |-
        Mathlib's `Continuous f` is the graduate definition.
        The theorem says that `Continuous f` holds exactly if the preimage $f\invs(V)$ of every open set $V$ in $Y$ is open in $X$, as in the text.
        The preimage $f\invs(V)$ is written as the set `{x : X | f (x) ∈ V}`, and `IsOpen V` says that $V$ is open.
    - name: isContinuousBetweenMetricSpaces_iff_continuous
      text: |-
        The theorem says that the undergraduate definition is the same as Mathlib's `Continuous f` for functions between metric spaces, whose open sets come from their distances.
---
