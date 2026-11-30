---
published: false
title: Continuous Set-Valued Map (Upper and Lower)
term: continuous (upper and lower)
applies_to: set-valued maps
synonyms: [continuous (Berge), Vietoris continuous]
levels:
  graduate:
    context: set-valued analysis (Berge)
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [topological spaces](/dictionary/definitions/topological-space) and a point $x \in X$.
      The map $F$ is _continuous_ at $x$ if

      1. $F$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued) at $x$, and
      2. $F$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$.

      The map $F$ is _continuous_ if $F$ is continuous at every point of $X$.
properties:
  - |-
    For a function $f : X \to Y$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto \setdef{f(y)}$ is continuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.
  - |-
    If $Y$ is a [metric space](/dictionary/definitions/metric-space) and $F$ has nonempty [compact](/dictionary/definitions/compact) values, then $F$ is continuous at $x$ if and only if the Hausdorff distance between $F(y)$ and $F(x)$ converges to $0$ as $y \to x$.
  - |-
    If $X$ and $Y$ are [metric spaces](/dictionary/definitions/metric-space), $F(x)$ is a [closed set](/dictionary/definitions/closed-set), and $F$ is continuous at $x$, then $F$ is [continuous in the inner–outer sense](/dictionary/definitions/continuous-setvalued-inner-outer) at $x$.
---
Economists (for example, Aliprantis and Border) call upper and lower semicontinuous maps "upper and [lower hemicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued)," and call a map that is both "continuous."
Rockafellar and Wets use "continuous" for a different combination: [inner and outer semicontinuous](/dictionary/definitions/continuous-setvalued-inner-outer).
