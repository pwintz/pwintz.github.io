---
title: 'The sequence $a_n = 1/n$: $1, 1/2, 1/3, \dots$'
level: elementary
figure:
  widget: function-plot
  params:
    var: n
    y_var: a_n
    x: [0, 32]
    y: [-0.1, 1.15]
    curves:
      - { f: "1/n", from: 1, to: 30, discrete: true }
    select: { n: 3, tex: '\frac{1}{@}' }
  caption: |-
    The terms $a_n = 1/n$, for $n$ from $1$ to $30$.
  alt: "The terms of the sequence 1/n, which start at 1 and decrease toward 0."
is: [
  bounded,
  convergent_sequence,
  cauchy_sequence
]
values:
  limit_of_sequence: '$\lim_{n \to \infty} a_n = 0$'
  limsup: '$\limsup_{n \to \infty} a_n = 0$'
  liminf: '$\liminf_{n \to \infty} a_n = 0$'
why:
  bounded: >-
    The sequence $1, 1/2, 1/3, \dots$ is bounded, because every term is between $0$ and $1$.
  convergent_sequence: >-
    The sequence $a_n = 1/n$ is convergent, because the sequence converges to $0$.
  cauchy_sequence: >-
    The sequence $a_n = 1/n$ is Cauchy, because every two terms after the $N$th term are between $0$ and $1/N$, so the terms differ by less than $1/N$.
  limit_of_sequence: >-
    The limit of the sequence $a_n = 1/n$ is $0$, because $1/n < \varepsilon$ for every $n > 1/\varepsilon$.
  limsup: >-
    The limit superior of the sequence $a_n = 1/n$ is $0$, because the sequence converges to $0$, and the limit superior of a convergent sequence equals its limit.
  liminf: >-
    The limit inferior of the sequence $a_n = 1/n$ is $0$, because the sequence converges to $0$, and the limit inferior of a convergent sequence equals its limit.
lean_file: Examples/SequenceOneOverN
lean:
  bounded:
    - name: terms_of_one_over_n_are_bounded
      text: |-
        `{x : ℝ | ∃ n : ℕ, n ≥ 1 ∧ x = 1 / n}` is the set of the terms $1, 1/2, 1/3, \dots$ of the sequence, and `IsBoundedSetOfNumbers` is the elementary definition in the [Lean formalization of bounded](/dictionary/definitions/bounded#lean).
        The theorem says that the set of the terms is bounded, which is what it means for the sequence to be bounded.
        Its proof uses $M = 2$: every term satisfies $\abs{1/n} \leq 1 < 2$.
---
