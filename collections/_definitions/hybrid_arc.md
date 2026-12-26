---
published: false
title: Hybrid Arc
term: hybrid arc
applies_to: hybrid systems
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      A _hybrid arc_ is a function $\phi \colon E \to \reals^n$, defined on a [hybrid time domain](/dictionary/definitions/hybrid-time-domain) $E$, such that, for every $j$, the function $t \mapsto \phi(t, j)$ is [locally absolutely continuous](/dictionary/definitions/locally-absolutely-continuous) on the interval

      $$I^j = \setdef{t \suchthat (t, j) \in E}.$$

      The value $\phi(t, j)$ is the state at the ordinary time $t$ after $j$ jumps.
    caveat: |-
      _Locally_ [absolutely continuous](/dictionary/definitions/absolutely-continuous) means absolutely continuous on every [compact](/dictionary/definitions/compact) interval contained in $I^j$, which matters when $I^j$ is of the form $[t_j, T)$ or $[t_j, \infty)$.
    figure:
      widget: hybrid-domain
      aspect: 1 / 1
      params:
        jumps: [0.8, 1.5, 2.2]
        T: 3
        arc: true
      alt: "A hybrid arc φ above its hybrid time domain, both against the ordinary time t, and a box at the bottom that names the kinds of hybrid arcs that φ is. In the domain, each number of jumps j has an interval of times, and a dashed segment marks each jump; above it, φ grows while it flows and is halved at each jump. The reader chooses the number of jumps J, from 0 to 4 or infinitely many, and whether the final time T is finite, and drags the jumps and T. At the start, φ jumps at the times 0.8, 1.5, and 2.2 and ends at T = 3, so it is nontrivial, compact, and eventually continuous. Other choices make φ continuous, discrete, eventually discrete, complete, Zeno, or genuinely Zeno."
properties:
  - |-
    For every $j$, the function $t \mapsto \phi(t, j)$ is [differentiable](/dictionary/definitions/differentiable) at [almost every](/dictionary/definitions/almost-everywhere) $t \in I^j$, because every [absolutely continuous](/dictionary/definitions/absolutely-continuous) function is differentiable almost everywhere.
    So a flow condition such as $\dot{\phi}(t, j) \in F\bigl(\phi(t, j)\bigr)$ makes sense.
  - |-
    A hybrid arc can change value at a jump: if $(t, j)$ and $(t, j + 1)$ are both in $\dom \phi$, then $\phi(t, j + 1)$ need not equal $\phi(t, j)$.
  - |-
    A [solution of a hybrid system](/dictionary/definitions/solution-hybrid-system) is a hybrid arc that satisfies the system's flow and jump conditions.
    A hybrid arc by itself satisfies no equations.
  - |-
    Hybrid arcs are compared through their [graphs](/dictionary/definitions/graph-of-function), the sets

    $$\operatorname{gph} \phi = \setdef{\bigl(t, j, \phi(t, j)\bigr) \suchthat (t, j) \in \dom \phi},$$

    rather than at equal hybrid times $(t, j)$, because two arcs that jump at slightly different times have different domains: between the two jump times, one arc has already jumped and the other has not.
    Convergence of hybrid arcs through their graphs is [graphical convergence](/dictionary/definitions/graphically-convergent).
---
### Kinds of hybrid arcs

A hybrid arc $\phi$ is

- _nontrivial_ if $\dom \phi$ contains at least two points,
- _compact_ if $\dom \phi$ is [compact](/dictionary/definitions/compact),
- _complete_ if $\dom \phi$ is unbounded,
- _Zeno_ if $\phi$ is complete and $\sup_t \dom \phi < \infty$,
- _continuous_ if $\phi$ is nontrivial and $\dom \phi \subset [0, \infty) \times \setdef{0}$, so that $\phi$ never jumps,
- _discrete_ if $\phi$ is nontrivial and $\dom \phi \subset \setdef{0} \times \setdef{0, 1, 2, \dots}$, so that $\phi$ never flows,
- _eventually continuous_ if $J = \sup_j \dom \phi$ is finite and $\dom \phi \cap \bigl([0, \infty) \times \setdef{J}\bigr)$ contains at least two points, and
- _eventually discrete_ if $T = \sup_t \dom \phi$ is finite and $\dom \phi \cap \bigl(\setdef{T} \times \setdef{0, 1, 2, \dots}\bigr)$ contains at least two points.

A "continuous" hybrid arc is one that never jumps.
The word is unrelated to the [continuity](/dictionary/definitions/continuous) of $t \mapsto \phi(t, j)$, which every hybrid arc has on each interval $I^j$.

### Closeness of hybrid arcs

For a number $\varepsilon > 0$, hybrid arcs $\phi_1$ and $\phi_2$ are *$\varepsilon$-close* if

1. for every $(t_1, j) \in \dom \phi_1$, there is a $t_2$ such that $(t_2, j) \in \dom \phi_2$, $\abs{t_1 - t_2} < \varepsilon$, and $\norm{\phi_1(t_1, j) - \phi_2(t_2, j)} < \varepsilon$, and
2. for every $(t_2, j) \in \dom \phi_2$, there is a $t_1$ such that $(t_1, j) \in \dom \phi_1$, $\abs{t_1 - t_2} < \varepsilon$, and $\norm{\phi_1(t_1, j) - \phi_2(t_2, j)} < \varepsilon$.

For a number $\tau \geq 0$, the arcs are *$(\tau, \varepsilon)$-close* if these conditions hold for the hybrid times with $t + j \leq \tau$.

### Terminology

"Arc" follows the usage in the theory of differential inclusions, where an _arc_ is an [absolutely continuous](/dictionary/definitions/absolutely-continuous) function on an interval.
Hybrid arcs are from Goebel, Sanfelice, and Teel, _Hybrid Dynamical Systems_ (2012).
