---
title: '$G(s) = \frac{s + 1}{(s + 1)(s + 2)}$'
level: high-school
values:
  pole: '$s = -2$'
  transmission_zero: 'None'

why:
  transmission_zero: >-
    $G(s) = \frac{s + 1}{(s + 1)(s + 2)}$ has no transmission zeros, because the factor $s + 1$ cancels.
  pole: |-
    The pole of $G(s)$ is $-2$, because 
    
    $$G(s) = \frac{1}{s + 2}$$
    
    after canceling $s + 1$.
---
Eigenvalues are defined for matrices, not for transfer functions, so $G(s)$ has no eigenvalues of its own.
The eigenvalues belong to the matrix $A$ of a state-space realization $\dot{x} = A x + B u$, $y = C x$ whose transfer function is $G(s)$.
A minimal realization, such as $\dot{x} = -2 x + u$, $y = x$, has the eigenvalue $-2$.
A realization built from the uncanceled form has the eigenvalues $-1$ and $-2$: the mode at $-1$ is hidden from the input or from the output, so it does not appear as a pole.
