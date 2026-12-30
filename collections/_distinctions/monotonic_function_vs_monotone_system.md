---
published: false
title: Monotonic Function vs. Monotone System
kind: siblings
areas: [analysis, dynamics]
summary: >
  "Monotone" means order-preserving for both functions and dynamical systems, but the two terms are easy to misread.
  A [monotonic function](/dictionary/definitions/monotonic-function) of a real [variable](/dictionary/definitions/variable) moves in only one direction: it is [nondecreasing](/dictionary/definitions/nondecreasing-function) or [nonincreasing](/dictionary/definitions/nonincreasing-function).
  A [monotone system](/dictionary/definitions/monotone-system) is a dynamical system whose solutions keep the order of their initial states: if $\vect{x}_0 \leq \vect{y}_0$ entry by entry, then $\vect{x}(t) \leq \vect{y}(t)$ at every later time.
  A monotone system's solutions need not be monotonic functions of time.
relation:
  - context: 'For a system with the flow $\vect{x}_0 \mapsto \vect{x}(t)$:'
    relation: 'monotone system ⇔ at each time $t \geq 0$, the flow is a monotone function of $\vect{x}_0$'
terms:
  - monotonic_function
  - monotone_system
examples:
  - example: x_to_x_cubed
  - example: x_sq_on_reals
  - example: xdot_1_eq_minus_x_1_xdot_2_eq_x_1_minus_x_2
  - example: the_harmonic_oscillator_xdot_1_eq_x_2_xdot_2_eq_minus_x_1
---
## Monotone in what

A [monotone system](/dictionary/definitions/monotone-system) is monotone in the initial state, not in time.
For a scalar system $\dot{x} = f(x)$, both hold: solutions cannot cross, so the system is monotone, and each solution moves in only one direction, so it is a [monotonic function](/dictionary/definitions/monotonic-function) of time.
For a system of two or more equations, a solution of a monotone system can rise and then fall.
See [this example](/dictionary/examples/xdot-1-eq-minus-x-1-xdot-2-eq-x-1-minus-x-2).
