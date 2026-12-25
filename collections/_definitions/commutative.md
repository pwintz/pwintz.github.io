---
title: Commutative Operation
term: commutative
applies_to: binary operations
synonyms: [commutativity]
levels:
  elementary:
    text: |-
      A way of combining two numbers is _commutative_ if the order of the numbers doesn't matter, such as $2 + 3 = 3 + 2$.
  undergraduate:
    context: abstract algebra
    text: |-
      Consider a set $S$ with a [binary operation](/dictionary/definitions/binary-operation) $\ast$.
      The operation $\ast$ is _commutative_ if

      $$a \ast b = b \ast a \quad \text{for all } a, b \in S.$$
properties:
  - |-
    Addition and multiplication of [real numbers](/dictionary/definitions/real-number) are commutative.
  - |-
    Subtraction, division, [composition](/dictionary/definitions/function-composition) of functions, and multiplication of matrices are not commutative: for example, $5 - 3 = 2$, but $3 - 5 = -2$.
  - |-
    A [group](/dictionary/definitions/group) whose operation is commutative is called _abelian_.
lean_file: Definitions/Commutative
lean:
  elementary:
    - name: IsCommutativeOperationOnReals
      text: |-
        A way of combining two real numbers is a function `op : ℝ → ℝ → ℝ`, and `op a b` is the number that it gives for $a$ and $b$.
        `IsCommutativeOperationOnReals op` says that `op a b = op b a` for all real numbers $a$ and $b$, which is what "the order of the numbers doesn't matter" means.
        The text does not say which numbers it means, but Lean needs one type of number, so the definition uses the real numbers, which include the whole numbers and the fractions.
  undergraduate:
    - name: std_commutative_iff_forall
      mathlib: [Std.Commutative]
      text: |-
        `Std.Commutative op`, from Lean's standard library, is the undergraduate definition.
        A binary operation $\ast$ on $S$ is a function `op : S → S → S`, and `op a b` is $a \ast b$.
        The theorem says that `Std.Commutative op` holds exactly if $a \ast b = b \ast a$ for all $a, b \in S$, as in the text.
        In Lean, $S$ is a type instead of a set.
    - name: isCommutativeOperationOnReals_iff
      text: |-
        The theorem says that the elementary definition is the undergraduate definition for $S = \reals$.
---
