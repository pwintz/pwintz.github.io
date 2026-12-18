---
published: false
title: Small-Time Locally Controllable
term: small-time locally controllable
applies_to: control systems
synonyms: [STLC, small-time local controllability]
levels:
  graduate:
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with admissible inputs, and let $R(\vect{x}_0, \leq T)$ be its [reachable set](/dictionary/definitions/reachable-set) from $\vect{x}_0$ within time $T$.
      The system is _small-time locally controllable_ from $\vect{x}_0$ if, for every time $T > 0$, the point $\vect{x}_0$ is in the [interior](/dictionary/definitions/interior) of $R(\vect{x}_0, \leq T)$.
properties:
  - |-
    Every system that is small-time locally controllable from $\vect{x}_0$ is [accessible](/dictionary/definitions/accessible-control-system) from $\vect{x}_0$.
  - |-
    A [linear](/dictionary/definitions/linear-system) system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with unbounded inputs is small-time locally controllable from $\vect{0}$ if and only if it satisfies the [Kalman rank condition](/dictionary/definitions/kalman-rank-condition).
  - |-
    A driftless system $\dot{\vect{x}} = g_1(\vect{x}) u_1 + \dots + g_m(\vect{x}) u_m$, with inputs in a set that contains a [neighborhood](/dictionary/definitions/neighborhood) of $\vect{0}$, is small-time locally controllable from every point at which it satisfies the [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition).
---
### Meaning

Small-time local controllability says that the system can reach every state near $\vect{x}_0$, in every direction, as quickly as desired.
It is a local form of [controllability](/dictionary/definitions/controllable), and it is usually asked at an [equilibrium](/dictionary/definitions/equilibrium) $\vect{x}_0$ with $f(\vect{x}_0, \vect{0}) = \vect{0}$.

### Checking it

For systems with drift, the [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition) implies only [accessibility](/dictionary/definitions/accessible-control-system), not small-time local controllability.
Sufficient conditions for small-time local controllability, such as the Hermes and Sussmann conditions, ask that the "bad" [Lie brackets](/dictionary/definitions/lie-bracket), which contain the drift an odd number of times and each input field an even number of times and can push the state in only one direction, be balanced by brackets of lower degree.
