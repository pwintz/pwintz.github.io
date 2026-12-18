---
published: false
title: 'A thermostat that switches a heater fully on or off'
level: elementary
description: >-
  The thermostat turns the heater fully on when the room is below $19$ °C and off when the room is above $21$ °C.
is: [
  on_off_control,
  controller
]
is_not: [
  proportional_control,
  sliding_mode_control,
  pid_control,
  machine_learning,
  reinforcement_learning,
  q_learning,
  control_input
]
why:
  on_off_control: >-
    A thermostat that turns a heater fully on below $19$ °C and off above $21$ °C is on–off control, because the heater has only two settings, and the thermostat picks the setting from whether the room is too cold or too warm.
    Between $19$ °C and $21$ °C, the heater keeps its last setting, so the temperature of the room rises and falls between about $19$ °C and $21$ °C instead of settling at one temperature.
  proportional_control: >-
    A thermostat that switches a heater fully on or fully off is not proportional control, because the heat output does not grow with the error: a room at $18.9$ °C and a room at $10$ °C get the same full heat.
  sliding_mode_control: >-
    A thermostat that switches a heater on below $19$ °C and off above $21$ °C is not sliding mode control, because the temperature does not reach a switching surface and then stay on it.
    The temperature keeps rising and falling between $19$ °C and $21$ °C.
  pid_control: >-
    A thermostat that turns a heater fully on below $19$ °C and off above $21$ °C is not PID control, because the heater power jumps between two settings instead of being a sum of multiples of the error, its integral, and its derivative.
  machine_learning: >-
    A thermostat that switches a heater fully on or off is not machine learning, because it follows a fixed rule that a person chose, and it does not change the rule by using data.
  reinforcement_learning: >-
    A thermostat that switches a heater fully on or off is not reinforcement learning, because it receives no rewards and never changes how it acts.
  q_learning: >-
    A thermostat that switches a heater fully on or off does not use Q-learning, because it keeps no estimates of the values of its actions.
  control_input: >-
    A thermostat that switches a heater fully on or off is not a control input, because it is the device that chooses the input, the power of the heater.
  controller: >-
    A thermostat that switches a heater fully on or off is a controller, because it chooses the power of the heater from the measured room temperature.
---
