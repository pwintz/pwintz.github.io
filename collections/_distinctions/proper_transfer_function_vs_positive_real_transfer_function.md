---
published: false
title: Proper Transfer Function vs. Positive Real Transfer Function
kind: hierarchy
areas: [control]
summary: >
  "Proper" and "positive real" both start with "p" and both describe rational [transfer functions](/dictionary/definitions/transfer-function), but they test different things.
  A [proper](/dictionary/definitions/proper-transfer-function) transfer function $G(s) = b(s)/a(s)$ has a numerator whose degree is at most the degree of its denominator, which is a test of the [degrees](/dictionary/definitions/degree-of-polynomial) alone.
  A [positive real](/dictionary/definitions/positive-real) transfer function is a proper transfer function with no poles in the open right half-plane whose [Nyquist plot](/dictionary/definitions/nyquist-plot) stays in the closed right half-plane, $\operatorname{Re}\bigl(G(i \omega)\bigr) \geq 0$, which is the frequency-domain form of [passivity](/dictionary/definitions/passive).
relation: positive real ⊂ proper
figure:
  widget: transfer-properness
  params:
    plot: nyquist
    systems: ["1/(s+1)", "(s+2)/(s+1)", "1/s", "1/(s+1)^2", "(s-1)/(s+1)", "1/(s-1)"]
    checks: [proper, positive-real]
  alt: "The Nyquist plot G(iω) of a transfer function chosen from six, with the closed right half-plane shaded and the parts of the curve in the left half-plane highlighted. All six are proper. The curves of 1/(s + 1), (s + 2)/(s + 1), and 1/s stay in the right half-plane, so these are positive real; the curves of 1/(s + 1)² and (s − 1)/(s + 1) enter the left half-plane, and 1/(s − 1) has a pole in the right half-plane, so these are not positive real."
terms:
  - proper_transfer_function
  - positive_real
examples:
  - example: the_filter_h_s_eq_1_over_s_plus_1
  - example: integrator_xdot_eq_u_y_eq_x
  - example: g_s_eq_1_over_s_plus_1_squared
  - example: the_all_pass_filter_g_s_eq_s_minus_1_over_s_plus_1
  - example: l_s_eq_2_over_s_minus_1
  - example: the_differentiator_g_s_eq_s
    why: >-
      The differentiator $G(s) = s$ is not proper, because its numerator has degree $1$ and its denominator has degree $0$.
      By the definition on this page, which requires a positive real transfer function to be proper, it is not positive real, but in the theory of electrical networks, where $s$ is the impedance of an inductor, it is positive real.
see_also:
  - proper_vs_biproper_vs_strictly_proper_transfer_function
  - positive_real_vs_strictly_positive_real
---
### Two different questions

Properness asks only about the [degrees](/dictionary/definitions/degree-of-polynomial) of the numerator and the denominator, so it says how $G$ behaves at high frequencies.
[Positive realness](/dictionary/definitions/positive-real) asks about the poles of $G$ and the sign of $\operatorname{Re}\bigl(G(i \omega)\bigr)$ at every [frequency](/dictionary/definitions/frequency-oscillation).
A [proper transfer function](/dictionary/definitions/proper-transfer-function) with a pole in the right half-plane, or with $\operatorname{Re}\bigl(G(i \omega)\bigr) < 0$ at some frequency $\omega$, is not positive real.

### Relative degree

A positive real [transfer function](/dictionary/definitions/transfer-function) has [relative degree](/dictionary/definitions/relative-degree) $0$ or $1$, so it is biproper or strictly proper with relative degree $1$.
At high frequencies, $G(i \omega)$ is close to $K / (i \omega)^r$, where $K$ is the ratio of the leading coefficients of $b$ and $a$ and $r$ is the relative degree.
For $G(s) = 1/(s + 1)^2$, with $K = 1$ and $r = 2$, this is $-1/\omega^2$, so the [Nyquist plot](/dictionary/definitions/nyquist-plot) enters the left half-plane, and $G$ is proper but not positive real.

### Conflicting definitions

In control books, such as [Khalil's _Nonlinear Systems_](https://books.google.com/books?id=t_d1QgAACAAJ), a positive real transfer function is proper by definition.
In the theory of electrical networks, positive real functions need not be proper: the [impedance](/dictionary/definitions/impedance) $s$ of an inductor is positive real, and so a positive real function there can have relative degree $-1$, $0$, or $1$.
