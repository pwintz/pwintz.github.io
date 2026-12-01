---
title: Complex Number vs. Quaternion
kind: siblings
areas: [numbers, algebra]
summary: >
  [Complex numbers](/dictionary/definitions/complex-number) and [quaternions](/dictionary/definitions/quaternion) both extend the [real numbers](/dictionary/definitions/real-number) by adding [square roots](/dictionary/definitions/root-of-number) of $-1$, and both can be multiplied and divided.
  A complex number $a + b i$ has one imaginary unit $i$, and multiplication of complex numbers is [commutative](/dictionary/definitions/commutative).
  A quaternion $a + b \, \mathbf{i} + c \, \mathbf{j} + d \, \mathbf{k}$ has three [imaginary units](/dictionary/definitions/imaginary-unit), and multiplication of quaternions is not commutative, because $\mathbf{i} \mathbf{j} = \mathbf{k}$ but $\mathbf{j} \mathbf{i} = -\mathbf{k}$.
relation: real numbers ⊂ complex numbers ⊂ quaternions
terms:
  - complex_number
  - quaternion
examples:
  - example: the_complex_number_3_plus_4i
  - example: 1_plus_2i_plus_3j_plus_4k
  - example: multiplying_i_and_j_in_both_orders
see_also:
  - representations_of_orientation_and_rotation
---
## Notes

- Unit [complex numbers](/dictionary/definitions/complex-number) rotate the plane by multiplication: $z \mapsto e^{i \theta} z$.
  [Unit quaternions](/dictionary/definitions/unit-quaternion) rotate space by conjugation: $\vect{v} \mapsto q \vect{v} q^{-1}$, where the vector $\vect{v}$ is written as the quaternion $v_1 \mathbf{i} + v_2 \mathbf{j} + v_3 \mathbf{k}$.
- The [real numbers](/dictionary/definitions/real-number), the complex numbers, and the [quaternions](/dictionary/definitions/quaternion) are the only [associative](/dictionary/definitions/associative) division algebras over the real numbers (Frobenius's theorem).
  Each step loses a property: the complex numbers are not ordered, and the quaternions are not [commutative](/dictionary/definitions/commutative).
