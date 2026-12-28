---
title: Rule of Inference
term: rule of inference
applies_to: formal proofs
synonyms: [inference rule]
levels:
  high-school:
    text: |-
      A _rule of inference_ is a basic rule of logic that says which [statement](/dictionary/definitions/formula-logic) may be concluded from statements of certain forms.
      To _infer_ a statement is to conclude the statement by a rule of inference.
      
      For example, the rule called [_modus ponens_](/dictionary/examples/modus-ponens) says that from "if $P$, then $Q$" and "$P$," one may conclude "$Q$."
  graduate:
    context: logic
    text: |-
      A _rule of inference_ is a pattern

      $$\frac{\varphi_1 \quad \varphi_2 \quad \cdots \quad \varphi_n}{\psi}$$

      made of [formula schemes](/dictionary/definitions/formula-scheme) $\varphi_1, \dots, \varphi_n$, called the [premises](/dictionary/definitions/premise) of the rule, and a formula scheme $\psi$, called the [conclusion](/dictionary/definitions/conclusion) of the rule.
      The rule allows a [deduction](/dictionary/definitions/deduction) to _infer_ each [instance](/dictionary/definitions/instance-logic) of $\psi$ from the corresponding instances of $\varphi_1, \dots, \varphi_n$.
      That is, if the instances of $\varphi_1, \dots, \varphi_n$ are already steps of the deduction, then the instance of $\psi$ may be written as the next step.
properties:
  - |-
    A rule of inference is called [sound](/dictionary/definitions/sound-rule-of-inference) if every [instance](/dictionary/definitions/instance-logic) of the rule is a [valid argument](/dictionary/definitions/valid-argument).
  - |-
    Each [formula](/dictionary/definitions/formula-logic) inferred from true formulas by a [sound](/dictionary/definitions/sound-rule-of-inference) rule of inference is true.
  - |-
    A rule of inference depends only on the syntax of the [formulas](/dictionary/definitions/formula-logic), not on their meaning.
---
A rule of inference is applied to [formulas](/dictionary/definitions/formula-logic), whereas an [axiom](/dictionary/definitions/axiom) is a formula: an axiom can be used in a [deduction](/dictionary/definitions/deduction) without being inferred from anything.

"Infer" is sometimes confused with "imply."
A person infers a [conclusion](/dictionary/definitions/conclusion) from [premises](/dictionary/definitions/premise), whereas the premises imply the conclusion.

In statistics, "inference" means drawing conclusions about a population from a sample, which is a different meaning.
