---
title: Sequentially Continuous Function
term: sequentially continuous
applies_to: functions
levels:
  high-school:
    text: |-
      Consider a function $f : \reals \to \reals$.
      The function $f$ is _sequentially continuous_ if, for every [sequence](/dictionary/definitions/sequence) $(x_n)$ in $\reals$ that [converges](/dictionary/definitions/convergent-sequence) to a number $x \in \reals$, the sequence $(f(x_n))$ converges to $f(x)$.
  undergraduate:
    text: |-
      Consider a function $f : \reals^n \to \reals^m$.
      The function $f$ is _sequentially continuous_ if, for every [sequence](/dictionary/definitions/sequence) $(x_n)$ in $\reals^n$ that [converges](/dictionary/definitions/convergent-sequence) to a point $x \in \reals^n$, the sequence $(f(x_n))$ converges to $f(x)$.
  graduate:
    context: topological spaces
    text: |-
      Consider a function $f : X \to Y$ between [topological spaces](/dictionary/definitions/topological-space).
      The function $f$ is _sequentially continuous_ if, for every [sequence](/dictionary/definitions/sequence) $(x_n)$ in $X$ and every point $x \in X$, $x_n \to x$ implies $f(x_n) \to f(x)$.
      Here, $x_n \to x$ means that for every [open set](/dictionary/definitions/open-set) $U$ containing $x$, there is $N$ such that $x_n \in U$ for all $n \geq N$.
properties:
  - |-
    Every [continuous](/dictionary/definitions/continuous) function is sequentially continuous.
  - |-
    A function on a [first-countable](/dictionary/definitions/first-countable) space, such as a [metric space](/dictionary/definitions/metric-space), is continuous if and only if it is sequentially continuous.
---
