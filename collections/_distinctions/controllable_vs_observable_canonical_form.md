---
published: false
title: Controllable Canonical Form vs. Observable Canonical Form
kind: siblings
areas: [control, linear-algebra]
summary: >
  The controllable canonical form and the observable canonical form are standard [state-space realizations](/dictionary/definitions/state-space-realization) of a [transfer function](/dictionary/definitions/transfer-function), whose matrices are filled in with the transfer function's coefficients.
  The [controllable canonical form](/dictionary/definitions/controllable-canonical-form) puts the denominator coefficients in the first row of $A$ and the numerator coefficients in $C$, and the controllable canonical form is [controllable](/dictionary/definitions/controllable) for every transfer function.
  The [observable canonical form](/dictionary/definitions/observable-canonical-form) puts the denominator coefficients in the first column of $A$ and the numerator coefficients in $B$, and the observable canonical form is [observable](/dictionary/definitions/observable) for every transfer function.
terms:
  - controllable_canonical_form
  - observable_canonical_form
examples_note: >-
  Each cell is the realization $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x}$ of the transfer function in that row.
examples:
  - example: g_s_eq_s_plus_3_over_s_sq_plus_3s_plus_2
    why: >-
      The two canonical forms of $G(s) = (s + 3)/(s^2 + 3 s + 2)$ are duals: the observable form's $A$, $B$, and $C$ are the transposes of the controllable form's $A$, $C$, and $B$.
      The numerator root $-3$ is not a root of the denominator, so each form is both controllable and observable, and each form is a minimal realization.
  - example: g_s_eq_s_plus_1_over_s_sq_plus_3s_plus_2
    why: >-
      The transfer function $G(s) = (s + 1)/(s^2 + 3 s + 2)$ has the factor $s + 1$ in both its numerator and its denominator, so its controllable canonical form is not observable, and its observable canonical form is not controllable.
      Neither form, with two states, is minimal, because canceling $s + 1$ leaves $1/(s + 2)$, with one state.
see_also:
  - controllable_vs_reachable_vs_stabilizable
  - observable_vs_detectable_vs_reconstructible
  - poles_vs_eigenvalues_vs_zeros
---
## Notes

### Duality

The [observable canonical form](/dictionary/definitions/observable-canonical-form) of a [transfer function](/dictionary/definitions/transfer-function) $G$ is the dual of the [controllable canonical form](/dictionary/definitions/controllable-canonical-form): if the controllable canonical form is $(A, B, C)$, then the observable canonical form is $(A\trans, C\trans, B\trans)$.
The two [realizations](/dictionary/definitions/state-space-realization) have the same transfer function, because $C (s I - A)\invs B$ is a number, so $C (s I - A)\invs B$ equals its transpose $B\trans (s I - A\trans)\invs C\trans$.
A realization is [controllable](/dictionary/definitions/controllable) if and only if its dual is [observable](/dictionary/definitions/observable).

### Which property each form has

The controllable canonical form is controllable for every choice of the coefficients, and it is observable if and only if the numerator and the denominator of $G$ have no common root.
The observable canonical form is observable for every choice of the coefficients, and it is controllable if and only if the numerator and the denominator have no common root.
So if the numerator and the denominator have no common root, then both forms are [minimal realizations](/dictionary/definitions/minimal-realization).

### Uses

In the controllable canonical form, the [state feedback](/dictionary/definitions/state-feedback) $u = -K \vect{x}$ changes only the first row of $A$, so the [closed-loop](/dictionary/definitions/closed-loop) [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) has the coefficients $a_i + k_i$, which turns [pole placement](/dictionary/definitions/pole-placement) into matching coefficients.
In the observable canonical form, an [observer](/dictionary/definitions/observer) gain $L$ changes only the first column of $A$, which does the same for observer design.

### Conventions

Some books put the denominator coefficients in the last row of $A$ instead of the first, with ones above the diagonal and $B = (0, \dots, 0, 1)$, which reverses the order of the states.
The controllable canonical form is also called the _control canonical form_ or the _controller canonical form_, and the observable canonical form is also called the _observer canonical form_.
