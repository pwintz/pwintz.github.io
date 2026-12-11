---
published: false
title: 'The ideal relay $\psi(u) = \operatorname{sgn}(u)$'
level: graduate
description: >-
  A switch whose output is $1$ when its input is positive and $-1$ when its input is negative, such as an on–off actuator.
figure:
  widget: function-plot
  params:
    var: t
    var_tex: '\omega t'
    x: [-0.8, 12.566]
    y: [-1.6, 1.6]
    curves:
      - { f: "sin(t)", from: 0, key: 'u = \sin(\omega t)' }
      - { f: "sign(sin(t))", from: 0, key: '\psi(u)' }
      - { f: "4 / pi sin(t)", from: 0, dash: true, key: '(4/\pi) \sin(\omega t)' }
  caption: |-
    The input $u = \sin(\omega t)$ with the amplitude $a = 1$, the output $\psi(u)$ of the relay, and the first harmonic $(4/\pi) \sin(\omega t)$ of the output.
  alt: "Two periods of the sinusoidal input with amplitude 1, the square wave that the relay outputs, which switches between 1 and −1 where the input crosses 0, and the first harmonic of the square wave, a sinusoid in phase with the input with amplitude 4 over pi."
values:
  describing_function: '$N(a) = 4/(\pi a)$'
why:
  describing_function: |-
    The describing function of the ideal relay $\psi(u) = \operatorname{sgn}(u)$ is $N(a) = 4/(\pi a)$.
    For the input $a \sin \theta$, the output is the square wave $\operatorname{sgn}(\sin \theta)$, whose first Fourier coefficients are $a_1 = 0$, since the relay is odd, and

    $$b_1 = \frac{1}{\pi} \int_0^{2 \pi} \operatorname{sgn}(\sin \theta) \sin \theta \diff{\theta} = \frac{4}{\pi}.$$

    The gain $N(a) = b_1/a$ shrinks as the amplitude grows, because the output keeps the size $1$ whatever the size of the input.
---
