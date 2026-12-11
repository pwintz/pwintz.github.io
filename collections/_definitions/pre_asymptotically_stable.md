---
published: false
title: Pre-Asymptotically Stable Set
term: pre-asymptotically stable
applies_to: sets, for hybrid systems
synonyms: [pre-AS, pAS]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ on $\reals^n$ and a nonempty set $\mathcal{A} \subset \reals^n$, and write $\norm{x}_{\mathcal{A}}$ for the distance from a point $x$ to $\mathcal{A}$.
      The set $\mathcal{A}$ is _pre-asymptotically stable_ for $\mathcal{H}$ if

      1. $\mathcal{A}$ is _stable_: for every $\varepsilon > 0$, there is a $\delta > 0$ such that every [solution](/dictionary/definitions/solution-hybrid-system) $\phi$ of $\mathcal{H}$ with $\norm{\phi(0, 0)}_{\mathcal{A}} \leq \delta$ satisfies $\norm{\phi(t, j)}_{\mathcal{A}} \leq \varepsilon$ for every $(t, j) \in \dom \phi$, and
      2. $\mathcal{A}$ is _pre-attractive_: there is a $\mu > 0$ such that, for every solution $\phi$ of $\mathcal{H}$ with $\norm{\phi(0, 0)}_{\mathcal{A}} \leq \mu$, the function $(t, j) \mapsto \norm{\phi(t, j)}_{\mathcal{A}}$ is [bounded](/dictionary/definitions/bounded), and if $\phi$ is [complete](/dictionary/definitions/complete-solution), then

         $$\lim_{t + j \to \infty} \norm{\phi(t, j)}_{\mathcal{A}} = 0.$$

      The prefix "pre" means that only complete solutions must converge to $\mathcal{A}$: solutions that stop are allowed.
properties:
  - |-
    If every [maximal solution](/dictionary/definitions/maximal-solution) of $\mathcal{H}$ that starts near $\mathcal{A}$ is complete, then pre-asymptotic stability is the same as asymptotic stability, and the prefix "pre" is dropped.
  - |-
    _Lyapunov conditions:_ Let $\mathcal{A}$ be [closed](/dictionary/definitions/closed-set), and let $C$, $F$, $D$, and $G$ be the flow set, the flow map, the jump set, and the jump map of $\mathcal{H}$.
    If there are a [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $V$, functions $\alpha_1, \alpha_2$ of [class $\mathcal{K}_\infty$](/dictionary/definitions/class-k-infinity), and a [positive definite](/dictionary/definitions/positive-definite-function) function $\rho$ such that

    $$\begin{aligned} \alpha_1(\norm{x}_{\mathcal{A}}) \leq V(x) &\leq \alpha_2(\norm{x}_{\mathcal{A}}) && \text{for every } x \in \closure{C} \cup D \cup G(D), \\ \nabla V(x) \cdot f &\leq -\rho(\norm{x}_{\mathcal{A}}) && \text{for every } x \in C \text{ and } f \in F(x), \\ V(g) - V(x) &\leq -\rho(\norm{x}_{\mathcal{A}}) && \text{for every } x \in D \text{ and } g \in G(x), \end{aligned}$$

    then $\mathcal{A}$ is uniformly globally pre-asymptotically stable.
  - |-
    If $\mathcal{H}$ is [nominally well-posed](/dictionary/definitions/nominally-well-posed) and $\mathcal{A}$ is [compact](/dictionary/definitions/compact) and pre-asymptotically stable, then the pre-asymptotic stability is uniform on the basin of pre-attraction of $\mathcal{A}$.
    If $\mathcal{H}$ is [well-posed](/dictionary/definitions/well-posed-hybrid-system), then the pre-asymptotic stability is also robust to small [perturbations](/dictionary/definitions/rho-perturbation).
---
### Basin of pre-attraction

If $\mathcal{A}$ is pre-attractive, then the set of initial states from which every solution of $\mathcal{H}$ is [bounded](/dictionary/definitions/bounded) and every complete solution converges to $\mathcal{A}$ is the _basin of pre-attraction_ of $\mathcal{A}$, written $\mathcal{B}_{\mathcal{A}}^p$.

### Uniform global pre-asymptotic stability

The set $\mathcal{A}$ is _uniformly globally pre-asymptotically stable_ (UGpAS) if

1. $\mathcal{A}$ is _uniformly globally stable_: there is a function $\alpha$ of class $\mathcal{K}_\infty$ such that every solution $\phi$ of $\mathcal{H}$ satisfies $\norm{\phi(t, j)}_{\mathcal{A}} \leq \alpha(\norm{\phi(0, 0)}_{\mathcal{A}})$ for every $(t, j) \in \dom \phi$, and
2. $\mathcal{A}$ is _uniformly globally pre-attractive_: for every $\varepsilon > 0$ and every $r > 0$, there is an $M > 0$ such that every solution $\phi$ of $\mathcal{H}$ with $\norm{\phi(0, 0)}_{\mathcal{A}} \leq r$ satisfies $\norm{\phi(t, j)}_{\mathcal{A}} \leq \varepsilon$ for every $(t, j) \in \dom \phi$ with $t + j \geq M$.

A [closed set](/dictionary/definitions/closed-set) $\mathcal{A}$ is uniformly globally pre-asymptotically stable if and only if there is a [class $\mathcal{KL}$](/dictionary/definitions/class-kl) function $\beta$ such that every solution $\phi$ of $\mathcal{H}$ satisfies

$$\norm{\phi(t, j)}_{\mathcal{A}} \leq \beta\bigl(\norm{\phi(0, 0)}_{\mathcal{A}}, t + j\bigr) \quad \text{for every } (t, j) \in \dom \phi.$$

### Terminology

Pre-asymptotic stability is from Goebel, Sanfelice, and Teel, _Hybrid Dynamical Systems_ (2012), Chapter 7.
