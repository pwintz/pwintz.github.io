---
title: Lower Limit Topology
term: lower limit topology
applies_to: the real numbers
synonyms: [right half-open interval topology]
levels:
  undergraduate:
    context: topological spaces
    text: |-
      The _lower limit topology_ is the [topology](/dictionary/definitions/topology) on $\reals$ whose [open sets](/dictionary/definitions/open-set) are the [unions](/dictionary/definitions/set-union) of [half-open intervals](/dictionary/definitions/half-open-interval) of the form $[a, b)$.
properties:
  - |-
    The [half-open intervals](/dictionary/definitions/half-open-interval) $[a, b)$ form a [basis](/dictionary/definitions/topological-basis) for the lower limit topology.
  - |-
    Every [half-open interval](/dictionary/definitions/half-open-interval) $[a, b)$ is both open and [closed](/dictionary/definitions/closed-set) in the lower limit topology.
  - |-
    Every set that is open in the standard topology on $\reals$ is open in the lower limit topology, but not the other way around.
---
The set $\reals$ with the lower limit topology is called the _Sorgenfrey line_.
See [this example](/dictionary/examples/the-sorgenfrey-line-the-reals-with-half-open).

In the lower limit topology, a [sequence](/dictionary/definitions/sequence) $(x_n)$ converges to $x$ if and only if $x_n \to x$ in the standard topology and there is $N$ such that $x_n \geq x$ for all $n \geq N$.

The _upper limit topology_ is defined in the same way, using the [half-open intervals](/dictionary/definitions/half-open-interval) $(a, b]$.
