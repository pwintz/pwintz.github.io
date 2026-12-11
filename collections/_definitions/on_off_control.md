---
published: false
title: On–Off Control
term: on–off control
applies_to: control laws
synonyms: [bang-bang control, two-position control]
levels:
  elementary:
    text: |-
      _On–off control_ is a way of controlling a machine that can only be fully on or fully off, like a heater.
      The controller turns the machine on when a quantity, such as the temperature of a room, is below its target, and turns the machine off when the quantity is above its target.
  high-school:
    text: |-
      Consider a controller that keeps a measured quantity near a [set point](/dictionary/definitions/set-point) using a device that has only two settings, such as a heater that is either fully on or fully off.
      In _on–off control_, the controller switches the device to the setting that pushes the quantity toward the set point: one setting when the quantity is below the set point, and the other setting when the quantity is above the set point.
  undergraduate:
    context: feedback control
    text: |-
      Consider a system with a scalar output $y$, a reference $r$, the error $e = r - y$, and a scalar [control input](/dictionary/definitions/control-input) $u$ that can take only the two values $u_{\min}$ and $u_{\max}$, such that $u_{\max}$ tends to increase $y$ and $u_{\min}$ tends to decrease $y$.
      In _on–off control_, the input is

      $$u(t) = \begin{cases} u_{\max} & \text{if } e(t) > 0, \\ u_{\min} & \text{if } e(t) < 0. \end{cases}$$
properties:
  - |-
    On–off control is nonlinear, and its input is a discontinuous function of the error.
  - |-
    If the switching is instant and the error stays near $0$, then the input switches back and forth faster and faster, which wears out real switches and motors.
    Real on–off controllers add _hysteresis_: the controller switches to $u_{\max}$ when $e > h$ and to $u_{\min}$ when $e < -h$, for a constant $h > 0$, and keeps its last setting while $\abs{e} \leq h$.
    For example, see [a thermostat that turns a heater fully on when the room is below $19$ °C and off when the room is above $21$ °C](/dictionary/examples/a-thermostat-that-turns-a-heater-on-below-19-c-and-off-above-21-c).
  - |-
    If neither $u_{\min}$ nor $u_{\max}$ holds the output at the [set point](/dictionary/definitions/set-point), then the output does not settle at the set point under on–off control, but oscillates about the set point.
---
"Bang-bang control" also names an input in [optimal control](/dictionary/definitions/optimal-control) that takes only its largest and smallest allowed values, such as the input in [moving a cart from rest at position $0$ to rest at position $1$ in the shortest time, with an acceleration $u(t)$ between $-1$ and $1$](/dictionary/examples/moving-a-cart-from-rest-to-rest-in-minimum-time-with-bounded-acceleration).
Such an input is computed from a model of the system, often before the system runs, instead of by switching on the sign of the error.
