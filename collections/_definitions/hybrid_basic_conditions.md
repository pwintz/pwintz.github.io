---
published: false
# TODO: Check the last property (uniformity, robustness, and smooth Lyapunov functions) against Goebel, Sanfelice, and Teel (2012), Chapter 7.
title: Hybrid Basic Conditions
term: hybrid basic conditions
applies_to: hybrid systems
synonyms: [hbc]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ on $\reals^n$ with the flow set $C$, the [set-valued](/dictionary/definitions/set-valued-map) flow map $F \colon \reals^n \rightrightarrows \reals^n$, the jump set $D$, and the set-valued jump map $G \colon \reals^n \rightrightarrows \reals^n$.
      The hybrid system $\mathcal{H}$ satisfies the _hybrid basic conditions_ if

      1. $C$ and $D$ are [closed sets](/dictionary/definitions/closed-set),
      2. $F$ is [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) and locally [bounded](/dictionary/definitions/bounded) relative to $C$, $C \subset \dom F$, and $F(x)$ is [convex](/dictionary/definitions/convex-set) for every $x \in C$, and
      3. $G$ is outer semicontinuous and locally bounded relative to $D$, and $D \subset \dom G$.

      Here, $F$ is _locally bounded relative to $C$_ if every point $x \in C$ has a [neighborhood](/dictionary/definitions/neighborhood) $U$ such that $F(U \cap C)$ is bounded.
properties:
  - |-
    If the flow map and the jump map are single-valued, $F(x) = \setdef{f(x)}$ and $G(x) = \setdef{g(x)}$, with $f$ [continuous](/dictionary/definitions/continuous) on $C$ and $g$ continuous on $D$, then conditions 2 and 3 hold, so the hybrid basic conditions reduce to $C$ and $D$ being closed.
  - |-
    If $\mathcal{H}$ satisfies the hybrid basic conditions, then $\mathcal{H}$ is [nominally well-posed](/dictionary/definitions/nominally-well-posed) and [well-posed](/dictionary/definitions/well-posed-hybrid-system).
  - |-
    If $\mathcal{H}$ satisfies the hybrid basic conditions and $\rho \colon \reals^n \to [0, \infty)$ is continuous, then the [ρ-perturbation](/dictionary/definitions/rho-perturbation) $\mathcal{H}_\rho$ also satisfies the hybrid basic conditions.
  - |-
    If $\mathcal{H}$ satisfies the hybrid basic conditions and a [compact](/dictionary/definitions/compact) set $\mathcal{A}$ is [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable), then the pre-asymptotic stability is uniform and robust to small [perturbations](/dictionary/definitions/perturbation), and $\mathcal{A}$ has a smooth [Lyapunov function](/dictionary/definitions/lyapunov-function) on its basin of pre-attraction.
---
### Why each condition is needed

Each condition is needed so that limits of solutions are solutions:

- If $D$ is not closed, then jumps from points $x_i \in D$ that converge to a point $x \notin D$ have a limit that jumps from $x$, which is not allowed.
- If $G$ is not [outer semicontinuous](/dictionary/definitions/outer-semicontinuous), then the limit of jumps from $x_i$ to $g_i \in G(x_i)$, with $x_i \to x$ and $g_i \to g$, can be a jump from $x$ to a point $g \notin G(x)$.
- If the values of $F$ are not convex, then solutions that switch faster and faster between two velocities converge to an arc whose velocity is an average of the two velocities, which can be outside the values of $F$.

### Terminology

The hybrid basic conditions are from Goebel, Sanfelice, and Teel, _Hybrid Dynamical Systems_ (2012).
In papers on [hybrid systems](/dictionary/definitions/hybrid-system), "hbc" abbreviates "hybrid basic conditions."
