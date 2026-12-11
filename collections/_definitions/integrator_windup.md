---
published: false
title: Integrator Windup
term: integrator windup
applies_to: controllers with integral action
synonyms: [integral windup, reset windup]
levels:
  undergraduate:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) with integral action, such as a [PI controller](/dictionary/definitions/proportional-integral-control), whose output is limited by a saturating actuator, which can deliver only inputs between a minimum and a maximum.
      _Integrator windup_ is the growth of the integral term while the actuator is saturated, which keeps the actuator saturated long after the error changes sign and causes a large [overshoot](/dictionary/definitions/overshoot) and a slow recovery.
properties:
  - |-
    While the actuator is saturated, changes of the [controller](/dictionary/definitions/controller)'s output do not reach the plant, so the [feedback](/dictionary/definitions/feedback) loop is effectively open, and the integral of the error grows without being corrected.
  - |-
    [Anti-windup](/dictionary/definitions/anti-windup) schemes prevent windup by stopping or correcting the integration while the actuator is saturated.
---
In process control, integral action is also called _reset_, so integrator windup is also called _reset windup_.

The name compares the integrator to a spring that is wound up while the actuator is saturated and then must unwind before the input can leave saturation.
