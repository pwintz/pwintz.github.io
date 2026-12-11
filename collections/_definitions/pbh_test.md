---
published: false
title: Popov–Belevitch–Hautus Test
term: PBH test
applies_to: linear control systems
synonyms: [Popov–Belevitch–Hautus test, Hautus test, Hautus lemma, PBH rank test]
levels:
  undergraduate:
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) control system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$, where $A$ is an $n \times n$ matrix.
      The _PBH test_ is the theorem that the system is [controllable](/dictionary/definitions/controllable) if and only if, for every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ (real or complex),

      $$\rankOf{\begin{bmatrix} A - \lambda I & B \end{bmatrix}} = n.$$
properties:
  - |-
    The rank condition holds for every [complex number](/dictionary/definitions/complex-number) $\lambda$ that is not an [eigenvalue](/dictionary/definitions/eigenvalue) of $A$, because $A - \lambda I$ is then [invertible](/dictionary/definitions/invertible-matrix), so the test can be stated for all $\lambda \in \complexes$.
  - |-
    The [eigenvector](/dictionary/definitions/eigenvector) form of the test: the system is uncontrollable if and only if there is a nonzero vector $\vect{w}$ such that

    $$\vect{w}\trans A = \lambda \vect{w}\trans \quad \text{and} \quad \vect{w}\trans B = \vect{0}.$$

    The [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ is then called an _uncontrollable mode_, and no input can change the component $\vect{w}\trans \vect{x}$, which satisfies $\frac{d}{dt}(\vect{w}\trans \vect{x}) = \lambda \vect{w}\trans \vect{x}$.
  - |-
    The system $\dot{\vect{x}} = A \vect{x}$ with the output $\vect{y} = C \vect{x}$ is [observable](/dictionary/definitions/observable) if and only if, for every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$,

    $$\rankOf{\begin{bmatrix} A - \lambda I \\ C \end{bmatrix}} = n.$$
  - |-
    The system is [stabilizable](/dictionary/definitions/stabilizable) if and only if the rank condition holds for every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ such that $\operatorname{Re}(\lambda) \geq 0$.
    The system is [detectable](/dictionary/definitions/detectable) if and only if the [observability](/dictionary/definitions/observable) rank condition holds for every such eigenvalue.
  - |-
    The PBH test is equivalent to the [Kalman rank condition](/dictionary/definitions/kalman-rank-condition), but it also identifies which [eigenvalues](/dictionary/definitions/eigenvalue) are uncontrollable.
---
The test is named after Vasile M. Popov, Vitold Belevitch, and Malo Hautus, who found it independently.
