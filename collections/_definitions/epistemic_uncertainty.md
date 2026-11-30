---
published: false
title: Epistemic Uncertainty
term: epistemic uncertainty
applies_to: predictions and measurements
synonyms: [reducible uncertainty, model uncertainty]
levels:
  high-school:
    text: |-
      _Epistemic uncertainty_ is uncertainty that comes from a lack of knowledge, such as an unknown [probability](/dictionary/definitions/probability), an unknown physical constant, or a model that leaves something out.
      Collecting more data, or improving the model, can reduce epistemic uncertainty.
  undergraduate:
    text: |-
      Consider a quantity $Y$ that is modeled as a [random variable](/dictionary/definitions/random-variable) with a distribution $P_\theta$ that depends on a parameter $\theta$, whose value is not known exactly.
      The _epistemic uncertainty_ in $Y$ is the uncertainty that comes from not knowing $\theta$ (or from not knowing the right model), as measured by the spread of the predictions of $Y$ over the plausible values of $\theta$, such as $\operatorname{Var}(\mathbb{E}[Y \mid \theta])$.
properties:
  - |-
    In Bayesian statistics, epistemic uncertainty about $\theta$ is described by a [probability distribution](/dictionary/definitions/probability-distribution) for $\theta$, which shrinks toward the true value as data accumulate.
  - |-
    A machine-learning model that is asked about inputs unlike its training data has large epistemic uncertainty, which an ensemble of models shows as disagreement between the models.
---
"Epistemic" comes from the Greek _epistēmē_, knowledge.
