---
published: false
title: Gain Scheduling
term: gain scheduling
applies_to: control design
levels:
  undergraduate:
    text: |-
      Consider a nonlinear control system whose behavior changes with its [operating point](/dictionary/definitions/operating-point).
      _Gain scheduling_ is a control design that linearizes the system at several operating points, designs a [linear controller](/dictionary/definitions/linear-controller) for each linearization, and switches or interpolates between the [controllers](/dictionary/definitions/controller) according to a measured _scheduling variable_ that indicates the current operating point.
properties:
  - |-
    The schedule of gains is computed before the system runs, so a gain-scheduled [controller](/dictionary/definitions/controller) does not learn, unlike an [adaptive controller](/dictionary/definitions/adaptive-control).
  - |-
    Each [controller](/dictionary/definitions/controller) is designed for the [operating point](/dictionary/definitions/operating-point) frozen in place, so the [closed loop](/dictionary/definitions/closed-loop) is stable at each fixed operating point, but it can be unstable when the scheduling [variable](/dictionary/definitions/variable) changes quickly.
  - |-
    _Linear parameter-varying_ (LPV) control designs a [controller](/dictionary/definitions/controller) for the whole family of linearizations at once, with guarantees that hold when the scheduling [variable](/dictionary/definitions/variable) changes quickly.
---
Gain scheduling is common in flight control, where the dynamics of an aircraft depend on its speed and altitude.
