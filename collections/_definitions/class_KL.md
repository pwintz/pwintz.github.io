---
title: Class-KL Function
term: "class-$\\mathcal{KL}$"
applies_to: scalar functions of two variables
# This background is a bit short, but I think that is good enough for now. 
background: |-
  Class-$\mathcal{KL}$ functions are used to quantify [asymptotic stability](/dictionary/definitions/asymptotically-stable) in dynamical systems. 
#   An [equilibrium](/dictionary/definitions/equilibrium) is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if solutions that start close to it stay close to it and approach it as time goes on.
#   Comparison functions turn these properties into bounds on a solution's distance from the equilibrium.
#   A [class-$\mathcal{K}$](/dictionary/definitions/class-k) function increases from zero, and it bounds how far a solution can move away, depending on how far away the solution starts.
#   A [class-$\mathcal{L}$](/dictionary/definitions/class-l) function decreases to zero, and it bounds how a distance shrinks as time passes.
#   A class-$\mathcal{KL}$ function depends on both the starting distance and the time, so one class-$\mathcal{KL}$ bound describes both properties at once.
levels:
  graduate:
    context: nonlinear control
    text: |-
      Consider a [continuous](/dictionary/definitions/continuous) function $\beta : [0, a) \times [0, \infty) \to [0, \infty)$ of two variables, $r$ and $s$.
      The function $\beta$ is of *class-$\mathcal{KL}$* if

      - for each $s$, the function $r \mapsto \beta(r, s)$ is [class-$\mathcal{K}$](/dictionary/definitions/class-k), and
      - for each $r$, the function $s \mapsto \beta(r, s)$ is [class-$\mathcal{L}$](/dictionary/definitions/class-l).

      That is,

      - for each fixed $s \in [0, \infty)$, the function $r \mapsto \beta(r, s)$ is [strictly increasing](/dictionary/definitions/strictly-increasing-function) and $\beta(0, s) = 0$, and
      - for each fixed $r \in [0, a)$, the function $s \mapsto \beta(r, s)$ is [nonincreasing](/dictionary/definitions/nonincreasing-function) and $\beta(r, s) \to 0$ as $s \to \infty$.
properties:
  - |-
    For $\dot{\vect{x}} = f(\vect{x})$ with $f$ [locally Lipschitz](/dictionary/definitions/locally-lipschitz-continuous), the origin is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) if and only if there is a class-$\mathcal{KL}$ function $\beta$ such that $\norm{\vect{x}(t)} \leq \beta(\norm{\vect{x}(0)}, t)$ for every solution and all $t \geq 0$.
---
