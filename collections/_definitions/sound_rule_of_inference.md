---
published: false
title: Sound Rule of Inference
term: sound (rule of inference)
applies_to: rules of inference
levels:
  undergraduate:
    context: logic
    text: |-
      A [rule of inference](/dictionary/definitions/rule-of-inference) is _sound_ if every [instance](/dictionary/definitions/instance-logic) of the rule is a [valid argument](/dictionary/definitions/valid-argument).
      That is, for every instance of the rule with [premises](/dictionary/definitions/premise) $\theta_1, \dots, \theta_n$ and [conclusion](/dictionary/definitions/conclusion) $\chi$,

      $$\theta_1, \; \dots, \; \theta_n \models \chi.$$
properties:
  - |-
    If every [rule of inference](/dictionary/definitions/rule-of-inference) used in a [deduction](/dictionary/definitions/deduction) is sound, then the deduced formula is true in every [interpretation](/dictionary/definitions/interpretation-logic) that makes the [premises](/dictionary/definitions/premise) true.
---
A [sound argument](/dictionary/definitions/sound-argument) is a different concept: a sound argument must have true [premises](/dictionary/definitions/premise), whereas the soundness of a rule does not depend on whether particular premises are true.
