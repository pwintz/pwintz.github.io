---
title: 'The empty set $\emptyset$'
definition: empty_set
level: high-school
is: [
  open_set,
  closed_set,
  finite_set,
  countable,
  empty_set
]
is_not: [
  singleton,
  countably_infinite,
  uncountable
]
why:
  open_set: >-
    The empty set is open in $\reals$, because it has no points, so the condition on its points holds vacuously.
  closed_set: >-
    The empty set is closed in $\reals$, because its complement, $\reals$, is open.
  finite_set: >-
    The empty set is finite, because it has $0$ elements, and $0$ is a finite number.
  singleton: >-
    The empty set is not a singleton, because it has no elements, but a singleton has exactly one element.
  uncountable: >-
    The empty set is not uncountable, because the empty set is finite.
  countable: >-
    The empty set is countable, because the empty set is finite.
  countably_infinite: >-
    The empty set is not countably infinite, because the empty set is finite.
lean_file: Examples/EmptySetIsOpen
lean:
  open_set:
    - name: empty_set_is_open
      text: |-
        `IsOpenInMetricSpace` is the undergraduate definition in the [Lean formalization of open set](/dictionary/definitions/open-set#lean), here for the metric space $\reals$; for $\reals = \reals^1$, it is the same as the high school definition.
        The theorem says that the empty set is open in $\reals$.
        Its proof is the verdict above: the empty set has no points, so the condition on its points holds.
---
