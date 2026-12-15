---
title: State (Control System)
term: state
applies_to: control systems
synonyms: [state vector]
levels:
  high-school:
    text: |-
      Consider a system that changes over time, like a car driving on a road.
      The _state_ of the system is a list of quantities, such as the car's position and [velocity](/dictionary/definitions/velocity), that together with the future inputs, determines how the system changes from that time on.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{\vect{x}} = f\bigl(\vect{x}, \vect{u}\bigr), \quad \vect{y} = h\bigl(\vect{x}, \vect{u}\bigr),$$

      with the [input](/dictionary/definitions/input-control-system) $\vect{u} \in \reals^m$ and the [output](/dictionary/definitions/output-control-system) $\vect{y} \in \reals^p$.
      The vector $\vect{x} \in \reals^n$ is called the _state_ of the system.
      
    # the function $t \mapsto \vect{x}(t)$ is called the _state trajectory_.
    # The _state_ of the system at the time $t$ is the vector $\vect{x}(t) \in \reals^n$.
    # The state at a time $t_0$ and the input on the interval $[t_0, t_1]$ determine the state and the output at every time in $[t_0, t_1]$.
properties:
  - |-
    The set $\reals^n$ of the values of the state is called the _state space_.
  - |-
    The number $n$ is called the _dimension_ of the state space or the _order_ of the system.
---
The state summarizes the past of the system: two histories of the input that lead to the same state $\vect{x}(t_0)$ give the same state and output after $t_0$ for the same input after $t_0$.

A [controller](/dictionary/definitions/controller) that uses the whole state, $\vect{u} = k(\vect{x})$, is called [state feedback](/dictionary/definitions/state-feedback).

In discrete time, the state changes by the rule $\vect{x}_{k+1} = f(\vect{x}_k, \vect{u}_k)$ instead of a [differential equation](/dictionary/definitions/differential-equation).

### Non-uniqueness of State Representation

The state of a system can be chosen in many ways.
If $T$ is an [invertible](/dictionary/definitions/invertible-matrix) $n \times n$ matrix, then $\vect{z} = T \vect{x}$ is also a state of the system, with

$$\dot{\vect{z}} = T f(T\invs \vect{z}, \vect{u}), \quad \vect{y} = h(T\invs \vect{z}, \vect{u}).$$