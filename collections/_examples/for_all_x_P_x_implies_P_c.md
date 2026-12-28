---
published: false
title: '$\forall x \, P(x) \implies P(c)$'
level: undergraduate
description: |-
  The formula $\forall x \, P(x) \implies P(c)$ says that if every object has the property $P$, then the object named by the constant symbol $c$ has the property $P$.
  Here, $P$ is a relation symbol with one place.
is: [
  formula_logic,
  sentence_logic,
  logical_axiom
]
is_not: [tautology]
why:
  formula_logic: >-
    $\forall x \, P(x) \implies P(c)$ is a formula of first-order logic, because $\forall x \, P(x)$ and $P(c)$ are formulas and the connective $\implies$ joins them.
  sentence_logic: >-
    $\forall x \, P(x) \implies P(c)$ is a sentence, because its only variable, $x$, is bound by $\forall x$.
  logical_axiom: >-
    $\forall x \, P(x) \implies P(c)$ is a logical axiom of many proof systems for first-order logic, which choose as a logical axiom every formula that says that a statement about all objects is true for a particular object.
    The formula is true in every interpretation, because if $P$ is true for every object in the domain, then $P$ is true for the object that $c$ names.
  tautology: >-
    $\forall x \, P(x) \implies P(c)$ is not a tautology, because propositional logic does not look inside $\forall x \, P(x)$ and $P(c)$.
    It treats them as two unrelated statements $p$ and $q$, and $p \implies q$ is false if $p$ is true and $q$ is false.
---
