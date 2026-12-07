---
title: Inverse Function
term: inverse function
applies_to: functions
synonyms: ['$f\invs$']
levels:
  high-school:
    text: |-
      Consider a function $f$ such that different inputs give different outputs.
      The _inverse function_ $f\invs$ of $f$ undoes $f$: if $f(x) = y$, then
      
      $$f\invs(y) = x.$$

      In other words, applying $f$ and then $f\invs$ gives back the input:
      
      $$f\invs(f(x)) = x$$
      
      for every $x$ in the domain of $f$.
  undergraduate:
    text: |-
      Consider a [bijective](/dictionary/definitions/bijective) function $f : X \to Y$.
      The _inverse function_ of $f$ is the function $f\invs : Y \to X$ such that, for all $x \in X$ and $y \in Y$,

      $$f\invs(y) = x \quad \text{if and only if} \quad f(x) = y.$$
properties:
  - |-
    A function $f : X \to Y$ has an inverse function if and only if $f$ is [bijective](/dictionary/definitions/bijective).
  - |-
    The [compositions](/dictionary/definitions/function-composition) of a function $f : X \to Y$ and its inverse function are the [identity functions](/dictionary/definitions/identity-function) of $X$ and $Y$:

    $$f\invs \circ f = \operatorname{id}_X \quad \text{and} \quad f \circ f\invs = \operatorname{id}_Y.$$
---
