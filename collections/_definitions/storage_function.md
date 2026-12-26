---
published: false
title: Storage Function
term: storage function
applies_to: input-output systems
levels:
  undergraduate:
    context: physical systems
    text: |-
      Consider a physical system that stores [energy](/dictionary/definitions/energy) and receives energy through its input.
      A _storage function_ for the system is a function $V \geq 0$ of the state of the system such that the rate of increase of $V$ is at most the power supplied through the input.
    figure:
      widget: storage-function
      caption: |-
        A block on a spring and a damper, pushed by a force $u$ (the input), with velocity $y$ (the output) and position $q$.
        Below the block, the energy stored in the spring and the motion, $V = \tfrac{1}{2} q^2 + \tfrac{1}{2} y^2$, the energy dissipated by the damper, and the initial energy plus the energy supplied by the force, over time.
        Choose the input or the damping $c$.
      alt: "An animation of a block on a spring and a damper attached to a wall, pushed by a force, above a plot over time of the stored energy and the dissipated energy, which add up to the initial energy plus the supplied energy."
  graduate:
    context: nonlinear control
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with output $\vect{y} = h(\vect{x}, \vect{u})$ such that $\vect{u}$ and $\vect{y}$ have the same dimension.
      A _storage function_ for the system is a [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $V$ such that $V(\vect{x}) \geq 0$ for all $\vect{x}$ and

      $$\nabla V(\vect{x}) \cdot f(\vect{x}, \vect{u}) \leq \vect{u}\trans h(\vect{x}, \vect{u})$$

      for all $\vect{x}$ and $\vect{u}$.
      Along solutions, this inequality is written $\dot{V} \leq \vect{u}\trans \vect{y}$.
properties:
  - |-
    A system is [passive](/dictionary/definitions/passive) if and only if it has a storage function.
  - |-
    If a storage function $V$ is [positive definite](/dictionary/definitions/positive-definite-function), then $V$ is a [Lyapunov function](/dictionary/definitions/lyapunov-function) for the [unforced](/dictionary/definitions/unforced) system $\dot{\vect{x}} = f(\vect{x}, \vect{0})$, because $\vect{u} = \vect{0}$ gives $\dot{V} \leq 0$.
  - |-
    A system can have many storage functions: if $V$ is a storage function, then $V + c$ is a storage function for every constant $c \geq 0$.
---
### Supply rate and dissipation

The quantity $\vect{u}\trans \vect{y}$ is the _supply rate_, which is the instantaneous power supplied through the input in a physical system, such as [voltage](/dictionary/definitions/voltage) times [current](/dictionary/definitions/electric-current) in a circuit or force times velocity in a mechanical system.
The derivative $\dot{V}$ is the _storage rate_.
Integrating the inequality $\vect{u}\trans \vect{y} \geq \dot{V}$ from $0$ to $t$ gives the _dissipativity inequality_

$$\int_0^t \vect{u}(\tau)\trans \vect{y}(\tau) \diff{\tau} \geq V(\vect{x}(t)) - V(\vect{x}(0)).$$

The [energy](/dictionary/definitions/energy) supplied up to time $t$ is at least the increase in stored energy.
The difference between the two sides is the energy dissipated up to time $t$.
Writing this energy as $D(t) \geq 0$ gives the _dissipation equality_

$$\int_0^t \vect{u}(\tau)\trans \vect{y}(\tau) \diff{\tau} = V(\vect{x}(t)) - V(\vect{x}(0)) + D(t).$$

### Other supply rates

A storage function can be defined for a supply rate $w(\vect{u}, \vect{y})$ other than $\vect{u}\trans \vect{y}$ by requiring $\dot{V} \leq w(\vect{u}, \vect{y})$.
This more general notion is called _dissipativity_.
The supply rate $w(\vect{u}, \vect{y}) = \gamma^2 \norm{\vect{u}}^2 - \norm{\vect{y}}^2$ gives a [finite $L_2$ gain](/dictionary/definitions/finite-l2-gain) of at most $\gamma$.
The supply rate $w(\vect{x}, \vect{d}) = \sigma(\norm{\vect{d}}) - \alpha_3(\norm{\vect{x}})$ gives an [ISS-Lyapunov function](/dictionary/definitions/iss-lyapunov-function).
See [Storage Function vs. ISS-Lyapunov Function](/dictionary/distinctions/storage-function-vs-iss-lyapunov-function).
