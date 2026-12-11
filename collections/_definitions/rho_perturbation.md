---
published: false
# TODO: Check the formulas against Goebel, Sanfelice, and Teel (2012), Chapter 6. The Anki card writes F(x + ρ(x)B) and G(x + ρ(x)B), without the intersections with C and D.
title: ρ-Perturbation of a Hybrid System
term: ρ-perturbation
applies_to: hybrid systems
synonyms: [δ-perturbation]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid system](/dictionary/definitions/hybrid-system) $\mathcal{H}$ on $\reals^n$ with the flow set $C$, the flow map $F$, the jump set $D$, and the jump map $G$, and a function $\rho \colon \reals^n \to [0, \infty)$.
      The *$\rho$-perturbation* of $\mathcal{H}$ is the hybrid system $\mathcal{H}_\rho$ with the flow set $C_\rho$, the flow map $F_\rho$, the jump set $D_\rho$, and the jump map $G_\rho$ given by

      $$\begin{aligned} C_\rho &= \setdef{x \in \reals^n \suchthat (x + \rho(x) \mathbb{B}) \cap C \neq \emptyset}, \\ F_\rho(x) &= \overline{\operatorname{co}} \, F\bigl((x + \rho(x) \mathbb{B}) \cap C\bigr) + \rho(x) \mathbb{B} \quad \text{for } x \in C_\rho, \\ D_\rho &= \setdef{x \in \reals^n \suchthat (x + \rho(x) \mathbb{B}) \cap D \neq \emptyset}, \\ G_\rho(x) &= \setdef{g + \rho(g) b \suchthat g \in G\bigl((x + \rho(x) \mathbb{B}) \cap D\bigr), \ b \in \mathbb{B}} \quad \text{for } x \in D_\rho, \end{aligned}$$

      where $\mathbb{B}$ is the closed unit [ball](/dictionary/definitions/ball) and $\overline{\operatorname{co}}$ is the closed convex hull.
      The function $\rho$ is the _perturbation function_.
properties:
  - |-
    The $\rho$-perturbation enlarges each part of $\mathcal{H}$: $C \subset C_\rho$, $D \subset D_\rho$, $F(x) \subset F_\rho(x)$ for every $x \in C$, and $G(x) \subset G_\rho(x)$ for every $x \in D$.
    So every [solution](/dictionary/definitions/solution-hybrid-system) of $\mathcal{H}$ is a solution of $\mathcal{H}_\rho$.
  - |-
    The solutions of $\mathcal{H}_\rho$ include the solutions of $\mathcal{H}$ with [measurement noise](/dictionary/definitions/measurement-noise) of size at most $\rho(x)$ in the state that decides whether to flow or to jump and that is used to evaluate $F$ and $G$, and with [disturbances](/dictionary/definitions/disturbance) of size at most $\rho$ added to the velocity and to the state after each jump.
  - |-
    If $\mathcal{H}$ satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions) and $\rho$ is [continuous](/dictionary/definitions/continuous), then $\mathcal{H}_\rho$ satisfies the hybrid basic conditions.
  - |-
    The [perturbations](/dictionary/definitions/perturbation) $\mathcal{H}_{\delta \rho}$, for numbers $\delta > 0$ that tend to $0$, are used to define [well-posed hybrid systems](/dictionary/definitions/well-posed-hybrid-system) and [semiglobally practically uniformly pre-asymptotically stable](/dictionary/definitions/semiglobally-practically-uniformly-pre-asymptotically-stable) sets.
---
For a constant function $\rho(x) = \delta$, the [perturbation](/dictionary/definitions/perturbation) is often written $\mathcal{H}_\delta$ and called the *$\delta$-perturbation*.

A stability property of a set $\mathcal{A}$ for $\mathcal{H}$ is called _robust_ if the property also holds for $\mathcal{H}_\rho$, for some continuous function $\rho$ that is positive outside $\mathcal{A}$.
