---
published: false
title: Youla Parameterization
term: Youla parameterization
applies_to: feedback controllers
synonyms: [Youla–Kučera parameterization, Q-parameterization]
levels:
  graduate:
    text: |-
      Consider a plant with the [transfer function](/dictionary/definitions/transfer-function) $P(s)$ in a [feedback](/dictionary/definitions/feedback) loop with a [controller](/dictionary/definitions/controller) $C(s)$.
      The _Youla parameterization_ is a formula for every controller that makes the loop internally stable, in terms of a free stable transfer function $Q(s)$.
      If $P$ is stable, then the formula is

      $$C(s) = \frac{Q(s)}{1 - P(s) Q(s)},$$

      where $Q$ is a stable proper transfer function.
properties:
  - |-
    If $P$ is stable and $C = Q/(1 - P Q)$, then the [sensitivity function](/dictionary/definitions/sensitivity-function), the [complementary sensitivity function](/dictionary/definitions/complementary-sensitivity-function), and the transfer function from the reference to the input are

    $$S = 1 - P Q, \qquad T = P Q, \qquad C S = Q.$$

    These [closed-loop](/dictionary/definitions/closed-loop) [transfer functions](/dictionary/definitions/transfer-function) are affine in $Q$, so optimizing them over $Q$, as in [H2 control](/dictionary/definitions/h2-control) and [H∞ control](/dictionary/definitions/h-infinity-control), is a convex problem.
  - |-
    If $P$ is unstable, then the formula uses a _coprime factorization_ $P = N/M$ into stable [transfer functions](/dictionary/definitions/transfer-function) $N$ and $M$, and stable transfer functions $X$ and $Y$ such that $X N + Y M = 1$:

    $$C = \frac{X + M Q}{Y - N Q}.$$
  - |-
    For a stable plant, the [controller](/dictionary/definitions/controller) $C = Q/(1 - P Q)$ is the same as feeding back, through $Q$, the difference between the [measured output](/dictionary/definitions/output-control-system) and the output of a model of the plant.
    This structure is called _internal model control_ (IMC), and the [Smith predictor](/dictionary/definitions/smith-predictor) is a special case of it.
---
The parameterization is named after Dante Youla, who published it with Jabr and Bongiorno in 1976, and Vladimír Kučera, who found it independently in 1975.

Internal model control is different from the [internal model principle](/dictionary/definitions/internal-model-principle), which is about a model of the references and [disturbances](/dictionary/definitions/disturbance).
