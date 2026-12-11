---
published: false
title: Graphically Convergent Sequence
term: graphically convergent
applies_to: sequences of hybrid arcs, functions, and set-valued maps
synonyms: [graphical convergence]
levels:
  graduate:
    context: hybrid arcs (Goebel, Sanfelice, and Teel)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(\phi_i)$ of [hybrid arcs](/dictionary/definitions/hybrid-arc), and their [graphs](/dictionary/definitions/graph-of-function)

      $$\operatorname{gph} \phi_i = \setdef{\bigl(t, j, \phi_i(t, j)\bigr) \suchthat (t, j) \in \dom \phi_i}.$$

      The sequence $(\phi_i)$ is _graphically convergent_ if the sequence of graphs converges as a sequence of sets: the [outer limit](/dictionary/definitions/outer-limit-sets) and the [inner limit](/dictionary/definitions/inner-limit-sets) of the graphs are equal,

      $$\limsup_{i \to \infty} \operatorname{gph} \phi_i = \liminf_{i \to \infty} \operatorname{gph} \phi_i.$$

      The common set is the _graphical limit_ of $(\phi_i)$, written $\operatorname{gph-lim}_{i \to \infty} \phi_i$.
properties:
  - |-
    The graphical limit is a [closed set](/dictionary/definitions/closed-set), and it need not be the graph of a [hybrid arc](/dictionary/definitions/hybrid-arc).
  - |-
    If [hybrid arcs](/dictionary/definitions/hybrid-arc) $\phi_i$ and $\phi$ have the same [compact](/dictionary/definitions/compact) [hybrid time domain](/dictionary/definitions/hybrid-time-domain) and $\phi_i \to \phi$ [uniformly](/dictionary/definitions/uniform-convergence), then $(\phi_i)$ converges graphically to the graph of $\phi$.
  - |-
    Graphical convergence does not require the arcs to share a domain, so arcs whose jump times converge can converge graphically.
    For example, see [the maximal solutions $\phi_i$ of the timer $\dot{\tau} = 1$ on $C = [0, 1]$, $\tau^{+} = 0$ on $D = \setdef{1}$ from $\tau = 1/i$](/dictionary/examples/the-maximal-solutions-of-the-timer-from-tau-eq-1-over-i), whose jump times $j - 1/i$ converge to the jump times $j$ of the solution from $\tau = 0$.
  - |-
    Every sequence of [hybrid arcs](/dictionary/definitions/hybrid-arc) has a graphically convergent subsequence, because every sequence of [subsets](/dictionary/definitions/subset) of $\reals^m$ has a convergent subsequence (Rockafellar and Wets, _Variational Analysis_, Theorem 4.18), but the limit can be empty.
  - |-
    Graphical convergence of solutions is the convergence in the definitions of [nominally well-posed](/dictionary/definitions/nominally-well-posed) and [well-posed](/dictionary/definitions/well-posed-hybrid-system) [hybrid systems](/dictionary/definitions/hybrid-system).
---
Graphical convergence is also used for functions and [set-valued maps](/dictionary/definitions/set-valued-map) in general: a sequence of set-valued maps converges graphically if their graphs converge as sets (Rockafellar and Wets, _Variational Analysis_, Chapter 5).
Goebel and Teel applied graphical convergence to [hybrid arcs](/dictionary/definitions/hybrid-arc), because solutions of [hybrid systems](/dictionary/definitions/hybrid-system) from nearby initial states jump at nearby but different times, which rules out [uniform convergence](/dictionary/definitions/uniform-convergence).
