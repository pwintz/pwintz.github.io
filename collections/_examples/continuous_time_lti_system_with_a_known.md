---
published: false
title: 'Continuous-time LTI system, with a known characteristic polynomial'
level: undergraduate
is: [
  routh_hurwitz,
  lyapunov_direct,
  lyapunov_indirect
]
is_not: [jury_criterion]
why:
  routh_hurwitz: >-
    The Routh–Hurwitz criterion applies to a continuous-time LTI system with a known characteristic polynomial, because the criterion checks whether every root of a polynomial is in the left half-plane.
  lyapunov_direct: >-
    Lyapunov's direct method applies to a continuous-time LTI system $\dot{x} = A x$, because solving the Lyapunov equation $A\trans P + P A = -Q$ gives a quadratic Lyapunov function $V(x) = x\trans P x$ when the system is stable.
  lyapunov_indirect: >-
    Lyapunov's indirect method applies to a continuous-time LTI system, because the linearization of an LTI system is the system itself.
  jury_criterion: >-
    The Jury criterion does not apply to a continuous-time LTI system, because the Jury criterion checks whether the roots of a polynomial are inside the unit circle, which is the stability condition for discrete-time systems.
---
