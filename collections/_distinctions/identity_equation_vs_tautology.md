---
title: Identity (Equation) vs. Tautology
kind: siblings
areas: [algebra, sets]
summary: >
  In algebra and in logic, some statements with variables are true for every value of their variables.
  An [identity](/dictionary/definitions/identity-equation) is an equation, such as $(x + 1)^2 = x^2 + 2x + 1$, that is true for every number substituted for its variables, because of the laws of arithmetic.
  A [tautology](/dictionary/definitions/tautology) is a [propositional formula](/dictionary/definitions/propositional-formula), such as $p \lor \neg p$, that is true for every choice of truth values for its variables, because of its logical form alone.
terms:
  - identity_equation
  - tautology
examples:
  - example: square_of_a_sum
    why: >-
      $(x + 1)^2 = x^2 + 2x + 1$ is an identity, because $(x + 1)^2 = x^2 + 2x + 1$ is true for every number $x$.
      It is not a tautology, because $(x + 1)^2 = x^2 + 2x + 1$ is an equation about numbers, not a propositional formula, and the equation is true because of the distributive law, not because of its logical form.
  - example: 3x_plus_2_eq_8
  - example: p_lor_neg_p
    why: >-
      $p \lor \neg p$ is a tautology, because $p \lor \neg p$ is true for both truth values of $p$.
      It is not an identity, because $p \lor \neg p$ is a propositional formula, not an equation, and its variable $p$ stands for a statement, not a number.
  - example: p_land_neg_q
see_also:
  - equal_signs
  - proposition_vs_propositional_formula
---
## The analogy

Each kind of equation matches a kind of [propositional formula](/dictionary/definitions/propositional-formula).

| Equation in $x$ | Propositional formula |
|---|---|
| The variable $x$ stands for a number. | The variables $p, q, \dots$ stand for truth values. |
| An identity is true for every value of $x$, such as $x + x = 2x$. | A [tautology](/dictionary/definitions/tautology) is true for every truth assignment, such as $p \lor \neg p$. |
| A _conditional equation_ is true for some values of $x$ and false for others, such as $3x + 2 = 8$. | A _contingent_ formula is true for some [truth assignments](/dictionary/definitions/truth-assignment) and false for others, such as $p \land \neg q$. |
| An equation with no solutions is false for every value of $x$, such as $x + 1 = x$. | A _contradiction_ is false for every truth assignment, such as $p \land \neg p$. |
| An equation has a solution. | A formula is [satisfiable](/dictionary/definitions/satisfiable). |

For an identity and for a tautology, every value of the variables makes the statement true: the solution set of an identity is the whole domain, and every row of the [truth table](/dictionary/definitions/truth-table) of a tautology is true.

## Notes

- A tautology is true because of its form alone, whatever its variables stand for.
  An identity is true because of facts about the numbers and the operations in it, such as the distributive law.
  For example, $x + x = 2x$ is true because of the laws of arithmetic, not because of logic.
- Because an identity depends on its domain, an equation can be an identity on one domain but not on another.
  For example, $\sqrt{x^2} = x$ is an identity for $x \geq 0$, but not for every [real number](/dictionary/definitions/real-number) $x$, because $\sqrt{(-1)^2} = 1$.
  A tautology does not depend on what its variables stand for.
- An equation $E$ in $x$ is an identity on a domain $D$ if and only if the sentence $\forall x \in D,\ E$ is true.
- In [first-order logic](/dictionary/definitions/first-order-logic), a formula that is true in every [interpretation](/dictionary/definitions/interpretation-logic) is called _logically valid_, the first-order analogue of a tautology.
  A few identities, such as $x = x$, are logically valid, but most identities, such as $x + x = 2x$, are not, because an interpretation can give $+$ and $2$ meanings other than the usual ones.
