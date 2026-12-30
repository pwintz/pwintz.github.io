---
published: false
title: Continuous Set-Valued Map (Inner and Outer)
term: continuous (inner and outer)
applies_to: set-valued maps
synonyms: [continuous (Rockafellar and Wets), Painlevé–Kuratowski continuous]
levels:
  graduate:
    context: set-valued analysis (Rockafellar and Wets)
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [metric spaces](/dictionary/definitions/metric-space) and a point $x \in X$.
      The map $F$ is _continuous_ at $x$ if

      1. $F$ is [inner semicontinuous](/dictionary/definitions/inner-semicontinuous) at $x$, and
      2. $F$ is [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) at $x$.

      Equivalently, $F(y)$ converges to $F(x)$ as $y \to x$, in the sense that

      $$\liminf_{y \to x} F(y) = \limsup_{y \to x} F(y) = F(x).$$
properties:
  - |-
    For a function $f : X \to Y$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto \setdef{f(y)}$ is continuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.
  - |-
    If $F : \reals^m \rightrightarrows \reals^n$ is locally [bounded](/dictionary/definitions/bounded) at $x$ and has closed values, then $F$ is continuous at $x$ if and only if $F$ is [continuous in the upper–lower sense](/dictionary/definitions/continuous-setvalued-upper-lower) at $x$.
---
The limits in the display are the [inner limit](/dictionary/definitions/inner-limit-setvalued) and [outer limit](/dictionary/definitions/outer-limit-setvalued) of $F$ at $x$, which are defined like the [inner](/dictionary/definitions/inner-limit-sets) and [outer](/dictionary/definitions/outer-limit-sets) limits of a sequence of sets, using sequences $y_n \to x$.
