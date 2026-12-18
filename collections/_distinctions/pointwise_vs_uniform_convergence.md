---
published: false
title: Pointwise vs. Uniform Convergence
kind: hierarchy
areas: [analysis]
summary: >
  Pointwise and uniform convergence are two ways for a sequence of functions $f_n$ to converge to a function $f$.
  In [pointwise convergence](/dictionary/definitions/pointwise-convergence), the numbers $f_n(x)$ converge to $f(x)$ at each point $x$ separately, so the index $N$ after which $f_n(x)$ is within $\varepsilon$ of $f(x)$ can depend on $x$.
  In [uniform convergence](/dictionary/definitions/uniform-convergence), one $N$ works for every $x$ at once: the largest distance $\sup_x \abs{f_n(x) - f(x)}$ goes to $0$.
relation: uniform convergence ⇒ pointwise convergence
terms:
  - pointwise_convergence
  - uniform_convergence
examples:
  - example: x_n_to_0_on_0_1_over_2
  - example: f_n_x_eq_sin_n_x_over_n_on_reals
  - example: x_n_to_0_on_0_1
  - example: f_n_x_eq_x_over_n_on_reals
  - example: f_n_x_eq_x_n_on_0_2
see_also:
  - meanings_of_uniform
  - limit_of_sequence_vs_limit_of_function
---
## What uniform convergence keeps

The uniform limit of [continuous](/dictionary/definitions/continuous) functions is continuous, and on a closed [bounded](/dictionary/definitions/bounded) interval, the integrals of $f_n$ converge to the integral of the limit.
A pointwise limit of continuous functions can be discontinuous: the functions $x^n$ on $[0, 1]$ converge pointwise to the function that is $0$ on $[0, 1)$ and $1$ at $x = 1$.

## Checking uniform convergence

To check [uniform convergence](/dictionary/definitions/uniform-convergence) to $f$, compute the largest distance $\sup_x \abs{f_n(x) - f(x)}$ for each $n$ and check that it goes to $0$.
