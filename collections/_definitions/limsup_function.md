---
published: false
title: Limit Superior of a Function
term: limit superior (of a function)
applies_to: functions
synonyms: [limit supremum of a function, '$\limsup_{x \to a} f(x)$']
levels:
  high-school:
    text: |-
      Consider a [function](/dictionary/definitions/function) $f : \reals \to \reals$ and a number $a$.
      The _limit superior_ of $f$ at $a$ is

      $$\limsup_{x \to a} f(x) = \lim_{\delta \to 0^+} \, \sup \setdef{f(x) \suchthat 0 < \abs{x - a} < \delta}.$$

      That is, take the [supremum](/dictionary/definitions/supremum) of the values $f(x)$ at the points $x \neq a$ that are within a distance $\delta$ of $a$, and then let $\delta$ decrease to $0$.
  undergraduate:
    context: metric spaces
    text: |-
      Consider a [function](/dictionary/definitions/function) $f : D \to \reals$ on a [subset](/dictionary/definitions/subset) $D$ of a [metric space](/dictionary/definitions/metric-space) $X$, and a [limit point](/dictionary/definitions/limit-point) $a \in X$ of $D$.
      The _limit superior_ of $f$ at $a$ is

      $$\limsup_{x \to a} f(x) = \lim_{\delta \to 0^+} \, \sup \setdef{f(x) \suchthat x \in D \text{ and } 0 < d(x, a) < \delta}.$$
  graduate:
    context: topological spaces
    text: |-
      Consider a [function](/dictionary/definitions/function) $f : D \to [-\infty, \infty]$ on a [subset](/dictionary/definitions/subset) $D$ of a [topological space](/dictionary/definitions/topological-space) $X$, and a [limit point](/dictionary/definitions/limit-point) $a \in X$ of $D$.
      The _limit superior_ of $f$ at $a$ is

      $$\limsup_{x \to a} f(x) = \inf_{U} \, \sup \setdef{f(x) \suchthat x \in D \cap U \text{ and } x \neq a},$$

      where the [infimum](/dictionary/definitions/infimum) is over all [neighborhoods](/dictionary/definitions/neighborhood) $U$ of $a$.
properties:
  - |-
    Every function has a limit superior at $a$ in the extended [real numbers](/dictionary/definitions/real-number) $[-\infty, \infty]$, even if the function has no [limit](/dictionary/definitions/limit-of-function) at $a$.
  - |-
    The [limit inferior](/dictionary/definitions/liminf-function) is less than or equal to the limit superior:

    $$\liminf_{x \to a} f(x) \leq \limsup_{x \to a} f(x).$$
  - |-
    For every [real number](/dictionary/definitions/real-number) $L$,

    $$\lim_{x \to a} f(x) = L \quad \text{if and only if} \quad \liminf_{x \to a} f(x) = \limsup_{x \to a} f(x) = L.$$
  - |-
    In a [metric space](/dictionary/definitions/metric-space), the limit superior of $f$ at $a$ is the largest limit, allowing $\pm \infty$, of a [sequence](/dictionary/definitions/sequence) $(f(x_n))$ such that $x_n \to a$ and $x_n \neq a$ for every $n$.
  - |-
    Changing the sign of a function turns its limit inferior into a limit superior:

    $$\limsup_{x \to a} (-f(x)) = -\liminf_{x \to a} f(x).$$
  - |-
    If $a$ is in the domain of $f$, then $f$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous) at $a$ if and only if

    $$\limsup_{x \to a} f(x) \leq f(a).$$
---
### Whether the point itself counts

The limit superior of $f$ at $a$ does not depend on $f(a)$, because $0 < \abs{x - a}$ leaves out $x = a$.
Some authors, especially in optimization, include $x = a$:

$$\lim_{\delta \to 0^+} \, \sup \setdef{f(x) \suchthat \abs{x - a} < \delta}.$$

This number is the larger of $f(a)$ and the limit superior defined on this page.
See [this example](/dictionary/examples/removable-point-value), where the limit superior at $0$ is $0$ if $x = 0$ is left out, and is $1$ if $x = 0$ is included.

The [outer limit of a set-valued map](/dictionary/definitions/outer-limit-setvalued), which uses the same notation, includes the point itself.

### Limits at infinity and one-sided limits

Other kinds of limits have a limit superior too, which uses a different set of points $x$:

- **At infinity:** $\limsup_{x \to \infty} f(x) = \lim_{M \to \infty} \sup \setdef{f(x) \suchthat x > M}$.
- **From the right:** $\limsup_{x \to a^+} f(x) = \lim_{\delta \to 0^+} \sup \setdef{f(x) \suchthat a < x < a + \delta}$.
  For example, one of the four [Dini derivatives](/dictionary/definitions/dini-derivative) is the limit superior from the right of a difference quotient.

The [limit superior of a sequence](/dictionary/definitions/limsup) is also similar, but it uses the terms $a_k$ such that $k \geq n$, and then lets $n$ increase to $\infty$.
All of these are special cases of the limit superior along a filter base, which is the graduate level of [limit superior](/dictionary/definitions/limsup).
