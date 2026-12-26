---
published: false
title: 'Two identical RC low-pass filters wired directly one after the other'
level: undergraduate
description: >-
  Each RC low-pass filter, with resistance $R$ and capacitance $C$, has the transfer function $1/(R C s + 1)$ from its input voltage to its output voltage when nothing draws current from its output.
  The output of the first filter is wired directly to the input of the second filter.
is_not: [series_connection]
why:
  series_connection: >-
    Two identical RC low-pass filters wired directly one after the other are not a series connection of the two filters, because the second filter draws current from the first, which changes the output voltage of the first filter.
    The transfer function of the circuit is $1/(R^2 C^2 s^2 + 3 R C s + 1)$, not the product $1/(R C s + 1)^2 = 1/(R^2 C^2 s^2 + 2 R C s + 1)$ of the two filters' transfer functions.
---
### The Transfer Function of the Circuit

Let $V_{\text{in}}$ be the [Laplace transform](/dictionary/definitions/laplace-transform) of the input [voltage](/dictionary/definitions/voltage), $V_1$ that of the voltage across the first capacitor, and $V_2$ that of the voltage across the second capacitor, which is the output.
By Kirchhoff's current law, the current through the second resistor is the current into the second capacitor:

$$\frac{V_1 - V_2}{R} = C s V_2, \quad \text{so} \quad V_1 = (R C s + 1) V_2.$$

The current through the first resistor is the current into the first capacitor plus the current through the second resistor:

$$\frac{V_{\text{in}} - V_1}{R} = C s V_1 + \frac{V_1 - V_2}{R}.$$

Multiplying by $R$ and substituting $V_1 = (R C s + 1) V_2$ gives

$$V_{\text{in}} = (R C s + 2) V_1 - V_2 = \bigl((R C s + 2)(R C s + 1) - 1\bigr) V_2 = (R^2 C^2 s^2 + 3 R C s + 1) V_2.$$

The middle term $3 R C s$, instead of $2 R C s$, comes from the current that the second filter draws through the first resistor.
With a buffer amplifier between the filters, the transfer function is the product $1/(R C s + 1)^2$.
See [this example](/dictionary/examples/two-rc-low-pass-filters-with-a-buffer-amplifier-between-them).
