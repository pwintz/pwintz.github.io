---
published: false
title: Lur'e System
term: Lur'e system
applies_to: feedback systems
synonyms: [Lurie system, Lure system]
levels:
  graduate:
    text: |-
      A _Lur'e system_ is a [feedback](/dictionary/definitions/feedback) connection of a linear [time-invariant](/dictionary/definitions/time-invariant) system and a memoryless nonlinearity $\psi$:

      $$\dot{\vect{x}} = A \vect{x} + B u, \qquad y = C \vect{x}, \qquad u = -\psi(t, y).$$
properties:
  - |-
    A nonlinearity $\psi$ lies in the _sector_ $[\alpha, \beta]$ if, for every $t$ and every $y$,

    $$\alpha y^2 \leq y \psi(t, y) \leq \beta y^2.$$
  - |-
    The _absolute stability problem_ (or _Lur'e problem_) is to prove that the origin of a Lur'e system is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) for every nonlinearity in a given sector, using only the sector.
    The [circle criterion](/dictionary/definitions/circle-criterion) and the Popov criterion solve it with conditions on the [frequency response](/dictionary/definitions/frequency-response) of the linear part.
    For example, see [a linear plant in feedback with an uncertain sector-bounded nonlinearity](/dictionary/examples/linear-plant-in-feedback-with-an-uncertain-sector).
  - |-
    Aizerman's conjecture, that the Lur'e system is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) for every nonlinearity in the sector whenever it is for every linear gain $\psi(y) = k y$ with $\alpha \leq k \leq \beta$, is false in general.
  - |-
    The [describing function](/dictionary/definitions/describing-function) method predicts [limit cycles](/dictionary/definitions/limit-cycle) of Lur'e systems approximately.
---
Lur'e systems are named after Anatolii Lur'e, who studied them in 1944.
The name is also spelled "Lurie" and "Lure."
