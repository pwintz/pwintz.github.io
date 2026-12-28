---
published: false
title: Homomorphism vs. Isomorphism vs. Endomorphism vs. Automorphism
kind: family
areas: [algebra]
summary: >
  Consider two algebraic objects of the same kind, such as two groups or two [vector spaces](/dictionary/definitions/vector-space).
  A [homomorphism](/dictionary/definitions/homomorphism) is a map from one object to the other that preserves each operation.
  An [isomorphism](/dictionary/definitions/isomorphism) is a [bijective](/dictionary/definitions/bijective) homomorphism whose [inverse function](/dictionary/definitions/inverse-function) is also a homomorphism.
  An [endomorphism](/dictionary/definitions/endomorphism) is a homomorphism from an object to itself, and an [automorphism](/dictionary/definitions/automorphism) is an isomorphism from an object to itself.
relation:
  - relation: 'isomorphisms ⊂ homomorphisms'
  - relation: 'endomorphisms ⊂ homomorphisms'
  - relation: 'automorphisms = isomorphisms ∩ endomorphisms'
terms:
  - homomorphism
  - isomorphism
  - endomorphism
  - automorphism
examples:
  - example: linear_map_r2_to_r3
  - example: x_y_to_x_0_as_a_linear_map_R2_to_R
  - example: differentiation_p_to_p_prime_as_a_linear_map_from
  - example: x_to_2x_as_a_linear_map_reals_to_reals
  - example: invertible_linear_map
see_also:
  - type_of_function_correspondence
  - types_of_sameness
---
## Notes

- The prefixes say what each word adds to "[homomorphism](/dictionary/definitions/homomorphism)": "iso-" (equal) means the map can be undone by another homomorphism, and "endo-" (within) means the map goes from an object to the same object.
  "Auto-" (self) means both.
- For groups and [vector spaces](/dictionary/definitions/vector-space), every [bijective](/dictionary/definitions/bijective) homomorphism is an [isomorphism](/dictionary/definitions/isomorphism).
  For [topological spaces](/dictionary/definitions/topological-space), this fails: $t \mapsto (\cos t, \sin t)$ is a [continuous](/dictionary/definitions/continuous) bijection from $[0, 2\pi)$ onto the unit [circle](/dictionary/definitions/circle), but its inverse is not continuous, so it is not a [homeomorphism](/dictionary/definitions/homeomorphism).
