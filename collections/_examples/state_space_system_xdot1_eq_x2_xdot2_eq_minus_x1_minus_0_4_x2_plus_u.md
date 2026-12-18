---
published: false
title: 'The state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$'
level: undergraduate
description: >-
  A mass on a spring with a damper, pushed by the force $u$, with the position $x_1$ and the velocity $x_2$ as the state and the position as the output $y$.
detail: |-
  In matrix form, the system is

  $$\dot{\vect{x}} = \begin{bmatrix} 0 & 1 \\ -1 & -0.4 \end{bmatrix} \vect{x} + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u, \qquad y = \begin{bmatrix} 1 & 0 \end{bmatrix} \vect{x}.$$
figure:
  widget: frequency-plots
  params:
    plot: bode
    system: second-order
    name: G
    state_space: true
    response: true
  caption: |-
    Left: the Bode plot of $G(s) = 1/(s^2 + 0.4 s + 1)$ (blue), and the frequency $\omega$ with the magnitude and the phase of $G(i \omega)$ (orange).
    Right: the output $y(t)$ of the system from rest (blue) for the input $u(t) = \sin(\omega t)$ (gray), and the levels $\pm \abs{G(i \omega)}$ (orange, dashed).
    Set $\omega$.
  alt: "The Bode plot of 1/(s^2 + 0.4 s + 1), with a resonant peak near the frequency 1, beside the simulated output of the system for a sinusoidal input of the chosen frequency, which settles into a sinusoid whose amplitude is the magnitude read from the Bode plot. The frequency can be changed."
values:
  input_control_system: 'The force $u$ on the mass'
  state_control_system: '$\vect{x} = (x_1, x_2)$, the position and the velocity of the mass'
  output_control_system: '$y = x_1$, the position of the mass'
  steady_state: |-
    For the input $u(t) = \sin(\omega t)$, the steady-state output $y(t) = \abs{G(i \omega)} \sin\big(\omega t + \angle G(i \omega)\big)$; for example, $y(t) = 2.5 \sin(t - 90^{\circ}) = -2.5 \cos(t)$ for $\omega = 1$
  transfer_function: '$G(s) = C (s I - A)\invs B = 1/(s^2 + 0.4 s + 1)$'
  frequency_response: '$G(i \omega) = 1/(1 - \omega^2 + 0.4 i \omega)$'
  bode_plot: |-
    The magnitude $-10 \log_{10}\big((1 - \omega^2)^2 + 0.16 \omega^2\big)$ decibels, which is about $0$ dB for $\omega$ much smaller than $1$, has a resonant peak of about $8.1$ dB at $\omega \approx 0.96$, and falls $40$ dB per decade for $\omega$ much larger than $1$; the phase falls from $0^{\circ}$ to $-180^{\circ}$, through $-90^{\circ}$ at $\omega = 1$
  impulse_response: '$h(t) = e^{-0.2 t} \sin(\sqrt{0.96} \, t)/\sqrt{0.96}$ for $t \geq 0$'
why:
  state_control_system: >-
    The state of the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$ is $(x_1, x_2)$, because the position and the velocity of the mass at a time, together with the force $u$ after that time, determine the motion of the mass after that time.
  steady_state: >-
    For the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$, every solution for the input $\sin(\omega t)$ approaches the same sinusoid, because both eigenvalues of the matrix $A$, $-0.2 \pm 0.98 i$, have negative real parts, so the effect of the initial state dies out.
  transfer_function: >-
    The transfer function of the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$ is $1/(s^2 + 0.4 s + 1)$, because the output satisfies $\ddot{y} + 0.4 \dot{y} + y = u$, whose Laplace transform from rest is $(s^2 + 0.4 s + 1) Y(s) = U(s)$.
  frequency_response: >-
    The frequency response of the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$ is its transfer function at $s = i \omega$, where $s^2 = -\omega^2$.
  bode_plot: >-
    The Bode plot of the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$ has a resonant peak, because the damping ratio $\zeta = 0.2$ is small: the peak magnitude is $1/(2 \zeta \sqrt{1 - \zeta^2}) \approx 2.55$, at $\omega = \sqrt{1 - 2 \zeta^2} \approx 0.96$.
  impulse_response: >-
    The impulse response of $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$ is the inverse Laplace transform of $1/(s^2 + 0.4 s + 1) = 1/((s + 0.2)^2 + 0.96)$, a sinusoid that decays like $e^{-0.2 t}$.
---
