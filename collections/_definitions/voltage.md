---
published: false
title: Voltage
term: voltage
applies_to: electric circuits and electric fields
synonyms: [potential difference, electric potential difference, '$V$']
levels:
  high-school:
    text: |-
      Consider two points in an electric circuit, such as the two terminals of a battery.
      The _voltage_ between the points is the change in electric potential [energy](/dictionary/definitions/energy) per unit of charge when a charge moves from one point to the other.
      If the electric potential energy of a charge $q$ changes by $\Delta U$ when the charge moves from one point to the other, then the voltage between the points is

      $$V = \frac{\Delta U}{q}.$$

      Voltage is measured in volts (V), where one volt is one joule per coulomb.
    figure:
      widget: circuit-voltage
      alt: "A circuit of a 9 V battery and a 100 Ω resistor and a 200 Ω resistor in series, with two points a and b that the reader drags along the wires. A box works out the voltage from a to b as the change in the electric potential energy of a charge of 2 C moved from a to b, divided by the charge. The voltage is 0 for two points on the same wire, 3 V across the 100 Ω resistor, 6 V across the 200 Ω resistor, and 9 V across the battery, with a negative sign when b is on the side of lower potential."
  undergraduate:
    context: electrostatics
    text: |-
      Consider a static electric field $\vect{E}$ with the electric potential $\varphi$, so that $\vect{E} = -\nabla \varphi$ is the negative of the [gradient](/dictionary/definitions/gradient) of $\varphi$, and two points $a$ and $b$.
      The _voltage_ from $a$ to $b$ is the difference of the potentials at the two points:

      $$V = \varphi(b) - \varphi(a) = -\int_a^b \vect{E} \cdot \diff{\vect{\ell}},$$

      where the integral is along a curve from $a$ to $b$.
properties:
  - |-
    (Kirchhoff's voltage law.)
    The voltages around each closed loop of an electric circuit add up to $0$.
  - |-
    The voltage across a component that obeys Ohm's law is $V = I R$, where $I$ is the [current](/dictionary/definitions/electric-current) through the component and $R$ is its [resistance](/dictionary/definitions/resistance).
  - |-
    The [power](/dictionary/definitions/power) delivered to a component of a circuit is $P = V I$, where $V$ is the voltage across the component and $I$ is the [current](/dictionary/definitions/electric-current) through it.
---
### Voltage at a Point

In a circuit, the voltage "at" a point, or "at" a node, means the voltage between that point and a reference point, called _ground_, whose potential is taken to be $0$.

### Path Independence

For a static electric field, the integral $\int_a^b \vect{E} \cdot \diff{\vect{\ell}}$ is the same along every curve from $a$ to $b$, which is why the voltage between two points is well defined.
A changing magnetic field makes the integral depend on the curve, and then the voltage between two points depends on the path along which it is measured.
