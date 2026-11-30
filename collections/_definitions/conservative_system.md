---
# TODO: Check that all three versions of conservative are equivalent.
published: false
title: Conservative System
term: conservative system
applies_to: mechanical systems
levels:
  high-school:
    context: mechanics
    text: |-
      Consider a mechanical system moving under forces.
      The system is _conservative_ if the total [energy](/dictionary/definitions/energy) of the system stays constant as the system moves.
      
      More precisely, for a system with total energy  

      $$E = U + K $$

      where $U$ is the potential energy and $K$ is the kinetic energy, the value of $E$ is constant over time:

      $$\frac{d}{dt} E = 0.$$

  undergraduate:
    context: classical mechanics
    text: |-
      Consider a mechanical system with generalized coordinates $q = (q_1, \dots, q_n)$.
      The system is _conservative_ if every force that does [work](/dictionary/definitions/work) on the system comes from a potential [energy](/dictionary/definitions/energy) $V(q)$ that depends only on the positions:

      $$F = -\nabla V(q).$$

      Forces that do no work are allowed, such as the force of a fixed frictionless surface, which is perpendicular to the motion.
  graduate:
    context: dynamical systems
    text: |-
      Consider a system $\dot{x} = f(x)$ with state $x \in \reals^n$.
      The system is _conservative_ if it has a _conserved quantity_: a [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $E : \reals^n \to \reals$ that is constant on no open set and that is constant along every solution:

      $$\nabla E(x) \cdot f(x) = 0 \quad \text{for every } x.$$

properties:
  - |-
    In a conservative system, the total [energy](/dictionary/definitions/energy) $E = U + K$, the potential energy plus the kinetic energy, is constant along every motion.
  - |-
    Friction, air resistance, and other damping forces make a system non-conservative, because these forces turn mechanical [energy](/dictionary/definitions/energy) into heat.
  - |-
    A conservative system has the [Lagrangian](/dictionary/definitions/lagrangian) $L = T - V$.
---
In dynamical systems, a system $\dot{x} = f(x)$ is sometimes called _conservative_ if the [flow](/dictionary/definitions/flow) preserves volume, which is a separate definition of the word.

### Why the levels agree

For a particle of mass $m$ at position $q$ that moves under a force $F = -\nabla V(q)$, Newton's second law $m \ddot{q} = -\nabla V(q)$ gives

$$\frac{\diff{}}{\dt} \left( \tfrac{1}{2} m \norm{\dot{q}}^2 + V(q) \right) = \dot{q} \cdot \left( m \ddot{q} + \nabla V(q) \right) = 0.$$

So a system that is conservative in the undergraduate sense keeps its total energy $E = K + V$ constant, as in the high-school definition, and $E$, as a function of the state $x = (q, \dot{q})$, is a conserved quantity, as in the graduate definition.
A force that does no work, such as the magnetic force on a moving charge, which is perpendicular to the velocity, changes none of these conclusions.

A gradient system $\dot{x} = -\nabla V(x)$ is not conservative: along its solutions, $V$ decreases at the rate $\norm{\nabla V(x)}^2$.