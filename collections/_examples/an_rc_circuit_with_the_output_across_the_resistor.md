---
published: false
title: 'An RC circuit with the output voltage across the resistor'
level: undergraduate
detail: >-
  An input [voltage](/dictionary/definitions/voltage) $v_{\text{in}}$ drives a capacitor with capacitance $C$ in series with a resistor with resistance $R$, and the output $v_{\text{out}}$ is the voltage across the resistor.
is: [high_pass_filter]
is_not: [low_pass_filter]
why:
  low_pass_filter: >-
    An RC circuit with the output across the resistor is not a low-pass filter, because a constant input voltage charges the capacitor until no [current](/dictionary/definitions/electric-current) flows, and then the voltage across the resistor is $0$.
  high_pass_filter: >-
    An RC circuit with the output across the resistor is a high-pass filter, with the transfer function $H(s) = R C s/(1 + R C s)$ and the cutoff frequency $f_c = 1/(2 \pi R C)$: at high frequencies, the capacitor does not have time to charge, so the input voltage appears across the resistor.
---
