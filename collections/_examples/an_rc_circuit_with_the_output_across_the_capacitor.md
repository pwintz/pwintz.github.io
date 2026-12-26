---
published: false
title: 'An RC circuit with the output voltage across the capacitor'
level: undergraduate
detail: >-
  An input [voltage](/dictionary/definitions/voltage) $v_{\text{in}}$ drives a resistor with resistance $R$ in series with a capacitor with capacitance $C$, and the output $v_{\text{out}}$ is the voltage across the capacitor.
is: [low_pass_filter]
is_not: [high_pass_filter]
why:
  low_pass_filter: >-
    An RC circuit with the output across the capacitor is a low-pass filter, with the transfer function $H(s) = 1/(1 + R C s)$ and the cutoff frequency $f_c = 1/(2 \pi R C)$: at low frequencies, the capacitor has time to charge to the input voltage, but at high frequencies, it does not.
  high_pass_filter: >-
    An RC circuit with the output across the capacitor is not a high-pass filter, because a constant input voltage charges the capacitor to that voltage, so the circuit passes the frequency $0$.
---
