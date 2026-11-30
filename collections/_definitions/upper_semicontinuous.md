---
published: false
title: Upper Semicontinuous Function
term: upper semicontinuous
applies_to: functions
synonyms: [upper semi-continuous, u.s.c.]
levels:
  undergraduate:
    context: metric spaces
    text: |-
      Consider a function $f : X \to \reals$ on a [metric space](/dictionary/definitions/metric-space) $X$ and a point $x \in X$.
      The function $f$ is _upper semicontinuous_ at $x$ if for every $\varepsilon > 0$, there exists $\delta > 0$ such that

      $$f(y) < f(x) + \varepsilon \quad \text{for every } y \in X \text{ such that } d(x, y) < \delta.$$

      Values of $f$ near $x$ can be much smaller than $f(x)$, but not much larger.
      The function $f$ is _upper semicontinuous_ if $f$ is upper semicontinuous at every point of $X$.
  graduate:
    context: topological spaces, extended real values
    text: |-
      Consider a function $f : X \to [-\infty, \infty]$ on a [topological space](/dictionary/definitions/topological-space) $X$.
      The function $f$ is _upper semicontinuous_ if the set

      $$\setdef{x \in X \suchthat f(x) < \alpha}$$

      is [open](/dictionary/definitions/open-set) for every [real number](/dictionary/definitions/real-number) $\alpha$.
properties:
  - |-
    A function $f$ on a [metric space](/dictionary/definitions/metric-space) is upper semicontinuous at $x$ if and only if

    $$\limsup_{n \to \infty} f(x_n) \leq f(x)$$

    for every [sequence](/dictionary/definitions/sequence) $x_n \to x$.
  - |-
    A function $f$ is upper semicontinuous if and only if $-f$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous).
  - |-
    A function $f$ is [continuous](/dictionary/definitions/continuous) if and only if $f$ is upper semicontinuous and lower semicontinuous.
  - |-
    A function $f : X \to \reals$ is upper semicontinuous if and only if its hypograph

    $$\setdef{(x, t) \in X \times \reals \suchthat t \leq f(x)}$$

    is a [closed set](/dictionary/definitions/closed-set) in $X \times \reals$.
  - |-
    A function $f : X \to \reals$ is upper semicontinuous at $x$ if and only if the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto (-\infty, f(y)]$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued) at $x$.
  - |-
    A function $f : X \to \reals$ is upper semicontinuous at $x$ if and only if the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto [f(y), \infty)$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$.
  - |-
    An upper semicontinuous function $f : K \to [-\infty, \infty)$ on a nonempty [compact](/dictionary/definitions/compact) set $K$ attains its [supremum](/dictionary/definitions/supremum).
  - |-
    The pointwise [infimum](/dictionary/definitions/infimum) of a family of continuous functions is upper semicontinuous.
  - |-
    If $X$ is a normal [topological space](/dictionary/definitions/topological-space), $g : X \to \reals$ is upper semicontinuous, $h : X \to \reals$ is lower semicontinuous, and $g \leq h$, then there is a continuous function $f : X \to \reals$ such that $g \leq f \leq h$ (the Katětov–Tong insertion theorem).
---
A [set-valued map](/dictionary/definitions/set-valued-map) can also be [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued), but that definition is not the same as this one applied to the values: the map $x \mapsto \setdef{f(x)}$ is upper semicontinuous only when $f$ is continuous.
See [Upper Semicontinuity: Functions vs. Set-Valued Maps](/dictionary/distinctions/upper-semicontinuous-function-vs-set-valued).
