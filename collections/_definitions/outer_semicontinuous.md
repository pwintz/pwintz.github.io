---
published: false
title: Outer Semicontinuous Set-Valued Map
term: outer semicontinuous
applies_to: set-valued maps
levels:
  graduate:
    context: set-valued analysis (Rockafellar and Wets)
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ and a point $x$.
      The map $F$ is _outer semicontinuous_ at $x$ if $\limsup_{y \to x} F(y) \subseteq F(x)$: whenever $y_n \to x$, $z_n \in F(y_n)$, and $z_n \to z$, then $z \in F(x)$.
properties:
  - |-
    $F$ is outer semicontinuous everywhere if and only if its graph is closed.
  - |-
    If $F$ is outer semicontinuous at $x$, then $F(x)$ is a [closed set](/dictionary/definitions/closed-set).
  - |-
    If $F : \reals^m \rightrightarrows \reals^n$ is outer semicontinuous at $x$ and locally [bounded](/dictionary/definitions/bounded) at $x$, then $F$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued) at $x$.
  - |-
    If $F : \reals^m \rightrightarrows \reals^n$ has closed values and is locally [bounded](/dictionary/definitions/bounded) at $x$, then $F$ is outer semicontinuous at $x$ if and only if for every $\varepsilon > 0$, there exists $\delta > 0$ such that

    $$F(x + \delta \mathbb{B}) \subseteq F(x) + \varepsilon \mathbb{B},$$

    where $\mathbb{B}$ is the closed unit [ball](/dictionary/definitions/ball).
  - |-
    For a function $f : X \to Y$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto \setdef{f(y)}$ is outer semicontinuous if and only if the [graph](/dictionary/definitions/graph-of-function) of $f$ is closed.
---
