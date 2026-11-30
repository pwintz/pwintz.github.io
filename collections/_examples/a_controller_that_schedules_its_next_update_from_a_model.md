---
published: false
title: 'A satellite''s attitude controller that, at each update, uses a model to compute how long it can wait before the next update, and turns off its sensors until then'
level: undergraduate
is: [self_triggered_control]
is_not: [event_triggered_control]
why:
  self_triggered_control: >-
    A satellite's attitude controller that computes, at each update, how long it can wait before the next update uses self-triggered control, because the time of the next update is chosen at the current update, from the current measurement and a model.
  event_triggered_control: >-
    A satellite's attitude controller that turns off its sensors between updates does not use event-triggered control, because it cannot watch for a triggering condition between updates.
---
