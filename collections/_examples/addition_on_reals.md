---
title: 'Addition $+$ on $\reals$'
level: elementary
is: [
  binary_operation,
  associative,
  commutative
]
is_not: [relation]
why:
  binary_operation: >-
    Addition on $\reals$ is a binary operation, because addition combines two real numbers into a new one: "$2 + 4$" produces $6$.
  relation: >-
    Addition on $\reals$ is not a relation, because "$2 + 4$" does not have a true or false value.
  associative: >-
    Addition on $\reals$ is associative: for example, $(2 + 3) + 4 = 2 + (3 + 4) = 9$.
  commutative: >-
    Addition on $\reals$ is commutative: for example, $2 + 3 = 3 + 2 = 5$.
lean_file: Examples/AdditionOnReals
lean:
  commutative:
    - name: addition_is_commutative
      text: |-
        Addition on $\reals$ is the function `fun a b : ℝ ↦ a + b`, which sends two real numbers $a$ and $b$ to $a + b$.
        The theorem says that addition is commutative in the sense of `Std.Commutative`, the undergraduate definition.
        By the theorems on the [commutative](/dictionary/definitions/commutative#lean) page, the elementary definition gives the same verdict.
---
