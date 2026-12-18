---
published: false
title: 'The controller $C(s) = (s - 1)/(s + 1)$ for the plant $P(s) = 1/(s - 1)$, in a unity-feedback loop'
level: undergraduate
description: >-
  The controller cancels the unstable pole $s = 1$ of the plant with a zero.
  The loop transfer function is $L(s) = P(s) C(s) = 1/(s + 1)$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 2.5]
    y: [0, 4]
    var: t
    y_var: y
    curves:
      - { f: "exp(-2t)", from: 0, color: 0, key: 'y(t) \text{ for an impulse in the reference}' }
      - { f: "(2/3) exp(t) + (1/3) exp(-2t)", from: 0, color: 1, key: 'y(t) \text{ for an impulse at the plant input}' }
  alt: "The output y(t) of the loop over time for two impulse inputs. For an impulse in the reference, the output is e^(−2t), which decays to zero. For an impulse added at the input of the plant, the output is (2/3) e^t + (1/3) e^(−2t), which grows without bound."
values:
  complementary_sensitivity_function: '$T(s) = 1/(s + 2)$'
is: [bibo_stable]
is_not: [internally_stable]
why:
  complementary_sensitivity_function: >-
    The transfer function from the reference to the output of the controller $C(s) = (s - 1)/(s + 1)$ with the plant $P(s) = 1/(s - 1)$ is $T(s) = L(s)/(1 + L(s)) = 1/(s + 2)$, where $L(s) = 1/(s + 1)$.
  bibo_stable: >-
    The controller $C(s) = (s - 1)/(s + 1)$ with the plant $P(s) = 1/(s - 1)$ gives a BIBO stable transfer function $T(s) = 1/(s + 2)$ from the reference to the output, because its only pole $s = -2$ is in the open left half-plane.
  internally_stable: |-
    The controller $C(s) = (s - 1)/(s + 1)$ with the plant $P(s) = 1/(s - 1)$ is not internally stable, because the transfer function from a disturbance at the plant input to the output is

    $$\frac{P(s)}{1 + P(s) C(s)} = \frac{s + 1}{(s - 1)(s + 2)},$$

    which has the unstable pole $s = 1$.
---
