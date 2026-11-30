---
title: Domain of Discourse
term: domain of discourse
applies_to: first-order logic
synonyms: [universe of discourse, universe, domain of an interpretation]
levels:
  high-school:
    text: |-
      Consider a statement with variables, such as $\exists x \, (x^2 = 2)$ ("some $x$ satisfies $x^2 = 2$").
      The _domain of discourse_ of the statement is the set of [objects](/dictionary/definitions/object-logic) that the variables can stand for, such as the [real numbers](/dictionary/definitions/real-number).
  undergraduate:
    context: first-order logic
    text: |-
      Consider an [interpretation](/dictionary/definitions/interpretation-logic) of a [first-order language](/dictionary/definitions/first-order-language).
      The _domain of discourse_ of the interpretation is the nonempty set $D$ whose elements the variables and the [quantifiers](/dictionary/definitions/quantifier) $\forall x$ and $\exists x$ range over.
properties:
  - |-
    The same statement can have different truth values for different domains of discourse: $\exists x \, (x^2 = 2)$ is true if the domain of discourse is the set of [real numbers](/dictionary/definitions/real-number) and false if the domain of discourse is the set of [rational numbers](/dictionary/definitions/rational-number).
  - |-
    The domain of discourse is required to be nonempty, so $\exists x \, (x = x)$ is true in every interpretation.
  - |-
    Mathematical writing often states the domain of discourse inside the [quantifier](/dictionary/definitions/quantifier), as in $\forall x \in \reals \, (x^2 \geq 0)$, which abbreviates $\forall x \, (x \in \reals \implies x^2 \geq 0)$.
---
The "domain" of a [function](/dictionary/definitions/function) is the set of its inputs, which is a different meaning.
