---
title: Uniformly Stable Equilibrium
term: uniformly stable
applies_to: equilibria of time-varying systems
background: |-
  An [equilibrium](/dictionary/definitions/equilibrium) is [Lyapunov stable](/dictionary/definitions/lyapunov-stable) if solutions that start close enough to it stay close to it.
  In a time-varying system, the equations change with time, so how close a solution must start can depend on when it starts.
  If that required closeness shrinks toward zero for later and later starting times, then no single closeness works for every starting time.
  Uniform stability asks for one closeness that works for every starting time.
levels:
  graduate:
    context: time-varying systems
    text: |-
      Consider a time-varying system $\dot{x} = f(t, x)$ with an [equilibrium](/dictionary/definitions/equilibrium) at $0$, and its solutions $x(t)$ starting at $x(t_0)$ at the initial time $t_0$.
      The equilibrium is _uniformly stable_ if, for every $\varepsilon > 0$, there is a $\delta > 0$, independent of $t_0$, such that

      $$\norm{x(t_0)} < \delta \implies \norm{x(t)} < \varepsilon \quad \text{for all } t \geq t_0 \text{ and every } t_0 \geq 0.$$
    caveat: >-
      For a [Lyapunov stable](/dictionary/definitions/lyapunov-stable) [equilibrium](/dictionary/definitions/equilibrium) of a time-varying system, $\delta$ may depend on $t_0$.
properties:
  - |-
    For a [time-invariant](/dictionary/definitions/time-invariant) system, every stable [equilibrium](/dictionary/definitions/equilibrium) is uniformly stable, because shifting the initial time does not change the solutions.
---
