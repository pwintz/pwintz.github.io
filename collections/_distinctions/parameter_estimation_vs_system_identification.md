---
published: false
title: Parameter Estimation vs. System Identification
kind: siblings
areas: [control, statistics]
summary: >
  Parameter estimation and system identification compute models from measured data, and system identification often uses parameter estimation as one of its steps.
  [Parameter estimation](/dictionary/definitions/parameter-estimation) computes values for the unknown constants of a given model, which need not describe a dynamical system, such as the mean of a [normal distribution](/dictionary/definitions/normal-distribution).
  [System identification](/dictionary/definitions/system-identification) builds a model of a dynamical system from measurements of its input and output: it chooses the kind of model, fits a model of that kind to the data, usually by parameter estimation, and checks the model on new data.
terms:
  - parameter_estimation
  - system_identification
examples:
  - example: estimating_the_mean_of_a_normal_distribution_from_samples
  - example: identifying_a_first_order_model_of_a_dc_motor_from_its_step_response
    why: >-
      Identifying a first-order model of a DC motor from its step response is system identification, and its fitting step is parameter estimation: once the model structure $G(s) = K/(\tau s + 1)$ is chosen, the gain $K$ and the time constant $\tau$ are estimated from the data.
      Choosing the first-order structure and checking the fitted model against a second experiment are steps of system identification that are not parameter estimation.
  - example: measuring_the_frequency_response_of_a_dc_motor_with_sinusoidal_inputs
    why: >-
      Measuring the frequency response of a DC motor with sinusoidal inputs is system identification without parameter estimation: the model is the measured gain and phase shift at each frequency, not a formula with a few unknown constants.
see_also:
  - types_of_state_estimators
  - interpolation_vs_regression
---
## Notes

### Parametric and nonparametric identification

[System identification](/dictionary/definitions/system-identification) methods that fit a model with finitely many parameters, such as the coefficients of a [transfer function](/dictionary/definitions/transfer-function), are called _parametric_, and their central step is [parameter estimation](/dictionary/definitions/parameter-estimation).
Methods that estimate a [frequency response](/dictionary/definitions/frequency-response) or an [impulse response](/dictionary/definitions/impulse-response) directly, without such a model, are called _nonparametric_.
Lennart Ljung's _System Identification: Theory for the User_ (2nd ed., 1999) treats the two kinds in separate chapters, "Nonparametric Time- and Frequency-Domain Methods" and "Parameter Estimation Methods."

### Steps that are not estimation

System identification includes steps that parameter estimation leaves out:

1. designing the experiment, such as choosing an input that excites the system at enough frequencies,
2. choosing the model structure, such as the numbers of poles and zeros, and
3. validating the model on data that were not used to fit the model.

Parameter estimation starts after the model structure is chosen, and it assumes that the structure is right.

### Online estimation

[Adaptive controllers](/dictionary/definitions/adaptive-control) estimate the parameters of a model of the system while the system runs, which is called _recursive_ or _online_ identification, as well as parameter estimation.
