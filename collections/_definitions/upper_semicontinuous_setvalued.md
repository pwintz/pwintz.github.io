---
published: false
title: Upper Semicontinuous Set-Valued Map
term: upper semicontinuous
applies_to: set-valued maps
synonyms: [upper hemicontinuous]
levels:
  graduate:
    context: set-valued analysis (Berge)
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ and a point $x$.
      The map $F$ is _upper semicontinuous_ at $x$ if for every [open set](/dictionary/definitions/open-set) $U$ containing $F(x)$, there is a [neighborhood](/dictionary/definitions/neighborhood) $V$ of $x$ such that $F(y) \subseteq U$ for all $y \in V$.
properties:
  - |-
    A [set-valued map](/dictionary/definitions/set-valued-map) $F$ is upper semicontinuous at every point of $X$ if and only if the set

    $$\setdef{x \in X \suchthat F(x) \subseteq U}$$

    is [open](/dictionary/definitions/open-set) for every open set $U$ in $Y$.
  - |-
    If $Y$ is a [metric space](/dictionary/definitions/metric-space), $F$ is upper semicontinuous at $x$, and $F(x)$ is a [closed set](/dictionary/definitions/closed-set), then $F$ is [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) at $x$.
  - |-
    If $F$ is upper semicontinuous and $F(x)$ is [compact](/dictionary/definitions/compact) for every $x$, then the image $F(K) = \bigcup_{x \in K} F(x)$ of every compact set $K$ is compact.
  - |-
    For a function $f : X \to Y$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto \setdef{f(y)}$ is upper semicontinuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.
  - |-
    For a function $f : X \to \reals$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto (-\infty, f(y)]$ is upper semicontinuous at $x$ if and only if $f$ is an [upper semicontinuous function](/dictionary/definitions/upper-semicontinuous) at $x$.
  - |-
    For a function $f : X \to \reals$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto [f(y), \infty)$ is upper semicontinuous at $x$ if and only if $f$ is a [lower semicontinuous function](/dictionary/definitions/lower-semicontinuous) at $x$.
  - |-
    A [set-valued map](/dictionary/definitions/set-valued-map) that is upper semicontinuous and [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$ is [continuous in the upper–lower sense](/dictionary/definitions/continuous-setvalued-upper-lower) at $x$.
---

This definition is not the same as the [upper semicontinuous function](/dictionary/definitions/upper-semicontinuous) definition applied to the values of $F$.
See [Upper Semicontinuity: Functions vs. Set-Valued Maps](/dictionary/distinctions/upper-semicontinuous-function-vs-set-valued).
