---
# TODO: This could be fleshed out further. 
# TODO: Add a figure for comparison.
title: Types of Comparison Functions
kind: family
areas: [dynamics, control]
summary: >
  Comparison functions are scalar functions with simple monotonicity properties, used to state stability bounds without specific formulas.
  Class-$\mathcal{K}$ functions start at zero and increase, class-$\mathcal{L}$ functions decrease to zero, and class-$\mathcal{KL}$ functions combine both.
relation:
  - relation: class-$\mathcal{K}_\infty$ ⊂ class-$\mathcal{K}$
  - context: 'On $[0, a)$:'
    relation: class-$\mathcal{K}$ ⊂ positive definite
terms:
  - positive_definite_function
  - class_K
  - class_K_infinity
  - class_L
  - class_KL
examples:
  - example: r_to_r_squared_on_0_infinity
  - example: r_to_arctan_r_on_0_infinity
  - example: s_to_e_minus_s
  - example: r_s_to_r_e_minus_s
  - example: x_sq_on_reals
  - example: x_1_x_2_to_x_1_squared_on_R2
see_also:
  - types_of_dynamic_stability
---
