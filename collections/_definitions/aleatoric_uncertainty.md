---
published: false
title: Aleatoric Uncertainty
term: aleatoric uncertainty
applies_to: predictions and measurements
synonyms: [irreducible uncertainty, statistical uncertainty]
levels:
  high-school:
    text: |-
      _Aleatoric uncertainty_ is uncertainty that comes from randomness in the thing being predicted or measured, which remains even when everything about the randomness is known, such as the exact probabilities.
      Collecting more data cannot reduce aleatoric uncertainty.
  undergraduate:
    text: |-
      Consider a quantity $Y$ that is modeled as a [random variable](/dictionary/definitions/random-variable) with a distribution $P_\theta$ that depends on a parameter $\theta$.
      The _aleatoric uncertainty_ in $Y$ is the uncertainty that remains when $\theta$ is known exactly, as measured by the spread of $P_\theta$, such as the [variance](/dictionary/definitions/variance) $\operatorname{Var}_\theta(Y)$.
properties:
  - |-
    By the law of total [variance](/dictionary/definitions/variance), the variance of $Y$ splits into an aleatoric part and an epistemic part:

    $$\operatorname{Var}(Y) = \mathbb{E}[\operatorname{Var}(Y \mid \theta)] + \operatorname{Var}(\mathbb{E}[Y \mid \theta]),$$

    where the first term is the aleatoric uncertainty, averaged over the unknown $\theta$, and the second term is the [epistemic uncertainty](/dictionary/definitions/epistemic-uncertainty).
---
"Aleatoric" comes from the Latin _alea_, a die.
