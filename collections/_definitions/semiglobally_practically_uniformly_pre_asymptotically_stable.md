---
published: false
# TODO: Check the definition against Goebel, Sanfelice, and Teel (2012), Chapter 7 (semiglobal practical robustness), especially whether ρ is chosen for each K and ε, or fixed and scaled by a small δ. The Anki card leaves β undefined ("definition of beta??"); here β is the KL bound of the unperturbed system.
title: Semiglobally Practically Uniformly Pre-Asymptotically Stable Set
term: semiglobally practically uniformly pre-asymptotically stable
applies_to: sets, for hybrid systems
synonyms: [semiglobal practical uniformly pre-asymptotically stable, semiglobal practical uniform pre-asymptotic stability]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ on $\reals^n$, its [$\rho$-perturbations](/dictionary/definitions/rho-perturbation) $\mathcal{H}_\rho$, and a [compact](/dictionary/definitions/compact) set $\mathcal{A} \subset \reals^n$, and write $\norm{x}_{\mathcal{A}}$ for the distance from a point $x$ to $\mathcal{A}$.
      The set $\mathcal{A}$ is _semiglobally practically uniformly pre-asymptotically stable_ for $\mathcal{H}$ if there is a [class $\mathcal{KL}$](/dictionary/definitions/class-kl) function $\beta$ such that, for every compact set $K \subset \reals^n$ and every $\varepsilon > 0$, there is a continuous function $\rho \colon \reals^n \to (0, \infty)$ such that every [solution](/dictionary/definitions/solution-hybrid-system) $\phi$ of $\mathcal{H}_\rho$ with $\phi(0, 0) \in K$ satisfies

      $$\norm{\phi(t, j)}_{\mathcal{A}} \leq \beta\bigl(\norm{\phi(0, 0)}_{\mathcal{A}}, t + j\bigr) + \varepsilon \quad \text{for every } (t, j) \in \dom \phi.$$

      "Semiglobally" means that every compact set $K$ of initial states can be handled, though the [perturbation](/dictionary/definitions/perturbation) $\rho$ may have to shrink as $K$ grows.
      "Practically" means that the solutions are guaranteed to get within $\varepsilon$ of $\mathcal{A}$, not to converge to $\mathcal{A}$.
      "Uniformly" means that one bound $\beta$ holds for every solution, and "pre" means that solutions that stop are allowed.
properties:
  - |-
    If $\mathcal{A}$ is semiglobally practically uniformly pre-asymptotically stable for $\mathcal{H}$, then $\mathcal{A}$ is uniformly globally [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable) for $\mathcal{H}$, with the same bound $\beta$: every solution of $\mathcal{H}$ is a solution of every [perturbation](/dictionary/definitions/perturbation) $\mathcal{H}_\rho$, so the estimate holds for every $\varepsilon > 0$, and letting $\varepsilon \to 0$ gives

    $$\norm{\phi(t, j)}_{\mathcal{A}} \leq \beta\bigl(\norm{\phi(0, 0)}_{\mathcal{A}}, t + j\bigr).$$
  - |-
    Conversely, if $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions) and the [compact](/dictionary/definitions/compact) set $\mathcal{A}$ is uniformly globally [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable) for $\mathcal{H}$, with the bound $\norm{\phi(t, j)}_{\mathcal{A}} \leq \beta\bigl(\norm{\phi(0, 0)}_{\mathcal{A}}, t + j\bigr)$, then $\mathcal{A}$ is semiglobally practically uniformly pre-asymptotically stable for $\mathcal{H}$, with the same $\beta$.
  - |-
    The same kind of estimate, for a family of [differential equations](/dictionary/definitions/differential-equation) instead of the [perturbations](/dictionary/definitions/perturbation) of one [hybrid system](/dictionary/definitions/hybrid-system), defines [practically asymptotically stable](/dictionary/definitions/practically-asymptotically-stable) equilibria.
---
### A related notion

Goebel, Sanfelice, and Teel also define a set $\mathcal{A}$ to be _semiglobally practically robustly $\mathcal{KL}$ pre-asymptotically stable_ on an [open set](/dictionary/definitions/open-set) $\mathcal{U} \supset \mathcal{A}$ if, for every proper indicator $\omega$ of $\mathcal{A}$ on $\mathcal{U}$, every continuous function $\rho \colon \reals^n \to [0, \infty)$ that is positive on $\mathcal{U} \setdiff \mathcal{A}$, and every class-$\mathcal{KL}$ function $\beta$ that bounds the solutions of $\mathcal{H}$ by $\omega\bigl(\phi(t, j)\bigr) \leq \beta\bigl(\omega(\phi(0, 0)), t + j\bigr)$, the following holds: for every [compact](/dictionary/definitions/compact) set $K \subset \mathcal{U}$ and every $\varepsilon > 0$, there is a $\delta \in (0, 1)$ such that every maximal solution $\phi$ of the [perturbation](/dictionary/definitions/perturbation) $\mathcal{H}_{\delta \rho}$ with $\phi(0, 0) \in K$ satisfies

$$\omega\bigl(\phi(t, j)\bigr) \leq \beta\bigl(\omega(\phi(0, 0)), t + j\bigr) + \varepsilon \quad \text{for every } (t, j) \in \dom \phi.$$

Here the perturbation is a fixed function $\rho$ scaled down by $\delta$, and the estimate holds with every bound $\beta$ of the unperturbed system.
A _proper indicator_ of $\mathcal{A}$ on $\mathcal{U}$ is a continuous function $\omega \colon \mathcal{U} \to [0, \infty)$ that is $0$ exactly on $\mathcal{A}$ and tends to $\infty$ at the boundary of $\mathcal{U}$ and as $\norm{x} \to \infty$.
