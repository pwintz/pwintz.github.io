---
title: Equilibrium
term: equilibrium
applies_to: dynamical systems
synonyms: [equilibrium point, rest point, stationary point]
levels:
  elementary:
    text: |-
      Think of a system that changes over time, like a [ball](/dictionary/definitions/ball) rolling around in a bowl.
      An _equilibrium_ is a state in which the system stays put.
  high-school:
    text: |-
      Consider a system whose state changes over time.
      An _equilibrium_ is a state where the system stays as it is: if it starts there, it never moves.
  undergraduate:
    text: |-
      An _equilibrium_ of continuous-time system $\dot{\vect{x}} = f(\vect{x})$ is a state $\vect{x}^{\ast}$ with

      $$f(\vect{x}^{\ast}) = \vect{0}.$$

      An _equilibrium_ of a discrete-time system $\vect{x}_{k+1} = f(\vect{x}_k)$ is a state $\vect{x}^{\ast}$ such that 
      
      $$f(\vect{x}^{\ast}) = \vect{x}^{\ast}.$$
properties:
  - |-
    An equilibrium of $\vect{x}_{k+1} = f(\vect{x}_k)$ is a [fixed point](/dictionary/definitions/fixed-point) of $f$, but an equilibrium of $\dot{\vect{x}} = f(\vect{x})$ is a zero of $f$, not a fixed point of $f$.
  - |-
    An equilibrium of $\dot{\vect{x}} = f(\vect{x})$ is a [fixed point](/dictionary/definitions/fixed-point) of every [flow map](/dictionary/definitions/flow) $\vect{x}(0) \mapsto \vect{x}(t)$.
---
