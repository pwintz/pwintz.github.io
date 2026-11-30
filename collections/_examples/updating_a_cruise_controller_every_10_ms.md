---
published: false
title: 'A car''s cruise controller that measures the speed and updates the throttle every $10$ ms'
level: undergraduate
is_not: [
  event_triggered_control,
  self_triggered_control
]
why:
  event_triggered_control: >-
    A cruise controller that updates the throttle every $10$ ms does not use event-triggered control, because its updates happen on a fixed schedule, whatever the speed does between them.
  self_triggered_control: >-
    A cruise controller that updates the throttle every $10$ ms does not use self-triggered control, because the time until the next update is $10$ ms at every update, not computed from the measured speed.
---
