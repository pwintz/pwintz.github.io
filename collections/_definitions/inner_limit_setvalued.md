---
published: false
title: Inner Limit of a Set-Valued Map
term: inner limit (of a set-valued map)
applies_to: set-valued maps
synonyms: [limit inferior of a set-valued map, limit infimum of a set-valued function, lower limit of a set-valued map, '$\liminf_{y \to x} F(y)$']
levels:
  undergraduate:
    context: metric spaces
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [metric spaces](/dictionary/definitions/metric-space) and a point $x \in X$.
      The _inner limit_ of $F$ at $x$ is the set of all points $z \in Y$ such that, for every [sequence](/dictionary/definitions/sequence) $y_n \to x$, there are points $z_n \in F(y_n)$ that converge to $z$:

      $$\liminf_{y \to x} F(y) = \setdef{z \in Y \suchthat \; \begin{aligned} & \text{for every } y_n \to x, \text{ there exist } \\ & z_n \in F(y_n) \text{ such that } z_n \to z \end{aligned}},$$

      where the points $z_n$ must exist for every $n$ large enough.
      The sequence $(y_n)$ may contain the point $x$ itself.
  graduate:
    context: topological spaces
    text: |-
      Consider a [set-valued map](/dictionary/definitions/set-valued-map) $F : X \rightrightarrows Y$ between [topological spaces](/dictionary/definitions/topological-space) and a point $x \in X$.
      The _inner limit_ of $F$ at $x$ is the set of all points $z \in Y$ such that, for every [neighborhood](/dictionary/definitions/neighborhood) $V$ of $z$, there is a neighborhood $U$ of $x$ such that

      $$F(y) \cap V \neq \emptyset \quad \text{for every } y \in U.$$
properties:
  - |-
    The inner limit is a [subset](/dictionary/definitions/subset) of the [closure](/dictionary/definitions/closure) of $F(x)$, which is a subset of the [outer limit](/dictionary/definitions/outer-limit-setvalued):

    $$\liminf_{y \to x} F(y) \subseteq \closure{F(x)} \subseteq \limsup_{y \to x} F(y).$$
  - |-
    The inner limit is a [closed set](/dictionary/definitions/closed-set), even if the sets $F(y)$ are not closed.
  - |-
    The map $F$ is [inner semicontinuous](/dictionary/definitions/inner-semicontinuous) at $x$ if and only if

    $$F(x) \subseteq \liminf_{y \to x} F(y).$$
  - |-
    The map $F$ is [continuous in the inner–outer sense](/dictionary/definitions/continuous-setvalued-inner-outer) at $x$ if and only if

    $$\liminf_{y \to x} F(y) = \limsup_{y \to x} F(y) = F(x).$$
  - |-
    If $X$ and $Y$ are [metric spaces](/dictionary/definitions/metric-space), then $z$ is in the inner limit of $F$ at $x$ if and only if, for every $\varepsilon > 0$, there is a $\delta > 0$ such that

    $$d(z, F(y)) < \varepsilon \quad \text{for every } y \in X \text{ such that } d(x, y) < \delta,$$

    where $d(z, F(y))$ is the [distance to the set](/dictionary/definitions/distance-to-a-set) $F(y)$ and $d(z, \emptyset) = \infty$.
  - |-
    If $X$ and $Y$ are [metric spaces](/dictionary/definitions/metric-space), then the inner limit of $F$ at $x$ is the [intersection](/dictionary/definitions/set-intersection) of the [inner limits](/dictionary/definitions/inner-limit-sets) of the sequences of sets $(F(y_n))$ over all sequences $y_n \to x$:

    $$\liminf_{y \to x} F(y) = \bigcap_{y_n \to x} \liminf_{n \to \infty} F(y_n).$$
---
### Whether the point itself counts

The sequences $y_n \to x$ include the constant sequence $y_n = x$, so the inner limit is a [subset](/dictionary/definitions/subset) of the closure of $F(x)$.
If $y_n = x$ is not allowed, then the inner limit can be larger.
See [this example](/dictionary/examples/f-x-eq-minus-1-1-for-x-neq-0-f-0-eq-set-0), whose inner limit at $0$ is $\setdef{0}$, but would be $[-1, 1]$ if $y_n = 0$ were not allowed.

The [limit inferior of a function](/dictionary/definitions/liminf-function) with values in $\reals$ follows the opposite convention in this dictionary.
That is, the limit inferior of a function does not depend on the value of the function at the point.

### Empty values

If there are points $y_n \to x$ such that $F(y_n) = \emptyset$ for every $n$, then the inner limit of $F$ at $x$ is empty, because no point of $F(y_n)$ exists.
Some authors use only the points $y$ such that $F(y)$ is nonempty, which can make the inner limit larger.
The outer limit is the same under both conventions.

### Names and notation

The inner limit is also called the _limit inferior_ or the _lower limit_ of $F$ at $x$.
Some authors write $\operatorname{Liminf}_{y \to x} F(y)$, with a capital L, to distinguish the inner limit from the limit inferior of a function with values in $\reals$.

The inner limit uses the [topology](/dictionary/definitions/topology) of $Y$, so it is not the analog of the set-theoretic [limit inferior of a sequence of sets](/dictionary/definitions/liminf-sets), which depends only on which elements are in which sets.
