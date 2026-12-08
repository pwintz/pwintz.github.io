---
title: Class-KL Function
term: "class-$\\mathcal{KL}$"
applies_to: scalar functions of two variables
levels:
  graduate:
    context: nonlinear control
    text: |-
      Consider a [continuous](/dictionary/definitions/continuous) function $\beta : [0, a) \times [0, \infty) \to [0, \infty)$ of two variables, $r$ and $s$.
      The function $\beta$ is of *class-$\mathcal{KL}$* if

      - for each $s$, the function $r \mapsto \beta(r, s)$ is [class-$\mathcal{K}$](/dictionary/definitions/class-k), and
      - for each $r$, the function $s \mapsto \beta(r, s)$ is [class-$\mathcal{L}$](/dictionary/definitions/class-l).

      That is,

      - for each fixed $s \in [0, \infty)$, the function $r \mapsto \beta(r, s)$ is strictly increasing and $\beta(0, s) = 0$, and
      - for each fixed $r \in [0, a)$, the function $s \mapsto \beta(r, s)$ is [nonincreasing](/dictionary/definitions/nonincreasing-function) and $\beta(r, s) \to 0$ as $s \to \infty$.
properties:
  - |-
    For $\dot{x} = f(x)$ with $f$ [locally Lipschitz](/dictionary/definitions/locally-lipschitz-continuous), the origin is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) if and only if there is a class-$\mathcal{KL}$ function $\beta$ such that $\norm{x(t)} \leq \beta(\norm{x(0)}, t)$ for every solution and all $t \geq 0$.
---
