---
published: false
# TODO: Check the conditions of Branicky's theorem and of the dwell-time theorem against Branicky (1998) and Liberzon (2003).
title: Multiple Lyapunov Functions
term: multiple Lyapunov functions
applies_to: switched systems
levels:
  graduate:
    text: |-
      Consider a [switched system](/dictionary/definitions/switched-system) $\dot{\vect{x}} = f_{\sigma(t)}(\vect{x})$ with the modes $p \in \setdef{1, \dots, m}$ and an [equilibrium](/dictionary/definitions/equilibrium) at $\vect{0}$.
      _Multiple Lyapunov functions_ for the switched system are a family of [positive definite](/dictionary/definitions/positive-definite-function) functions $V_1, \dots, V_m$, one for each mode, such that each $V_p$ does not increase along the solutions of $\dot{\vect{x}} = f_p(\vect{x})$ while the mode $p$ is active.
properties:
  - |-
    A family of multiple Lyapunov functions proves stability only together with a condition on the values of the functions at the switching times, because a switch from the mode $p$ to the mode $q$ can increase the active function from $V_p(\vect{x})$ to $V_q(\vect{x})$.
  - |-
    _Branicky's condition:_ If, for each mode $p$, the values of $V_p$ at the times when the mode $p$ becomes active form a nonincreasing sequence, then $\vect{0}$ is [Lyapunov stable](/dictionary/definitions/lyapunov-stable).
  - |-
    If $\nabla V_p(\vect{x}) \cdot f_p(\vect{x}) \leq -\lambda V_p(\vect{x})$ for every $p$ and $\vect{x}$, and $V_q(\vect{x}) \leq \mu V_p(\vect{x})$ for every $p$, $q$, and $\vect{x}$, where $\lambda > 0$ and $\mu \geq 1$, then the [switched system](/dictionary/definitions/switched-system) is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) for every switching signal with a [dwell time](/dictionary/definitions/dwell-time) $\delta_D > \ln(\mu)/\lambda$.
  - |-
    Multiple Lyapunov functions can prove stability for restricted switching when no [common Lyapunov function](/dictionary/definitions/common-lyapunov-function) exists.
  - |-
    A switching law that always activates the mode whose function $V_p(\vect{x})$ is smallest makes the active function decrease at switches, which leads to [synergistic Lyapunov functions](/dictionary/definitions/synergistic-lyapunov-functions).
---
The method of multiple Lyapunov functions was developed by Peleties and DeCarlo (1991) and by Branicky (1998).
