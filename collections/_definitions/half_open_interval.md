---
title: Half-Open Interval
term: half-open interval
applies_to: sets of real numbers
synonyms: [half-closed interval]
levels:
  high-school:
    text: |-
      Consider two [real numbers](/dictionary/definitions/real-number) $a$ and $b$ such that $a < b$.
      A _half-open interval_ from $a$ to $b$ is the set of the numbers between $a$ and $b$, together with exactly one of the endpoints $a$ and $b$.
      The half-open interval that contains $a$ is written $[a, b)$, and the half-open interval that contains $b$ is written $(a, b]$.
  undergraduate:
    text: |-
      Consider $a, b \in \reals$ such that $a < b$.
      The _half-open intervals_ from $a$ to $b$ are the sets

      $$[a, b) = \setdef{x \in \reals \suchthat a \leq x < b} \quad \text{and} \quad (a, b] = \setdef{x \in \reals \suchthat a < x \leq b}.$$
properties:
  - |-
    In $\reals$ with the standard [topology](/dictionary/definitions/topology), every half-open interval is neither [open](/dictionary/definitions/open-set) nor [closed](/dictionary/definitions/closed-set).
  - |-
    If $a < b < c$, then the [union](/dictionary/definitions/set-union) of $[a, b)$ and $[b, c)$ is another half-open interval $[a, c)$.
---
A square bracket means that the endpoint is in the interval, and a parenthesis means that the endpoint is not in the interval.
Some authors write $\left[a, b\right[$ for $[a, b)$ and $\left]a, b\right]$ for $(a, b]$.

An interval that contains both of its endpoints is a [closed interval](/dictionary/definitions/closed-interval), and an interval that contains neither of its endpoints is an [open interval](/dictionary/definitions/open-interval).
