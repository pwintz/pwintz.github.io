---
published: false
title: Limit of a Function
term: limit (of a function)
applies_to: functions
synonyms: [two-sided limit, '$\lim_{x \to a} f(x)$']
levels:
  high-school:
    text: |-
      Consider a function $f$ and a number $a$, and let $x$ get close to, but not equal to, $a$.
      The _limit_ of $f(x)$ as $x$ approaches $a$ is the number that $f(x)$ gets close to.

      The limit of $f$ is written as 

      $$\lim_{x \to a} f(x).$$
  undergraduate:
    text: |-
      Consider a function $f$ defined near $a$, except possibly at $a$.
      We write 
      
      $$\lim_{x \to a} f(x) = L$$ 
      
      and call $L$ the _limit_ of $f$ at $a$, if for every $\varepsilon > 0$ there is a $\delta > 0$ such that

      $$\abs{f(x) - L} < \varepsilon \quad \text{whenever } 0 < \abs{x - a} < \delta.$$
    figure:
      widget: function-limit
      params:
        function: quotient
        epsilon: 0.5
      caption: |-
        The graph of $f$ near $a$, its limit $L$, the numbers within $\varepsilon$ of $L$, and the $x$ within $\delta$ of $a$.
properties:
  - |-
    The limit at $a$ exists if and only if the [left limit](/dictionary/definitions/left-limit) and the [right limit](/dictionary/definitions/right-limit) at $a$ both exist and are equal.
  - |-
    The value $f(a)$, and whether it is defined, does not affect the limit at $a$.
    The function $f$ is [continuous](/dictionary/definitions/continuous) at $a$ when the limit equals $f(a)$.
lean_file: Definitions/LimitOfFunction
lean:
  high-school:
    - text: |-
        The high school level describes the limit as the number that $f(x)$ gets close to.
        It does not say how close, so it has no statement in Lean.
        The undergraduate level makes "close" precise with $\varepsilon$ and $\delta$.
  undergraduate:
    - name: HasLimitAt
      text: |-
        `HasLimitAt f L a` says that $\lim_{x \to a} f(x) = L$: for every $\varepsilon > 0$, there is a $\delta > 0$ such that $\abs{f(x) - L} < \varepsilon$ whenever $0 < \abs{x - a} < \delta$.
        The two inequalities $0 < \abs{x - a} < \delta$ become `0 < |x - a| ∧ |x - a| < δ`, and "whenever" becomes `→`.
        The text allows $f$ to be defined only near $a$, and possibly not at $a$, but in Lean, a function `f : ℝ → ℝ` has a value at every real number.
        This does not change the limit, which depends only on the values $f(x)$ for $x$ near $a$ with $x \neq a$.
    - name: hasLimitAt_iff_tendsto
      mathlib: [Filter.Tendsto, nhdsWithin, nhds]
      text: |-
        Mathlib states limits with filters, which describe what happens near a point.
        `Filter.Tendsto f (nhdsWithin a {x : ℝ | x ≠ a}) (nhds L)` says that $f(x)$ approaches $L$ as $x$ approaches $a$ with $x \neq a$.
        The theorem says that Mathlib's limit is the same as the undergraduate definition.
---
