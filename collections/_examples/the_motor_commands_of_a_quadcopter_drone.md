---
title: 'The motor commands of a quadcopter drone'
level: high-school
figure:
  widget: quadcopter
  params: { scenario: motors }
  caption: |-
    A quadcopter drone, with the thrust of its rotors (green) and its weight (orange).
    Change the motor command with the slider.
  alt: "A side view of a quadcopter drone with the thrust of its rotors pushing up and its weight pulling down. The motor command can be changed."
is: [
  exogenous_input,
  control_input
]
is_not: [
  disturbance,
  measurement_noise,
  perturbation,
  controller
]
why:
  exogenous_input: >-
    The motor commands of a quadcopter drone are an exogenous input to the drone, because they come from outside the drones motion, from its flight controller.
  measurement_noise: >-
    The motor commands of a quadcopter drone are not measurement noise, because they are chosen, not imposed.
  disturbance: >-
    The motor commands of a quadcopter drone are not a disturbance, because they are chosen, not imposed.
  control_input: >-
    The motor commands of a quadcopter drone are a control input, because the flight controller chooses them.
  perturbation: >-
    The motor commands of a quadcopter drone are not a perturbation, because the flight controller chooses them as part of the system's normal operation, instead of being a small change to the system, its parameters, or its starting state.
  controller: >-
    The motor commands of a quadcopter drone are not a controller, because they are the values that a controller chooses, not the rule that chooses them.
---
