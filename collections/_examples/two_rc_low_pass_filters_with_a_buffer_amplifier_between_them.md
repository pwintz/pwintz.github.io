---
published: false
title: 'Two RC low-pass filters with a buffer amplifier between them'
level: undergraduate
description: >-
  Each RC low-pass filter, with resistance $R$ and capacitance $C$, has the transfer function $1/(R C s + 1)$ from its input voltage to its output voltage when nothing draws current from its output.
  A buffer amplifier with gain $1$, which draws no current, copies the output voltage of the first filter to the input of the second filter.
is: [series_connection]
why:
  series_connection: >-
    Two RC low-pass filters with a buffer amplifier between them are a series connection of the two filters, because the buffer makes the output voltage of the first filter the input voltage of the second filter without drawing current from the first filter.
    So the [transfer function](/dictionary/definitions/transfer-function) of the circuit is the product $1/(R C s + 1)^2$ of the two filters' transfer functions.
---
Without the buffer, the second filter draws current from the first, and the transfer function is no longer the product.
See [this example](/dictionary/examples/two-identical-rc-low-pass-filters-wired-directly-one-after-the-other).
