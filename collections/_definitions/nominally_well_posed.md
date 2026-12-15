---
published: false
# TODO: Check the definition against Goebel, Sanfelice, and Teel (2012), Chapter 6, especially the conditions on the lengths of the domains and on the points (t_i, j_i), and check the uniformity property against Chapter 7.
title: Nominally Well-Posed Hybrid System
term: nominally well-posed
applies_to: hybrid systems
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ on $\reals^n$.
      The hybrid system $\mathcal{H}$ is _nominally well-posed_ if, for every [graphically convergent](/dictionary/definitions/graphically-convergent) sequence $(\phi_i)$ of [solutions](/dictionary/definitions/solution-hybrid-system) of $\mathcal{H}$ whose initial states $\phi_i(0, 0)$ converge to a point $\vect{\xi} \in \reals^n$,

      1. if $(\phi_i)$ is locally eventually [bounded](/dictionary/definitions/bounded), then the graphical limit $\phi$ of $(\phi_i)$ is a solution of $\mathcal{H}$ with $\phi(0, 0) = \vect{\xi}$ and

         $$\operatorname{length}(\dom \phi) = \lim_{i \to \infty} \operatorname{length}(\dom \phi_i),$$

      2. if $(\phi_i)$ is not locally eventually bounded, then there are a number $m > 0$ and points $(t_i, j_i) \in \dom \phi_i$ such that $\norm{\phi_i(t_i, j_i)} \to \infty$, and the graphical limit $\phi$ of the [restrictions](/dictionary/definitions/restriction-of-function) of $\phi_i$ to $t + j < m$ is a [maximal solution](/dictionary/definitions/maximal-solution) of $\mathcal{H}$ with $\operatorname{length}(\dom \phi) = m$ that escapes to infinity:

         $$\lim_{t \to T} \norm{\phi(t, J)} = \infty, \quad \text{where } T = \sup_t \dom \phi \text{ and } J = \sup_j \dom \phi.$$

      Here, $(\phi_i)$ is _locally eventually bounded_ if, for every $m > 0$, there are an index $i_0$ and a [compact](/dictionary/definitions/compact) set $K$ such that $\phi_i(t, j) \in K$ for every $i > i_0$ and every $(t, j) \in \dom \phi_i$ with $t + j < m$.
      In short, $\mathcal{H}$ is nominally well-posed if every graphically convergent sequence of solutions of $\mathcal{H}$ converges to a solution of $\mathcal{H}$.
properties:
  - |-
    If $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions), then $\mathcal{H}$ is nominally well-posed.
  - |-
    Every [well-posed hybrid system](/dictionary/definitions/well-posed-hybrid-system) is nominally well-posed.
  - |-
    A nominally well-posed [hybrid system](/dictionary/definitions/hybrid-system) can be changed completely by arbitrarily small [perturbations](/dictionary/definitions/rho-perturbation).
    For example, see [$\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$](/dictionary/examples/xdot-eq-f-x-where-f-x-eq-1-for-x-neq-0-and-f-0-eq-minus-1), whose solutions do not depend on $f(0)$, but whose [perturbations](/dictionary/definitions/perturbation) can stay at $0$.
---
"Nominally" refers to the nominal system $\mathcal{H}$, without [perturbations](/dictionary/definitions/perturbation).
A [well-posed hybrid system](/dictionary/definitions/well-posed-hybrid-system) satisfies the same conditions for limits of solutions of perturbations of $\mathcal{H}$.

A _proper indicator_ of a [compact](/dictionary/definitions/compact) set $\mathcal{A}$ on an [open set](/dictionary/definitions/open-set) $\mathcal{U} \supset \mathcal{A}$ is a continuous function $\omega \colon \mathcal{U} \to [0, \infty)$ that is $0$ exactly on $\mathcal{A}$ and tends to $\infty$ at the boundary of $\mathcal{U}$ and as $\norm{\vect{x}} \to \infty$.

### Uniform Pre-Asymptotic Stability

If $\mathcal{H}$ is nominally well-posed and a [compact](/dictionary/definitions/compact) set $\mathcal{A}$ is [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable), then the basin of pre-attraction of $\mathcal{A}$ is open, and the pre-asymptotic stability is uniform: for every proper indicator $\omega$ of $\mathcal{A}$ on the basin, there is a [class $\mathcal{KL}$](/dictionary/definitions/class-kl) function $\beta$ such that every solution $\phi$ from the basin satisfies

$$\omega\bigl(\phi(t, j)\bigr) \leq \beta\bigl(\omega(\phi(0, 0)), t + j\bigr) \quad \text{for every } (t, j) \in \dom \phi.$$

### Closeness of Nearby Solutions

If $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions), and no maximal solution of $\mathcal{H}$ from a [compact](/dictionary/definitions/compact) set $K$ escapes to infinity in finite hybrid time, then for every $\varepsilon > 0$ and every $\tau \geq 0$, there is a $\delta > 0$ such that every solution of $\mathcal{H}$ from $K + \delta \mathbb{B}$ is [$(\tau, \varepsilon)$-close](/dictionary/definitions/hybrid-arc) to a solution of $\mathcal{H}$ from $K$, where $\mathbb{B}$ is the closed unit [ball](/dictionary/definitions/ball).
