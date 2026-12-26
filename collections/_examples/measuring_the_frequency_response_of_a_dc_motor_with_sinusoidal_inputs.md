---
published: false
title: 'Measuring the frequency response of a DC motor with sinusoidal inputs'
level: undergraduate
description: >-
  Applying sinusoidal [voltages](/dictionary/definitions/voltage) at many frequencies to a DC motor, and recording at each frequency the ratio of the amplitudes of the motor's speed and the voltage and the phase shift between them, to draw the motor's Bode plot.
is: [system_identification]
is_not: [parameter_estimation]
why:
  system_identification: >-
    Measuring the frequency response of a DC motor with sinusoidal inputs is system identification: the measured gains and phase shifts form a model of the motor, in the form of a Bode plot, built from input and output data.
  parameter_estimation: >-
    Measuring the frequency response of a DC motor with sinusoidal inputs is not parameter estimation, because it assumes no model with finitely many unknown parameters: the result is a gain and a phase shift for each tested frequency, not the constants of a formula.
    Identification methods that fit no such model are called _nonparametric_.
---
