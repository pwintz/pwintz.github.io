---
published: false
title: Outer Limit of a Set-Valued Map
term: outer limit (of a set-valued map)
applies_to: set-valued maps
synonyms: [limit superior of a set-valued map, limit supremum of a set-valued function, upper limit of a set-valued map, '$\limsup_{y \to x} F(y)$']
levels:
  undergraduate:
    context: metric spaces
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [metric spaces](/dictionary/definitions/metric-space) and a point $x \in X$.
      The _outer limit_ of $F$ at $x$ is the set of all points $z \in Y$ such that, for some [sequence](/dictionary/definitions/sequence) $y_n \to x$, there are points $z_n \in F(y_n)$ that converge to $z$:

      $$\limsup_{y \to x} F(y) = \setdef{z \in Y \suchthat \; \begin{aligned} & \text{there exist } y_n \to x \text{ and } z_n \in F(y_n) \\ & \text{such that } z_n \to z \end{aligned}}.$$

      The sequence $(y_n)$ may contain the point $x$ itself.
  graduate:
    context: topological spaces
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [topological spaces](/dictionary/definitions/topological-space) and a point $x \in X$.
      The _outer limit_ of $F$ at $x$ is the set of all points $z \in Y$ such that, for every [neighborhood](/dictionary/definitions/neighborhood) $V$ of $z$ and every neighborhood $U$ of $x$,

      $$F(y) \cap V \neq \emptyset \quad \text{for some } y \in U.$$
properties:
  - |-
    The outer limit contains the [closure](/dictionary/definitions/closure) of $F(x)$, which contains the [inner limit](/dictionary/definitions/inner-limit-setvalued):

    $$\liminf_{y \to x} F(y) \subseteq \closure{F(x)} \subseteq \limsup_{y \to x} F(y).$$
  - |-
    The outer limit is a [closed set](/dictionary/definitions/closed-set), even if the sets $F(y)$ are not closed.
  - |-
    The map $F$ is [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) at $x$ if and only if

    $$\limsup_{y \to x} F(y) \subseteq F(x).$$
  - |-
    A point $z$ is in the outer limit of $F$ at $x$ if and only if $(x, z)$ is in the [closure](/dictionary/definitions/closure) of the graph of $F$, which is the set $\setdef{(y, w) \in X \times Y \suchthat w \in F(y)}$.
  - |-
    If $X$ and $Y$ are [metric spaces](/dictionary/definitions/metric-space), then $z$ is in the outer limit of $F$ at $x$ if and only if, for every $\varepsilon > 0$, there is a point $y \in X$ such that

    $$d(x, y) < \varepsilon \quad \text{and} \quad d(z, F(y)) < \varepsilon,$$

    where $d(z, F(y))$ is the [distance to the set](/dictionary/definitions/distance-to-a-set) $F(y)$ and $d(z, \emptyset) = \infty$.
  - |-
    If $X$ and $Y$ are [metric spaces](/dictionary/definitions/metric-space), then the outer limit of $F$ at $x$ is the [union](/dictionary/definitions/set-union) of the [outer limits](/dictionary/definitions/outer-limit-sets) of the sequences of sets $(F(y_n))$ over all sequences $y_n \to x$:

    $$\limsup_{y \to x} F(y) = \bigcup_{y_n \to x} \limsup_{n \to \infty} F(y_n).$$
---
### Whether the point itself counts

The sequences $y_n \to x$ include the constant sequence $y_n = x$, so the outer limit contains $F(x)$.
If $y_n = x$ is not allowed, then the outer limit can be smaller.
See [this example](/dictionary/examples/f-x-eq-set-0-for-x-neq-0-f-0-eq-minus-1-1), whose outer limit at $0$ is $[-1, 1]$, but would be $\setdef{0}$ if $y_n = 0$ were not allowed.

The [limit superior of a function](/dictionary/definitions/limsup-function) with values in $\reals$ follows the opposite convention in this dictionary.
That is, the limit superior of a function does not depend on the value of the function at the point.

### Names and notation

The outer limit is also called the _limit superior_ or the _upper limit_ of $F$ at $x$.
Some authors write $\operatorname{Limsup}_{y \to x} F(y)$, with a capital L, to distinguish the outer limit from the limit superior of a function with values in $\reals$.

The outer limit uses the [topology](/dictionary/definitions/topology) of $Y$, so it is not the analog of the set-theoretic [limit superior of a sequence of sets](/dictionary/definitions/limsup-sets), which depends only on which elements are in which sets.
