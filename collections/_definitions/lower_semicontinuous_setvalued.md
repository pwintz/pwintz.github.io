---
published: false
title: Lower Semicontinuous Set-Valued Map
term: lower semicontinuous
applies_to: set-valued maps
synonyms: [lower hemicontinuous]
levels:
  graduate:
    context: set-valued analysis (Berge)
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ and a point $x$.
      The map $F$ is _lower semicontinuous_ at $x$ if for every [open set](/dictionary/definitions/open-set) $U$ that intersects $F(x)$, there is a [neighborhood](/dictionary/definitions/neighborhood) $V$ of $x$ such that $F(y)$ intersects $U$ for all $y \in V$.
properties:
  - |-
    A [set-valued map](/dictionary/definitions/set-valued-map) $F$ is lower semicontinuous at every point of $X$ if and only if the set

    $$\setdef{x \in X \suchthat F(x) \cap U \neq \emptyset}$$

    is [open](/dictionary/definitions/open-set) for every open set $U$ in $Y$.
  - |-
    For a function $f : X \to Y$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto \setdef{f(y)}$ is lower semicontinuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.
  - |-
    For a function $f : X \to \reals$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto [f(y), \infty)$ is lower semicontinuous at $x$ if and only if $f$ is an [upper semicontinuous function](/dictionary/definitions/upper-semicontinuous) at $x$.
  - |-
    For a function $f : X \to \reals$, the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto (-\infty, f(y)]$ is lower semicontinuous at $x$ if and only if $f$ is a [lower semicontinuous function](/dictionary/definitions/lower-semicontinuous) at $x$.
  - |-
    If $X$ is [paracompact](/dictionary/definitions/paracompact), $Y$ is a [Banach space](/dictionary/definitions/banach-space), and $F : X \rightrightarrows Y$ is lower semicontinuous with nonempty, closed, [convex](/dictionary/definitions/convex-set) values, then $F$ has a continuous selection: a continuous function $f : X \to Y$ such that $f(x) \in F(x)$ for every $x$ (the Michael selection theorem).
---

This definition is not the same as the [lower semicontinuous function](/dictionary/definitions/lower-semicontinuous) definition applied to the values of $F$.
See [Lower Semicontinuity: Functions vs. Set-Valued Maps](/dictionary/distinctions/lower-semicontinuous-function-vs-set-valued).
