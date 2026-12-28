---
published: false
title: Instance (Logic)
term: instance (logic)
applies_to: formula schemes and rules of inference
synonyms: [substitution instance]
levels:
  undergraduate:
    context: logic
    text: |-
      Consider a [formula scheme](/dictionary/definitions/formula-scheme) $\varphi$ with [metavariables](/dictionary/definitions/metavariable) $\alpha_1, \dots, \alpha_k$.
      An _instance_ of $\varphi$ is a [formula](/dictionary/definitions/formula-logic) made by choosing formulas $\theta_1, \dots, \theta_k$ and replacing every occurrence of $\alpha_i$ in $\varphi$ by $\theta_i$, for each $i = 1, \dots, k$.

      Consider a [rule of inference](/dictionary/definitions/rule-of-inference) with [premises](/dictionary/definitions/premise) $\varphi_1, \dots, \varphi_n$ and [conclusion](/dictionary/definitions/conclusion) $\psi$.
      An _instance_ of the rule is made by replacing the metavariables by the same formulas $\theta_1, \dots, \theta_k$ in all of the schemes $\varphi_1, \dots, \varphi_n$ and $\psi$.
      The resulting formulas are called _corresponding instances_ of $\varphi_1, \dots, \varphi_n$ and $\psi$.
properties:
  - |-
    Two different [metavariables](/dictionary/definitions/metavariable) may be replaced by the same [formula](/dictionary/definitions/formula-logic).
---
An instance of a [propositional formula](/dictionary/definitions/propositional-formula) is defined in the same way, with the propositional variables in place of the [metavariables](/dictionary/definitions/metavariable).
