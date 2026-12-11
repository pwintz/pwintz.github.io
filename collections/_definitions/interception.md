---
published: false
title: Interception
term: interception
applies_to: control problems
levels:
  high-school:
    text: |-
      _Interception_ is a control problem of steering a vehicle to meet a moving target, arriving at the same place as the target at some time, at any [velocity](/dictionary/definitions/velocity).
  undergraduate:
    context: control of vehicles
    text: |-
      Consider a controlled vehicle with position $p(t)$, called the _pursuer_, and a target with position $p_{\mathrm{T}}(t)$.
      _Interception_ is the problem of choosing the inputs to the pursuer such that, at some final time $t_f$,

      $$p(t_f) = p_{\mathrm{T}}(t_f).$$
    figure:
      widget: tracking-rendezvous
      params:
        show: interception
      caption: |-
        A moving target (gray) and a vehicle that intercepts it at time $t_f$ (green) at the meeting point (dashed circle), with their velocities (arrows); below, the distance from the vehicle to the target.
      alt: "An animation of a target moving along a curved path and a vehicle that starts at rest away from it. The vehicle reaches the target's position at the final time t_f, with a velocity different from the target's, and then moves on past the target, so its distance to the target falls to zero at t_f and then grows again."
properties:
  - |-
    Interception puts no condition on the pursuer's [velocity](/dictionary/definitions/velocity) at $t_f$, so the pursuer usually reaches the target at a nonzero relative velocity.
  - |-
    A common guidance law for interception is _proportional navigation_: the pursuer accelerates across the line of sight to the target in proportion to how fast the line of sight turns, which keeps the line of sight's direction nearly constant, so that the pursuer and the target are on a collision course.
---
"Interception" is also used for a pursuit–evasion game, in which the target steers to avoid the pursuer, instead of moving along a known path.
