---
published: false
title: System Identification
term: system identification
applies_to: dynamical systems
synonyms: [system ID]
levels:
  undergraduate:
    text: |-
      Consider a dynamical system whose equations are unknown or only partly known, and data recorded from the system's inputs and outputs.
      _System identification_ is the building of a model of the system, such as a [transfer function](/dictionary/definitions/transfer-function) or a [state-space representation](/dictionary/definitions/state-space-representation), from the data.
  graduate:
    text: |-
      Consider a dynamical system with an input $u$ and an output $y$, and measurements of $u$ and $y$ from experiments on the system.
      _System identification_ is the construction of a model of the system from the measurements, in three steps:

      1. choosing a _model structure_, a family of models such as the [transfer functions](/dictionary/definitions/transfer-function) with a given number of poles and zeros, or the linear [state-space models](/dictionary/definitions/state-space-representation) with a given number of states,
      2. choosing the model in the family whose predicted outputs best fit the [measured outputs](/dictionary/definitions/output-control-system), usually by [parameter estimation](/dictionary/definitions/parameter-estimation), and
      3. validating the model on measurements that were not used to choose it.
properties:
  - |-
    The data must be informative enough to tell apart the models in the model structure, so the input must excite the system's dynamics at enough frequencies.
    This condition on the input is called _persistent excitation_.
  - |-
    Data recorded while the system is under [feedback](/dictionary/definitions/feedback) control are harder to use, because the feedback makes the input depend on the noise.
  - |-
    Common methods are prediction-error methods, which minimize the error of the model's one-step-ahead predictions of the output; subspace methods, which estimate a [state-space model](/dictionary/definitions/state-space-representation) directly from matrices of input and output data; and [frequency-response](/dictionary/definitions/frequency-response) methods, which fit a model to measured gains and [phases](/dictionary/definitions/phase-wave).
  - |-
    A model that fits the data used to choose it can still predict new data poorly, when its structure is so flexible that it fits the noise; validation on fresh data detects this _overfitting_.
---
### Black-box and gray-box models

_Black-box_ identification uses a model structure chosen for its flexibility, whose parameters have no physical meaning, such as the coefficients of a [transfer function](/dictionary/definitions/transfer-function).
_Gray-box_ identification uses a model structure derived from physical laws, whose parameters are unknown physical constants, such as a mass or a friction coefficient.
A model derived from physical laws alone, without data, is sometimes called a _white-box_ model.

### Terminology

The standard reference is Lennart Ljung, _System Identification: Theory for the User_ (2nd ed., 1999).
In machine learning, system identification is often called _learning a dynamics model_.
