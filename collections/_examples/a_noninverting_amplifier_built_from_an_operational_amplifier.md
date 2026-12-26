---
published: false
title: 'A noninverting amplifier built from an operational amplifier'
level: undergraduate
description: |-
  An operational amplifier with a large gain $A$ amplifies the difference between the input voltage $v_{\text{in}}$ and the fraction $\beta v_{\text{out}}$ of its output voltage that a voltage divider across the output gives, where $0 < \beta \leq 1$:

  $$v_{\text{out}} = A (v_{\text{in}} - \beta v_{\text{out}}).$$
is: [
  feedback_connection,
  negative_feedback
]
is_not: [series_connection]
why:
  series_connection: >-
    A noninverting amplifier built from an operational amplifier is not a series connection of the operational amplifier and the voltage divider, although the divider's input is the amplifier's output, because the divider's output also returns to the amplifier's input.
  feedback_connection: >-
    A noninverting amplifier built from an operational amplifier is a feedback connection of the operational amplifier, with gain $A$, and the voltage divider, with gain $\beta$, because the divider's input is the amplifier's output, and the divider's output is subtracted from $v_{\text{in}}$ at the amplifier's input.
    So the gain of the circuit is $A/(1 + A \beta)$.
  negative_feedback: >-
    A noninverting amplifier built from an operational amplifier is negative feedback, because the fraction $\beta v_{\text{out}}$ of the output is subtracted from the input voltage: a rise in $v_{\text{out}}$ lowers the difference that the operational amplifier amplifies.
    For a large gain $A$, the gain $A/(1 + A \beta)$ of the circuit is close to $1/\beta$, which depends only on the resistors of the divider.
---
