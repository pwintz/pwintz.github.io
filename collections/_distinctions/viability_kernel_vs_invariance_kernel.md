---
published: false
title: Viability Kernel vs. Invariance Kernel
kind: siblings
areas: [control, dynamics]
summary: >
  For a control system and a set $K$ of admissible states, the viability kernel and the invariance kernel are [subsets](/dictionary/definitions/subset) of $K$ from which solutions stay in $K$ forever.
  The [viability kernel](/dictionary/definitions/viability-kernel) contains the states from which at least one input and one solution stay in $K$ forever, so a [controller](/dictionary/definitions/controller) that chooses the input can keep the state in $K$.
  The [invariance kernel](/dictionary/definitions/invariance-kernel) contains the states from which every input and every solution stay in $K$ forever, so the state stays in $K$ whatever the input.
terms:
  - viability_kernel
  - invariance_kernel
examples:
  - example: k_eq_minus_2_2_for_xdot_eq_minus_x_plus_u_with_u_leq_1
  - example: k_eq_minus_2_2_for_xdot_eq_x_plus_u_with_u_leq_1
  - example: k_eq_minus_1_0_for_xdot_eq_sqrt_abs_x
see_also:
  - types_of_dynamic_set_invariance
---
## Notes

- If, from every state in $K$, some admissible input gives a solution that is defined for all future time, then the [invariance kernel](/dictionary/definitions/invariance-kernel) of $K$ is a [subset](/dictionary/definitions/subset) of the [viability kernel](/dictionary/definitions/viability-kernel) of $K$.
- The two kernels can differ because the system has inputs (see [this example](/dictionary/examples/k-eq-minus-2-2-for-xdot-eq-x-plus-u-with-u-leq-1)) or because solutions are not unique, even for a system without inputs (see [this example](/dictionary/examples/k-eq-minus-1-0-for-xdot-eq-sqrt-abs-x)).
- The viability kernel of $K$ is the largest [controlled invariant](/dictionary/definitions/controlled-invariant) subset of $K$, and the invariance kernel of $K$ is the largest subset of $K$ that is strongly [forward invariant](/dictionary/definitions/forward-invariant) for every admissible input.
