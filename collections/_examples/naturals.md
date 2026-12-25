---
title: '$\nats$'
detail: The set of natural numbers.
level: high-school
is: [
  infinite_set,
  countably_infinite,
  countable
]
is_not: [
  finite_set,
  bounded,
  compact,
  uncountable
]
why:
  infinite_set: >-
    $\nats$ is infinite, because $n \mapsto 2n$ is a bijection from $\nats$ onto the even numbers, a proper subset.
  countable: >-
    $\nats$ is countable because the list $0, 1, 2, \dots$ reaches every natural number.
  finite_set: >-
    $\nats$ is not finite, because the list does not end.
  bounded: >-
    $\nats$ is not bounded, because for every $N > 0$, we can pick $n \in \nats$ such that $n > N$.
  compact: >-
    $\nats$ is not compact, because it is not bounded.
  countably_infinite: >-
    $\nats$ is countably infinite, because it is infinite and can be listed as $0, 1, 2, \dots$.
  # uncountable: >-
  #   $\nats$ is not bounded, because it has arbitrarily large elements, and it is not uncountable.
lean_file: Examples/Naturals
lean:
  bounded:
    - name: naturals_are_not_bounded
      text: |-
        `{x : ℝ | ∃ n : ℕ, x = n}` is $\nats$ as a set of real numbers, and `IsBoundedSetOfReals` is the high school definition in the [Lean formalization of bounded](/dictionary/definitions/bounded#lean).
        The theorem says that $\nats$ is not bounded.
        Its proof is the verdict above: for every number $M$, some natural number $n$ is greater than $M$.
---
