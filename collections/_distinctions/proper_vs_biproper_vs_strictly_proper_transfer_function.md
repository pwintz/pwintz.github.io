---
published: false
title: Proper vs. Biproper vs. Strictly Proper Transfer Function
kind: family
areas: [control]
summary: >
  A rational [transfer function](/dictionary/definitions/transfer-function) $G(s) = b(s)/a(s)$ is classified by comparing the [degrees](/dictionary/definitions/degree-of-polynomial) of its numerator $b$ and its denominator $a$, which says how $G$ behaves at high frequencies.
  A [proper](/dictionary/definitions/proper-transfer-function) transfer function has $\deg(b) \leq \deg(a)$, so its gain $\abs{G(i \omega)}$ stays [bounded](/dictionary/definitions/bounded) as $\omega \to \infty$.
  A proper transfer function is either [strictly proper](/dictionary/definitions/strictly-proper-transfer-function), with $\deg(b) < \deg(a)$ and a gain that falls to $0$, or [biproper](/dictionary/definitions/biproper-transfer-function), with $\deg(b) = \deg(a)$ and a gain that levels off at a nonzero value.
relation: proper = strictly proper ∪ biproper
figure:
  widget: transfer-properness
  params:
    systems: ["1/(s+1)", "1/(s+1)^2", "(s+2)/(s+1)", "s+1"]
    checks: [proper, strictly-proper, biproper]
  alt: "The magnitude of G(iω) in decibels against the frequency ω on a log scale, for four transfer functions that can be chosen. The strictly proper 1/(s + 1) and 1/(s + 1)² fall toward 0, at 20 and 40 decibels per decade; the biproper (s + 2)/(s + 1) levels off at 1; and the improper s + 1 grows without bound. A box gives the degrees and the limit of G(s) as s goes to infinity, and a list says which of the three properties G has."
terms:
  - proper_transfer_function
  - strictly_proper_transfer_function
  - biproper_transfer_function
examples:
  - example: the_filter_h_s_eq_1_over_s_plus_1
  - example: g_s_eq_1_over_s_plus_1_squared
  - example: integrator_xdot_eq_u_y_eq_x
  - example: a_lead_compensator_c_s_eq_s_plus_1_over_s_plus_10
  - example: the_constant_gain_g_s_eq_2
  - example: the_differentiator_g_s_eq_s
see_also:
  - proper_transfer_function_vs_positive_real_transfer_function
---
### Relative degree

The [relative degree](/dictionary/definitions/relative-degree) $r = \deg(a) - \deg(b)$ sums up the three terms: $G$ is proper if $r \geq 0$, strictly proper if $r \geq 1$, and biproper if $r = 0$.
At high frequencies, the gain of $G$ falls by $20 r$ decibels per decade, which is the slope of the [Bode plot](/dictionary/definitions/bode-plot)'s magnitude at the right.

### In a state-space realization

A [proper transfer function](/dictionary/definitions/proper-transfer-function) has a [state-space realization](/dictionary/definitions/state-space-realization) $G(s) = C (s I - A)\invs B + D$, where $D = \lim_{s \to \infty} G(s)$.
The [transfer function](/dictionary/definitions/transfer-function) is strictly proper if $D = 0$, so that the input does not feed directly to the output, and biproper if $D \neq 0$.
