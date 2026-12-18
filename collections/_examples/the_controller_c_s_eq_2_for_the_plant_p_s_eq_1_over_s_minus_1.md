---
published: false
title: 'The controller $C(s) = 2$ for the plant $P(s) = 1/(s - 1)$, in a unity-feedback loop'
level: undergraduate
description: >-
  The loop transfer function is $L(s) = P(s) C(s) = 2/(s - 1)$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 2.5]
    y: [0, 4]
    var: t
    y_var: y
    curves:
      - { f: "2 exp(-t)", from: 0, color: 0, key: 'y(t) \text{ for an impulse in the reference}' }
      - { f: "exp(-t)", from: 0, color: 1, key: 'y(t) \text{ for an impulse at the plant input}' }
  alt: "The output y(t) of the loop over time for two impulse inputs. For an impulse in the reference, the output is 2e^(−t), and for an impulse added at the input of the plant, the output is e^(−t). Both decay to zero."
values:
  complementary_sensitivity_function: '$T(s) = 2/(s + 1)$'
is: [
  bibo_stable,
  internally_stable
]
why:
  complementary_sensitivity_function: >-
    The transfer function from the reference to the output of the controller $C(s) = 2$ with the plant $P(s) = 1/(s - 1)$ is $T(s) = L(s)/(1 + L(s)) = 2/(s + 1)$, where $L(s) = 2/(s - 1)$.
  bibo_stable: >-
    The controller $C(s) = 2$ with the plant $P(s) = 1/(s - 1)$ gives a BIBO stable transfer function $T(s) = 2/(s + 1)$ from the reference to the output, because its only pole $s = -1$ is in the open left half-plane.
  internally_stable: |-
    The controller $C(s) = 2$ with the plant $P(s) = 1/(s - 1)$ is internally stable, because each of the four transfer functions of the loop,

    $$\frac{1}{1 + P C} = \frac{s - 1}{s + 1}, \quad \frac{P}{1 + P C} = \frac{1}{s + 1}, \quad \frac{C}{1 + P C} = \frac{2 (s - 1)}{s + 1}, \quad \frac{P C}{1 + P C} = \frac{2}{s + 1},$$

    has its only pole at $s = -1$.
---
