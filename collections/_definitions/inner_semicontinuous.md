---
title: Inner Semicontinuous Set-Valued Map
term: inner semicontinuous
applies_to: set-valued maps
levels:
  undergraduate:
    context: Euclidean spaces
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : \reals^m \rightrightarrows \reals^n$ and a point $x \in \reals^m$.
      The map $F$ is _inner semicontinuous_ at $x$ if

      $$\lim_{y \to x} d(z, F(y)) = 0 \quad \text{for every } z \in F(x),$$

      where $d(z, F(y)) = \inf_{w \in F(y)} \norm{z - w}$ is the distance from $z$ to the set $F(y)$, and $d(z, \emptyset) = \infty$.
  graduate:
    context: metric spaces (Rockafellar and Wets)
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [metric spaces](/dictionary/definitions/metric-space) and a point $x \in X$.
      The map $F$ is _inner semicontinuous_ at $x$ if $F(x) \subseteq \liminf_{y \to x} F(y)$: for every $z \in F(x)$ and every [sequence](/dictionary/definitions/sequence) $y_n \to x$, there are points $z_n \in F(y_n)$ (for $n$ large enough) such that $z_n \to z$.
properties:
  - |-
    If $X$ and $Y$ are [metric spaces](/dictionary/definitions/metric-space), then $F$ is inner semicontinuous at $x$ if and only if $F$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$.
  - |-
    For a function $f : X \to Y$ between [metric spaces](/dictionary/definitions/metric-space), the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto \setdef{f(y)}$ is inner semicontinuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.
  - |-
    A [set-valued map](/dictionary/definitions/set-valued-map) that is inner semicontinuous and [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) at $x$ is [continuous in the inner–outer sense](/dictionary/definitions/continuous-setvalued-inner-outer) at $x$.
---
