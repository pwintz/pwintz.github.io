---
published: false
title: Event-Triggered Control vs. Self-Triggered Control
kind: siblings
areas: [control]
summary: >
  [Event-triggered control](/dictionary/definitions/event-triggered-control) and [self-triggered control](/dictionary/definitions/self-triggered-control) both update the input of a digital controller only when an update is needed, instead of at a fixed period, to save computation and communication.
  An event-triggered controller watches the state between updates and updates the input when a triggering condition holds, such as when the state has drifted too far from its last sampled value.
  A self-triggered controller, at each update, computes from a model when the next update will be needed, so it needs no measurements between updates.
terms:
  - event_triggered_control
  - self_triggered_control
examples:
  - example: sending_a_drones_position_when_it_drifts_10_cm
  - example: a_controller_that_schedules_its_next_update_from_a_model
  - example: updating_a_cruise_controller_every_10_ms
    why: >-
      Updating a cruise controller every $10$ ms is periodic (time-triggered) control, which is the usual baseline for both event-triggered control and self-triggered control: the update times are fixed in advance and do not depend on the state.
see_also:
  - open_loop_vs_closed_loop
  - static_vs_dynamic_feedback
---
## Notes

- [Event-triggered control](/dictionary/definitions/event-triggered-control) checks a condition continuously and reacts; [self-triggered control](/dictionary/definitions/self-triggered-control) predicts when the condition will hold and schedules.
- In both kinds of control, a sequence of update times is part of the [closed-loop](/dictionary/definitions/closed-loop) behavior, so the closed loop is often modeled as a [hybrid system](/dictionary/definitions/hybrid-system).
