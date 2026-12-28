---
title: 'The sequence $1, 2, 3, \dots$'
level: elementary
figure:
  widget: function-plot
  params:
    var: n
    y_var: a_n
    x: [0, 32]
    y: [-1.5, 33]
    curves:
      - { f: "n", from: 1, to: 30, discrete: true }
    select: { n: 3, tex: '@' }
  caption: |-
    The terms $1, 2, 3, \dots, 30$.
  alt: "The terms of the sequence 1, 2, 3, and so on, which increase by 1 at each step."
is: [
  divergent_sequence,
  sequence
]
is_not: [
  bounded,
  cauchy_sequence,
  convergent_sequence
]
why:
  cauchy_sequence: >-
    The sequence $1, 2, 3, \dots$ is not Cauchy, because every two consecutive terms differ by $1$.
  divergent_sequence: >-
    The sequence $1, 2, 3, \dots$ is divergent because it diverges to $\infty$.
  bounded: >-
    The sequence $1, 2, 3, \dots$ is not bounded, because the terms grow past every number $M$.
  convergent_sequence: >-
    The sequence $1, 2, 3, \dots$ does not converge, because its terms grow without bound, so they do not get closer and closer to one number.
lean_file: Examples/Sequence_1_2_3_Etc
lean:
  bounded:
    - name: terms_of_1_2_3_etc_are_not_bounded
      text: |-
        `{x : ℝ | ∃ n : ℕ, n ≥ 1 ∧ x = n}` is the set of the terms $1, 2, 3, \dots$ of the sequence, and `IsBoundedSetOfNumbers` is the elementary definition in the [Lean formalization of bounded](/dictionary/definitions/bounded#lean).
        The theorem says that the set of the terms is not bounded, which is what it means for the sequence not to be bounded.
        Its proof is the verdict above: for every number $M$, some term is greater than $M$.
---
