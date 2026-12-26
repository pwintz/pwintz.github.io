---
# TODO: This should show a high school version that 
published: false
title: Relative Degree
term: relative degree
applies_to: control systems with an output
levels:
  undergraduate:
    context: linear systems
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system with a rational [transfer function](/dictionary/definitions/transfer-function) $G(s) = b(s)/a(s)$, where the [polynomials](/dictionary/definitions/polynomial) $a$ and $b$ have no common [roots](/dictionary/definitions/root-of-polynomial).
      The _relative degree_ of the system is the [degree](/dictionary/definitions/degree-of-polynomial) of the denominator minus the degree of the numerator:

      $$r = \deg(a) - \deg(b).$$
    figure:
      widget: transfer-properness
      params:
        systems: ["1/(s+1)", "1/(s+1)^2", "1/(s+1)^3", "(s+2)/(s+1)", "s+1"]
        checks: []
        slope: true
      alt: "The magnitude of G(iω) in decibels against the frequency ω, for five transfer functions that can be chosen: 1/(s + 1), 1/(s + 1)^2, and 1/(s + 1)^3, with relative degrees 1, 2, and 3; (s + 2)/(s + 1), with relative degree 0; and s + 1, with relative degree −1. At high frequencies, each magnitude approaches a line whose slope is −20r decibels per decade, where r is the relative degree."
  graduate:
    context: nonlinear control-affine systems
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with the [output](/dictionary/definitions/output-control-system) $y = h(\vect{x})$, and a point $\vect{x}_0$.
      The system has _relative degree_ $r$ at $\vect{x}_0$ if

      1. $L_g L_f^k h(\vect{x}) = 0$ for every $\vect{x}$ in a [neighborhood](/dictionary/definitions/neighborhood) of $\vect{x}_0$ and every $k = 0, 1, \dots, r - 2$, and
      2. $L_g L_f^{r - 1} h(\vect{x}_0) \neq 0$,

      where $L_f h$ is the [Lie derivative](/dictionary/definitions/lie-derivative) of $h$ along $f$.
properties:
  - |-
    The relative degree is the number of times that the output must be differentiated for the input to appear: for $k < r$, $y^{(k)} = L_f^k h(\vect{x})$, and

    $$y^{(r)} = L_f^r h(\vect{x}) + L_g L_f^{r - 1} h(\vect{x}) u.$$
  - |-
    For the linear system $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x}$, the relative degree is the smallest $k$ such that $C A^{k - 1} B \neq 0$.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) is [proper](/dictionary/definitions/proper-transfer-function) if and only if $r \geq 0$.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) is [strictly proper](/dictionary/definitions/strictly-proper-transfer-function) if and only if $r \geq 1$.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) is [biproper](/dictionary/definitions/biproper-transfer-function) if and only if $r = 0$.
  - |-
    At high frequencies, the gain $\abs{G(i \omega)}$ of a [transfer function](/dictionary/definitions/transfer-function) with relative degree $r$ falls by $20 r$ decibels per decade.
  - |-
    The relative degree is at most the number of states $n$.
  - |-
    If $r = n$, then the system is [feedback linearizable](/dictionary/definitions/feedback-linearizable), with $y$ as a linearizing output.
  - |-
    A system can fail to have a relative degree at a point $\vect{x}_0$, if $L_g L_f^{k} h(\vect{x}_0) = 0$ but $L_g L_f^{k} h$ is nonzero at points arbitrarily close to $\vect{x}_0$.
---
### Several outputs

For a system with several outputs $y_1, \dots, y_m$, the _vector relative degree_ $(r_1, \dots, r_m)$ counts the number of times $r_j$ that the output $y_j$ must be differentiated for at least one input to appear, together with a condition that the inputs appear independently.

### Other names

For a [transfer function](/dictionary/definitions/transfer-function), the relative degree is also called the _pole excess_ or the _pole–zero excess_.
