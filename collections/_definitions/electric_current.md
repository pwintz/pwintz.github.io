---
published: false
title: Electric Current
term: electric current
applies_to: electric circuits
synonyms: ['$I$']
levels:
  high-school:
    text: |-
      Consider a wire through which electric charge moves.
      The _electric current_ through the wire is the rate at which charge passes through a cross-section of the wire.
      If a charge $Q$ passes through the cross-section at a constant rate in a time $t$, then the current is

      $$I = \frac{Q}{t}.$$

      Current is measured in amperes (A), where one ampere is one coulomb per second.
    figure:
      widget: electric-current
      alt: "An animation of charges moving along a wire through a cross-section, with an arrow for the direction of the current. The reader chooses whether the moving charges are positive charges, which move in the direction of the current, or electrons, which move against it, and sets their speed. A box counts the charge Q that has passed the cross-section in the time t and works out the current I = Q/t."
  undergraduate:
    text: |-
      Consider a surface $S$ through which electric charge moves, and let $Q(t)$ be the net charge that has passed through $S$ in a chosen direction by the time $t$.
      The _electric current_ through $S$ is the rate of change of $Q$:

      $$I(t) = \frac{\diff{Q}}{\dt}.$$
properties:
  - |-
    The direction of a current is the direction in which positive charge moves through the surface.
  - |-
    (Kirchhoff's current law.)
    The currents into each node of an electric circuit add up to $0$.
  - |-
    The current through a component that obeys Ohm's law is $I = V / R$, where $V$ is the [voltage](/dictionary/definitions/voltage) across the component and $R$ is its [resistance](/dictionary/definitions/resistance).
  - |-
    The [power](/dictionary/definitions/power) delivered to a component of a circuit is $P = V I$, where $V$ is the [voltage](/dictionary/definitions/voltage) across the component and $I$ is the current through it.
---
### Electrons in a Wire

In a metal wire, the charge that moves is carried by electrons, which are negatively charged.
So the electrons move in the direction opposite to the current.

### Current in Circuits

In circuit diagrams, a current is drawn as an arrow along a wire, in the direction that is counted as positive.
A negative current then means that positive charge moves against the arrow.
