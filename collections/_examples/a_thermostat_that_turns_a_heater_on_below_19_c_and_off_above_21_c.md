---
published: false
title: 'A thermostat that switches a heater fully on or off'
level: elementary
description: >-
  The thermostat turns the heater fully on when the room is below $19$ °C and off when the room is above $21$ °C.
is: [on_off_control]
is_not: [
  proportional_control,
  sliding_mode_control,
  pid_control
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
---
