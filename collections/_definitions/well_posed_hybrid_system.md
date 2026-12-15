---
published: false
# TODO: Check the definition against Goebel, Sanfelice, and Teel (2012), Chapter 6, especially which functions ρ and which sequences δ_i are allowed, and check the robustness property against Chapter 7.
title: Well-Posed Hybrid System
term: well-posed (hybrid system)
applies_to: hybrid systems
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ on $\reals^n$, and its [$\rho$-perturbations](/dictionary/definitions/rho-perturbation) $\mathcal{H}_{\delta \rho}$ for continuous functions $\rho \colon \reals^n \to [0, \infty)$ and numbers $\delta > 0$.
      The hybrid system $\mathcal{H}$ is _well-posed_ if, for every continuous function $\rho \colon \reals^n \to [0, \infty)$, every sequence of numbers $\delta_i > 0$ that converges to $0$, and every [graphically convergent](/dictionary/definitions/graphically-convergent) sequence $(\phi_i)$ such that each $\phi_i$ is a [solution](/dictionary/definitions/solution-hybrid-system) of $\mathcal{H}_{\delta_i \rho}$ and the initial states $\phi_i(0, 0)$ converge to a point $\vect{\xi} \in \reals^n$,

      1. if $(\phi_i)$ is locally eventually [bounded](/dictionary/definitions/bounded), then the graphical limit $\phi$ of $(\phi_i)$ is a solution of $\mathcal{H}$ with $\phi(0, 0) = \vect{\xi}$ and

         $$\operatorname{length}(\dom \phi) = \lim_{i \to \infty} \operatorname{length}(\dom \phi_i),$$

      2. if $(\phi_i)$ is not locally eventually bounded, then there are a number $m > 0$ and points $(t_i, j_i) \in \dom \phi_i$ such that $\norm{\phi_i(t_i, j_i)} \to \infty$, and the graphical limit $\phi$ of the [restrictions](/dictionary/definitions/restriction-of-function) of $\phi_i$ to $t + j < m$ is a [maximal solution](/dictionary/definitions/maximal-solution) of $\mathcal{H}$ with $\operatorname{length}(\dom \phi) = m$ that escapes to infinity:

         $$\lim_{t \to T} \norm{\phi(t, J)} = \infty, \quad \text{where } T = \sup_t \dom \phi \text{ and } J = \sup_j \dom \phi.$$

      These are the conditions in the definition of a [nominally well-posed](/dictionary/definitions/nominally-well-posed) hybrid system, applied to solutions of ever smaller [perturbations](/dictionary/definitions/perturbation) of $\mathcal{H}$ instead of solutions of $\mathcal{H}$.
      In short, $\mathcal{H}$ is well-posed if every graphically convergent sequence of solutions of ever smaller perturbations of $\mathcal{H}$ converges to a solution of $\mathcal{H}$.
properties:
  - |-
    Every well-posed [hybrid system](/dictionary/definitions/hybrid-system) is [nominally well-posed](/dictionary/definitions/nominally-well-posed).
  - |-
    A [nominally well-posed](/dictionary/definitions/nominally-well-posed) [hybrid system](/dictionary/definitions/hybrid-system) need not be well-posed.
    For example, see [$\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$](/dictionary/examples/xdot-eq-f-x-where-f-x-eq-1-for-x-neq-0-and-f-0-eq-minus-1).
  - |-
    If $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions), then $\mathcal{H}$ is well-posed.
---
Well-posedness of a [hybrid system](/dictionary/definitions/hybrid-system) differs from Hadamard's [well-posed problem](/dictionary/definitions/well-posed): a well-posed hybrid system need not have a solution from every initial state, and its solutions need not be unique.
What the two share is a kind of continuous dependence: for a well-posed hybrid system, limits of solutions under vanishing [perturbations](/dictionary/definitions/perturbation) are solutions.

### Nominal Well-Posedness

A well-posed hybrid system is [nominally well-posed](/dictionary/definitions/nominally-well-posed) because every solution of $\mathcal{H}$ is a solution of every perturbation $\mathcal{H}_{\delta \rho}$.

### Closeness of Perturbed Solutions

If $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions), no maximal solution of $\mathcal{H}$ from a [compact](/dictionary/definitions/compact) set $K$ escapes to infinity in finite hybrid time, and $\rho \colon \reals^n \to [0, \infty)$ is continuous, then for every $\varepsilon > 0$ and every $\tau \geq 0$, there is a $\delta > 0$ such that every solution of $\mathcal{H}_{\delta \rho}$ from $K + \delta \mathbb{B}$ is [$(\tau, \varepsilon)$-close](/dictionary/definitions/hybrid-arc) to a solution of $\mathcal{H}$ from $K$, where $\mathbb{B}$ is the closed unit [ball](/dictionary/definitions/ball).

### Robustness of Stability

If $\mathcal{H}$ is well-posed and a [compact](/dictionary/definitions/compact) set $\mathcal{A}$ is [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable), then the pre-asymptotic stability is robust: there is a continuous function $\rho$, positive on the basin of pre-attraction of $\mathcal{A}$ outside $\mathcal{A}$, such that $\mathcal{A}$ is pre-asymptotically stable for $\mathcal{H}_\rho$, and the basin of pre-attraction for $\mathcal{H}_\rho$ contains the basin of pre-attraction for $\mathcal{H}$.

If $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions) and a [compact](/dictionary/definitions/compact) set $\mathcal{A}$ is uniformly globally [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable), then $\mathcal{A}$ is [semiglobally practically uniformly pre-asymptotically stable](/dictionary/definitions/semiglobally-practically-uniformly-pre-asymptotically-stable).
