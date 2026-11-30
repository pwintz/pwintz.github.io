---
published: false
title: Definite Integral vs. Indefinite Integral
kind: siblings
areas: [analysis]
summary: >
  The [definite integral](/dictionary/definitions/definite-integral) and the [indefinite integral](/dictionary/definitions/indefinite-integral) of a function $f$ are both written with the integral sign, and the fundamental theorem of calculus connects them.
  The definite integral $\int_a^b f(x) \dx$ has limits $a$ and $b$, and it is a number: the signed area between the graph of $f$ and the $x$-axis from $a$ to $b$.
  The indefinite integral $\int f(x) \dx$ has no limits, and it is a family of functions: the [antiderivatives](/dictionary/definitions/antiderivative) $F(x) + C$ of $f$.
terms:
  - definite_integral
  - indefinite_integral
examples_note: >-
  Each cell is the integral of the function in that row, in the sense of that column.
examples:
  - example: f_x_eq_2x_on_0_3
  - example: f_x_eq_cos_x_on_0_pi
    why: >-
      The definite integral of $\cos x$ from $0$ to $\pi$ is $0$, but the indefinite integral of $\cos x$ is not $0$: it is the family $\sin x + C$, whose members change by $\sin \pi - \sin 0 = 0$ from $0$ to $\pi$.
  - example: f_x_eq_1_over_x_on_1_e
see_also:
  - types_of_integrals
---
## Notes

- An [antiderivative](/dictionary/definitions/antiderivative) of $f$ is one function $F$ such that $F^{\prime} = f$, and the [indefinite integral](/dictionary/definitions/indefinite-integral) of $f$ is the family of all of them, $F(x) + C$.
  Many books use "indefinite integral" and "antiderivative" for the same thing.
- The variable of a definite integral is a dummy variable: $\int_0^3 2x \dx$ and $\int_0^3 2t \dt$ are the same number.
  The variable of an indefinite integral is not a dummy variable, because the result is a function of that variable.
