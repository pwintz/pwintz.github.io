---
published: false
title: 'A particle of mass $m$ and charge $e$ at position $\vect{x} \in \reals^3$, in a magnetic field with vector potential $A(\vect{x})$ and no electric field'
level: graduate
values:
  lagrangian: '$L = \frac{1}{2} m \norm{\dot{\vect{x}}}^2 + e \, \dot{\vect{x}} \cdot A(\vect{x})$'
  conjugate_momentum: '$\vect{p} = m \dot{\vect{x}} + e A(\vect{x})$'
  hamiltonian: '$H = \norm{\vect{p} - e A(\vect{x})}^2 / (2 m)$'
why:
  lagrangian: >-
    The Lagrangian of a charged particle in a magnetic field is $\frac{1}{2} m \norm{\dot{\vect{x}}}^2 + e \, \dot{\vect{x}} \cdot A(\vect{x})$, whose Euler–Lagrange equations give the Lorentz force $m \ddot{\vect{x}} = e \, \dot{\vect{x}} \times (\nabla \times A)$.
    The magnetic force depends on the velocity, so the magnetic force does not come from a potential energy $V(\vect{x})$, even though the force does no work.
  conjugate_momentum: >-
    The conjugate momentum of a charged particle in a magnetic field is $\vect{p} = \partial L / \partial \dot{\vect{x}} = m \dot{\vect{x}} + e A(\vect{x})$, which differs from the ordinary momentum $m \dot{\vect{x}}$.
  hamiltonian: >-
    The Hamiltonian of a charged particle in a magnetic field is $H = \vect{p} \cdot \dot{\vect{x}} - L$ with $\dot{\vect{x}} = (\vect{p} - e A) / m$, which gives the kinetic energy $\frac{1}{2} m \norm{\dot{\vect{x}}}^2$ written in terms of $\vect{p}$.
---
