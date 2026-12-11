---
published: false
title: State (Control System)
term: state
applies_to: control systems
synonyms: [state vector]
levels:
  high-school:
    text: |-
      Consider a system that changes over time, like a car driving on a road.
      The _state_ of the system at a time is a list of quantities, such as the car's position and [velocity](/dictionary/definitions/velocity), that together with the future inputs determines how the system changes from that time on.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{x}(t) = f\bigl(x(t), u(t)\bigr), \quad y(t) = h\bigl(x(t), u(t)\bigr),$$

      with the [input](/dictionary/definitions/input-control-system) $u(t) \in \reals^m$ and the [output](/dictionary/definitions/output-control-system) $y(t) \in \reals^p$.
      The _state_ of the system at the time $t$ is the vector $x(t) \in \reals^n$.
      The state at a time $t_0$ and the input on the interval $[t_0, t_1]$ determine the state and the output at every time in $[t_0, t_1]$.
properties:
  - |-
    The set $\reals^n$ of the values of the state is called the _state space_, and $n$ is called the _order_ of the system.
  - |-
    For example, see [the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$](/dictionary/examples/state-space-system-xdot1-eq-x2-xdot2-eq-minus-x1-minus-0-4-x2-plus-u), whose state is the position and the [velocity](/dictionary/definitions/velocity) of a mass on a spring.
  - |-
    The state of a system can be chosen in many ways.
    If $T$ is an [invertible](/dictionary/definitions/invertible-matrix) $n \times n$ matrix, then $z = T x$ is also a state of the system, with

    $$\dot{z} = T f(T\invs z, u), \quad y = h(T\invs z, u).$$
  - |-
    A [controller](/dictionary/definitions/controller) that uses the whole state, $u = k(x)$, is called [state feedback](/dictionary/definitions/state-feedback), and a controller that uses only the output is called [output feedback](/dictionary/definitions/output-feedback).
  - |-
    In discrete time, the state changes by the rule $x_{k+1} = f(x_k, u_k)$ instead of a [differential equation](/dictionary/definitions/differential-equation).
---
The state summarizes the past of the system: two histories of the input that lead to the same state $x(t_0)$ give the same state and output after $t_0$ for the same input after $t_0$.
