---
title: Energy
term: energy
applies_to: physical systems
synonyms: ['$E$']
levels:
  high-school:
    text: |-
      When a force pushes an object through a distance, in the direction of the force, the force does [work](/dictionary/definitions/work) on the object, equal to the force times the distance.
      Consider a physical system, such as a moving ball or a stretched spring.
      The _energy_ of the system is the amount of work that the system can do, such as the work that a moving ball does on whatever the ball pushes as the ball slows down, or the work that a stretched spring does as the spring relaxes.
      Work done on a system adds energy to the system, and work done by the system takes energy away from it.
      Energy is measured in joules (J): one joule is the work done by a force of one newton over a distance of one meter.
  undergraduate:
    context: classical mechanics
    text: |-
      Consider a particle of mass $m$ at position $x$, moving with velocity $v$ in a conservative force field with potential energy $V(x)$.
      The (mechanical) _energy_ of the particle is the sum of its kinetic energy and its potential energy:

      $$E = \frac{1}{2} m \norm{v}^2 + V(x).$$
properties:
  - |-
    Energy is a scalar, which has a size but no direction.
  - |-
    The total energy of an isolated system is constant, but energy can change form.
    For example, in an inelastic collision, some kinetic energy is lost to other forms of energy, such as heat or sound.
  - |-
    The kinetic energy and the [momentum](/dictionary/definitions/momentum) $p = m v$ of a particle are related by $K = \norm{p}^2 / (2 m)$.
  - |-
    Energy is the conserved quantity that comes from symmetry under shifts in time (Noether's theorem).
---
One joule is $1 \ \mathrm{kg} \cdot \mathrm{m}^2 / \mathrm{s}^2$, or one newton meter.

For a [conservative system](/dictionary/definitions/conservative-system), the [Hamiltonian](/dictionary/definitions/hamiltonian) is the total energy.

In signal processing, the "energy" of a signal $y$ is $\int \abs{y(t)}^2 \dt$, which is a different, though related, quantity.
If $y(t)$ is the [voltage](/dictionary/definitions/voltage) across a resistor of $1$ ohm, then the power delivered to the resistor is $y(t)^2$ watts, so $\int y(t)^2 \dt$ is the energy in joules that the signal delivers to the resistor.
For other signals, the name is borrowed by analogy, and the "energy" has no physical units.
