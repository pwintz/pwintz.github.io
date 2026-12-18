---
published: false
title: Limit of a Sequence vs. Limit of a Function
kind: siblings
areas: [analysis]
summary: >
  The limit of a sequence and the limit of a function both describe the number that values approach, and they use the same $\varepsilon$ idea.
  The [limit of a sequence](/dictionary/definitions/limit-of-sequence) $a_1, a_2, \dots$ is the number $L$ that the terms $a_n$ approach as $n \to \infty$: the terms are within $\varepsilon$ of $L$ from some index $N$ on.
  The [limit of a function](/dictionary/definitions/limit-of-function) $f$ at $a$ is the number $L$ that $f(x)$ approaches as $x$ approaches $a$ along all values: $f(x)$ is within $\varepsilon$ of $L$ for every $x \neq a$ within some $\delta$ of $a$.
relation: >-
  $\lim_{x \to a} f(x) = L$ if and only if $\lim_{n \to \infty} f(x_n) = L$ for every sequence $x_n \to a$ with $x_n \neq a$.
terms:
  - limit_of_sequence
  - limit_of_function
examples_note: >-
  Each row is a function $f$ at $0$ and the sequence of its values $a_n = f(1/n)$ at the points $1/n$, which approach $0$.
examples:
  - example: f_x_eq_x_squared_as_x_to_0_and_a_n_eq_f_1_over_n
  - example: f_x_eq_sin_pi_over_x_as_x_to_0_and_a_n_eq_f_1_over_n
  - example: f_x_eq_1_over_x_squared_as_x_to_0_and_a_n_eq_f_1_over_n
see_also:
  - types_of_limits_of_functions
  - pointwise_vs_uniform_convergence
---
## One sequence is not enough

The values of $f$ along one sequence $x_n \to a$ can converge even when $f$ has no limit at $a$, because the sequence can avoid the places where $f$ misbehaves.
See [this example](/dictionary/examples/f-x-eq-sin-pi-over-x-as-x-to-0-and-a-n-eq-f-1-over-n).
To show that $\lim_{x \to a} f(x)$ does not exist, it is enough to find two sequences $x_n \to a$ and $y_n \to a$ along which $f$ has different limits.

## A sequence is a function

A sequence is a function $n \mapsto a_n$ on the [positive integers](/dictionary/definitions/natural-numbers-from-one), and its limit is a limit of this function as $n \to \infty$.
The positive integers do not approach a finite number $a$, so the only limit that makes sense for a sequence is the one as $n \to \infty$.
