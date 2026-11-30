---
published: false
title: Lower Semicontinuous Function
term: lower semicontinuous
applies_to: functions
synonyms: [lower semi-continuous, l.s.c.]
levels:
  undergraduate:
    context: metric spaces
    text: |-
      Consider a function $f : X \to \reals$ on a [metric space](/dictionary/definitions/metric-space) $X$ and a point $x \in X$.
      The function $f$ is _lower semicontinuous_ at $x$ if for every $\varepsilon > 0$, there exists $\delta > 0$ such that

      $$f(y) > f(x) - \varepsilon \quad \text{for every } y \in X \text{ such that } d(x, y) < \delta.$$

      Values of $f$ near $x$ can be much larger than $f(x)$, but not much smaller.
      The function $f$ is _lower semicontinuous_ if $f$ is lower semicontinuous at every point of $X$.
  graduate:
    context: topological spaces, extended real values
    text: |-
      Consider a function $f : X \to [-\infty, \infty]$ on a [topological space](/dictionary/definitions/topological-space) $X$.
      The function $f$ is _lower semicontinuous_ if the set

      $$\setdef{x \in X \suchthat f(x) > \alpha}$$

      is [open](/dictionary/definitions/open-set) for every [real number](/dictionary/definitions/real-number) $\alpha$.
properties:
  - |-
    A function $f$ on a [metric space](/dictionary/definitions/metric-space) is lower semicontinuous at $x$ if and only if

    $$\liminf_{n \to \infty} f(x_n) \geq f(x)$$

    for every [sequence](/dictionary/definitions/sequence) $x_n \to x$.
  - |-
    A function $f$ is lower semicontinuous if and only if $-f$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous).
  - |-
    A function $f$ is [continuous](/dictionary/definitions/continuous) if and only if $f$ is lower semicontinuous and upper semicontinuous.
  - |-
    A function $f : X \to \reals$ is lower semicontinuous if and only if its epigraph

    $$\setdef{(x, t) \in X \times \reals \suchthat t \geq f(x)}$$

    is a [closed set](/dictionary/definitions/closed-set) in $X \times \reals$.
  - |-
    A function $f : X \to \reals$ is lower semicontinuous at $x$ if and only if the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto [f(y), \infty)$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued) at $x$.
  - |-
    A function $f : X \to \reals$ is lower semicontinuous at $x$ if and only if the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto (-\infty, f(y)]$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$.
  - |-
    A lower semicontinuous function $f : K \to (-\infty, \infty]$ on a nonempty [compact](/dictionary/definitions/compact) set $K$ attains its [infimum](/dictionary/definitions/infimum).
    This is why lower semicontinuity is the usual assumption for existence of [minimizers](/dictionary/definitions/minimizer) in optimization.
  - |-
    The pointwise [supremum](/dictionary/definitions/supremum) of a family of continuous functions is lower semicontinuous.
---
A [set-valued map](/dictionary/definitions/set-valued-map) can also be [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued), but that definition is not the same as this one applied to the values: the map $x \mapsto \setdef{f(x)}$ is lower semicontinuous only when $f$ is continuous.
See [Lower Semicontinuity: Functions vs. Set-Valued Maps](/dictionary/distinctions/lower-semicontinuous-function-vs-set-valued).
